-- PrepAtlas progress storage, separate from educational content.
begin;
create table public.prepatlas_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  profile_id text not null check (profile_id in ('main','sandbox','mock','revision','extra')),
  state jsonb not null check (jsonb_typeof(state) = 'object'),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, profile_id)
);
alter table public.prepatlas_progress enable row level security;
revoke all on public.prepatlas_progress from anon, authenticated;
grant select, insert, update on public.prepatlas_progress to authenticated;
create policy "Read own PrepAtlas progress" on public.prepatlas_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own PrepAtlas progress" on public.prepatlas_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own PrepAtlas progress" on public.prepatlas_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- Optimistic concurrency: stale clients must never overwrite a newer revision.
create function public.prepatlas_save_progress(p_user uuid, p_profile text, p_state jsonb, p_expected bigint)
returns bigint language plpgsql security invoker set search_path = '' as $$
declare v_next bigint;
begin
  if auth.uid() is null or auth.uid() <> p_user then raise exception 'Authentication required'; end if;
  if p_expected = 0 then
    insert into public.prepatlas_progress(user_id,profile_id,state)
    values (auth.uid(),p_profile,p_state)
    on conflict (user_id,profile_id) do nothing returning revision into v_next;
  else
    update public.prepatlas_progress set state=p_state,revision=revision+1,updated_at=now()
    where user_id=auth.uid() and profile_id=p_profile and revision=p_expected returning revision into v_next;
  end if;
  return v_next; -- null means conflict; local state is kept
end;
$$;
revoke all on function public.prepatlas_save_progress(uuid,text,jsonb,bigint) from public, anon;
grant execute on function public.prepatlas_save_progress(uuid,text,jsonb,bigint) to authenticated;
commit;
