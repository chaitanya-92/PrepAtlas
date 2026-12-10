import test from 'node:test';
import assert from 'node:assert/strict';
import {setStorageAccount,scopedStorageKey} from '../src/content/storage-scope.mjs';
import {profileKey} from '../src/content/profile-sessions.mjs';
import {checkpointKey} from '../src/content/session-checkpoint.mjs';
test('guest keys remain compatible with existing desktop data',()=>{setStorageAccount('');assert.equal(profileKey('main'),'prepatlas.v1');assert.equal(checkpointKey('main'),'prepatlas.session.v1.main')});
test('account and profile namespaces isolate completed work and checkpoints',()=>{try{setStorageAccount('account-a');const first=[profileKey('main'),profileKey('sandbox'),checkpointKey('main'),scopedStorageKey('prepatlas.active-profile')];assert.equal(new Set(first).size,4);setStorageAccount('account-b');assert.ok(!first.includes(profileKey('main')));assert.ok(!first.includes(checkpointKey('main')));setStorageAccount('account-a');assert.equal(profileKey('main'),first[0])}finally{setStorageAccount('')}});
