import {
  range,
  letter,
  shift,
  rank,
  words,
  subjects,
  mod,
  names,
  sum,
  permutations,
  ask,
  num,
  offsets,
} from './core.mjs';

// Each case pairs a concrete causal claim with evidence on both sides.
const cases = [
  [
    'A library credits longer opening hours for a rise in borrowing.',
    'Most extra loans were issued after the old closing time.',
    'A nearby branch closed for repairs the same week.',
  ],
  [
    'A depot says its new loading order cut delivery delays.',
    'Trucks assigned the new order at random became more punctual than the rest.',
    'Roadworks on the busiest route ended on launch day.',
  ],
  [
    'A canteen says its picture menu reduced queue times.',
    'Only the counters with pictures saw customers order faster.',
    'Two additional cashiers started work that week.',
  ],
  [
    'A college says group tutorials raised exam scores.',
    'Randomly allocated attendees outscored the control group on the same test.',
    'The tutorial group consisted only of previous merit scholars.',
  ],
  [
    'A retailer credits a loyalty app for rising sales.',
    'Sales rose only for customers randomly offered the app.',
    'The store started a major clearance sale at the same time.',
  ],
  [
    'A town credits extra streetlights for fewer night collisions.',
    'Matched streets without new lighting saw no comparable decline.',
    'A new bypass diverted most night traffic.',
  ],
  [
    'A warehouse says its new labels reduced packing errors.',
    'On alternate days with the old labels, the error rate rose again.',
    'The warehouse stopped carrying similar-looking products that month.',
  ],
  [
    'A publisher credits its redesigned covers for better sales.',
    'When bookstores randomly displayed either cover, the new one sold more.',
    'A popular actor recommended the books the week sales rose.',
  ],
  [
    'A school claims that adding cycle racks increased cycling to school.',
    'Comparable schools without new racks recorded no increase.',
    'The school bus service closed at the start of term.',
  ],
  [
    'A hotel says digital check-in reduced waiting time.',
    'At equal occupancy, lines were shorter on randomly chosen digital check-in days.',
    'Occupancy dropped sharply during the pilot.',
  ],
  [
    'A café credits reusable cups for reducing daily waste.',
    'The reduction closely matches the weight of disposable cups replaced.',
    'The café stopped serving packaged meals during the trial.',
  ],
  [
    'A call centre credits a new script for faster resolutions.',
    'Agents alternating scripts on comparable calls were faster with the new script.',
    'Difficult calls were routed to a separate team during the test.',
  ],
  [
    'A sports club attributes better attendance to reminder messages.',
    'Randomly selected recipients attended more often than nonrecipients.',
    'The same week, membership fees were waived for regular visitors.',
  ],
  [
    'A factory credits new gauges for a drop in rejected parts.',
    'Only lines randomly fitted with new gauges improved under unchanged inspection rules.',
    'Inspectors widened the acceptable tolerance on the launch date.',
  ],
  [
    'A museum attributes increased visits to multilingual tours.',
    'The increase came mostly from visitors who booked the new languages.',
    'A major free exhibition opened that month.',
  ],
  [
    'A learning platform says weekly quizzes raised course completion.',
    'Completion rose only among learners randomly assigned quizzes.',
    'The course was shortened from twelve units to six at the same time.',
  ],
  [
    'A theatre credits cheaper matinees for higher total attendance.',
    'Extra matinee tickets substantially exceeded the small fall in evening tickets.',
    'A highly anticipated film premiered that weekend.',
  ],
  [
    'A farm credits drip irrigation for a larger harvest.',
    'Adjacent plots with equal soil and seeds yielded more only under drip irrigation.',
    'The farm introduced a higher-yielding seed throughout the field that season.',
  ],
  [
    'A gym says lockers near the exit increased towel returns.',
    'On randomly selected days with lockers moved back, returns fell.',
    'A refundable towel deposit was introduced on the same day.',
  ],
  [
    'A business credits remote work for lower staff turnover.',
    'Matched teams allowed remote work by lottery retained more staff.',
    'A retention bonus was introduced across the business at the same time.',
  ],
  [
    'An airline credits online reminders for fewer missed flights.',
    'Passengers sent reminders at random missed fewer flights on the same routes.',
    'The airline removed the early flights with the most missed departures.',
  ],
  [
    'A bakery credits smaller batches for reduced waste.',
    'With demand held steady, waste fell only at shops using smaller batches.',
    'Unsold bread was donated instead of being recorded as waste.',
  ],
  [
    'A bank says its new form cut application processing times.',
    'When old and new forms were randomly assigned, the new ones were processed faster.',
    'The bank stopped including complex applications in its time reports.',
  ],
  [
    'A hostel credits rooftop solar panels for lower electricity bills.',
    'Metered grid purchases fell by the amount of solar generation used on site.',
    'An electricity tariff subsidy began when the panels were fitted.',
  ],
  [
    'A training centre credits its new entrance test for higher pass rates.',
    'Only centres adopting the test saw gains under common marking.',
    'The final pass threshold fell sharply in the same year.',
  ],
  [
    'A bus company says its tracking app increased ridership.',
    'Routes getting the app earlier by lottery gained more riders than other routes.',
    'A parallel train line was suspended during the study.',
  ],
  [
    'A repair shop credits a new checklist for fewer repeat visits.',
    'Teams using the checklist had fewer returns for equivalent repairs.',
    'The warranty period for free repeat visits was cut in half.',
  ],
  [
    'A city credits public recycling bins for a decline in litter.',
    'Litter counts fell only on comparable streets that received bins.',
    'The street cleaning schedule doubled during the trial.',
  ],
  [
    'A coaching centre says its timer drills improved accuracy under pressure.',
    'In a randomised comparison using a fresh test, only the drill group improved.',
    'Students had already seen the final questions in class.',
  ],
  [
    'A station credits its new signs for fewer requests for directions.',
    'With equal passenger traffic, only corridors with new signs showed a decline.',
    'The information desk closed for most of the observation period.',
  ],
  [
    'A store says wider aisles reduced shopping time.',
    'Customers using identical lists finished faster only in the redesigned aisles.',
    'The store cut the number of products offered by half.',
  ],
  [
    'A courier service claims its new route planner saved fuel.',
    'Identical vehicles on equal loads consumed less only with the planner enabled.',
    'Most old vans were replaced by more efficient models that month.',
  ],
  [
    'A campus credits quiet rooms for longer study sessions.',
    'Students given quiet rooms by lottery studied longer than those waiting for rooms.',
    'The observation period coincided with final exam week.',
  ],
  [
    'A factory says an extra break reduced assembly errors.',
    'On equivalent shifts randomly assigned the break, errors declined.',
    'The factory automated the most error-prone assembly step.',
  ],
  [
    'A market credits shaded stalls for a rise in afternoon visitors.',
    'Only the shaded lanes saw an afternoon increase under comparable conditions.',
    'A free shuttle service began bringing customers each afternoon.',
  ],
  [
    'A firm credits a new spreadsheet for fewer payroll mistakes.',
    'Reprocessing identical records with each system produced fewer errors with the new one.',
    'The firm outsourced its most complex payroll cases.',
  ],
  [
    'A bookshop says staff recommendations increased fiction sales.',
    'Sales grew mainly for titles randomly chosen for recommendation.',
    'Fiction prices fell by a third when the trial began.',
  ],
  [
    'A club credits morning practice for better match results.',
    'Comparable teams assigned morning practice by draw improved more against the same opponents.',
    'The club moved into a less competitive division.',
  ],
  [
    'A housing society credits water meters for a drop in consumption.',
    'Only the blocks randomly assigned meters reduced use, with unchanged occupancy.',
    'Several blocks were vacated for renovation during the study.',
  ],
  [
    'A website credits clearer navigation for higher checkout completion.',
    'Visitors randomly shown the new layout completed more identical purchases.',
    'The minimum order amount was removed at launch.',
  ],
];
const extras = [
  [
    'The proposal had broad support before it was introduced.',
    'The change was announced in advance.',
    'The earlier system had been used for several years.',
  ],
  [
    'The pilot cost less than the original estimate.',
    'The result was discussed at a staff meeting.',
    'Several competing organisations are considering similar changes.',
  ],
  [
    'The team had expected this result.',
    'The new approach took a month to plan.',
    'The outcome was first reported in a newsletter.',
  ],
  [
    'The change was introduced on a Monday.',
    'The project had a shorter name than its predecessor.',
    'Staff were told that the outcome would be measured.',
  ],
];
const sequences = [
  'proposal review approval construction inspection handover',
  'outline draft revision proofreading printing distribution',
  'registration screening interview appointment induction appraisal',
  'sowing germination flowering pollination fruiting harvesting',
  'booking packing departure arrival unpacking sightseeing',
  'complaint investigation hearing verdict appeal ruling',
  'quotation negotiation order dispatch delivery installation',
  'design prototype testing production packaging sale',
  'nomination campaigning polling counting declaration swearing-in',
  'enrolment lectures revision examination marking graduation',
  'brief research sketch layout edit publication',
  'diagnosis prescription purchase dosage observation follow-up',
  'collection sorting cleaning crushing melting moulding',
  'discovery excavation cataloguing conservation transport exhibition',
  'application verification sanction disbursement repayment closure',
  'fundraising scouting casting shooting editing premiere',
  'logging debarking pulping bleaching pressing binding',
  'procurement weighing mixing kneading baking cooling',
  'assessment budgeting tendering award mobilisation completion',
  'brainstorming scoring selection planning execution evaluation',
  'arrival check-in security boarding takeoff landing',
  'renewal payment receipt validation activation access',
  'survey mapping excavation foundation framing roofing',
  'arrest charge trial conviction sentencing appeal',
  'extraction filtration evaporation crystallisation drying storage',
  'booking confirmation pickup transit sorting delivery',
  'request allocation coding testing deployment monitoring',
  'toss innings interval chase result presentation',
  'collection labelling sealing transport analysis reporting',
  'admission orientation coursework assessment internship placement',
  'purchase delivery assembly wiring testing commissioning',
  'consultation measurement cutting stitching fitting alteration',
  'invitation registration briefing race timing prizes',
  'briefing warm-up qualifying semifinal final medals',
  'filing scrutiny listing hearing decision enforcement',
  'harvesting threshing winnowing grading bagging storage',
  'vacancy advertisement shortlisting interviews selection joining',
  'proposal funding recruitment fieldwork analysis publication',
  'capture encoding compression transmission decoding display',
  'sampling mixing pouring setting curing inspection',
];
export function verbal(r, i, n, hard) {
  const [claim, pro, con] = cases[n - 1];
  if (i === 0) {
    const strengthen = n % 2 === 0;
    return ask(
      strengthen ? 'Strengthen the argument' : 'Weaken the argument',
      `${claim} Which fact, if true, most ${strengthen ? 'strengthens' : 'weakens'} this explanation?`,
      strengthen ? pro : con,
      [strengthen ? con : pro, ...extras[n % 4]],
      strengthen
        ? `${pro} This links the intervention to the measured change. The alternative explanation would weaken that link.`
        : `${con} This gives a competing explanation. A before-and-after comparison cannot separate the two effects.`,
      45,
    );
  }
  if (i === 1) {
    const [x, y, z, w] = r.take(
      [
        'pass',
        'badge',
        'token',
        'ticket',
        'receipt',
        'permit',
        'licence',
        'certificate',
        'voucher',
        'stamp',
        'key',
        'card',
        'referral',
      ],
      4,
    );
    const rule = `A ${x} must be held by every holder of a ${y}. Everyone who holds a ${z} has a ${y}. A ${w} cannot be held together with a ${x}.`;
    const k = r(3);
    return ask(
      'Necessary conditions',
      rule + ' Which conclusion follows?',
      [
        `Nobody can hold both a ${z} and a ${w}`,
        `Everyone holding a ${z} has a ${x}`,
        `Nobody holding a ${w} has a ${y}`,
      ][k],
      [
        `A ${y} guarantees a ${z}`,
        `A ${x} guarantees a ${y}`,
        `Everyone without a ${z} holds a ${w}`,
        `A ${w} is needed for a ${z}`,
      ],
      `The implication is ${z} → ${y} → ${x}. A ${w} excludes a ${x}, so it also rules out both upstream items. Reversing either arrow is invalid.`,
      40,
    );
  }
  if (i === 2) {
    const list = sequences[n - 1].split(' '),
      input = r.shuffle(list),
      a = list.map((x) => input.indexOf(x) + 1);
    const refs = r.shuffle(
      list
        .slice(1)
        .map((x, j) => ((j + n) % 2 === 0 ? `${list[j]} precedes ${x}` : `${x} follows ${list[j]}`)),
    );
    return ask(
      'Sequence reconstruction',
      `A specific workflow has these constraints: ${refs.join(', ')}. Choose the valid order by number.\n${input.map((x, j) => j + 1 + '. ' + x).join('   ')}`,
      a.join('–'),
      r.shuffle(range(5)).map((j) => {
        const b = [...a];
        [b[j], b[j + 1]] = [b[j + 1], b[j]];
        return b.join('–');
      }),
      `Join the precedence links to get ${list.join(' → ')}. Substitute the displayed indices: ${a.join('–')}.`,
      35,
    );
  }
  if (i === 3) {
    const [a, b, c] = r.take(names, 3),
      job = r.pick([
        'training',
        'a scholarship',
        'an interview',
        'an award',
        'a refund',
        'membership',
        'a grant',
        'admission',
        'a promotion',
        'a travel allowance',
      ]);
    const gate = 50 + r(31),
      days = 10 + r(20),
      x = 1 + r(5),
      y = 1 + r(4);
    const names3 = [a, b, c],
      p = r.shuffle([
        [gate, days + x],
        [gate + y, days - 1],
        [gate - y, days],
      ]);
    const valid = p.findIndex(([m, d]) => m >= gate && d >= days);
    const answer = names3[valid] + ' only';
    return ask(
      'Eligibility decision',
      `To qualify for ${job}, a candidate must score at least ${gate} marks and attend at least ${days} days. There are no other requirements. Who qualifies?\n${p.map(([m, d], j) => names3[j] + ': ' + m + ' marks, ' + d + ' days').join('\n')}`,
      answer,
      [a + ' only', b + ' only', c + ' only', a + ' and ' + b, 'None of the three'],
      `Check both thresholds, including equality. ${names3[valid]} meets both. The other two fall short on either attendance or marks.`,
      30,
    );
  }
  throw Error('Unexpected verbal slot');
}
