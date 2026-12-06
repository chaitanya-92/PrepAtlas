import test from 'node:test';
import assert from 'node:assert/strict';
import {auditQuant} from '../scripts/audit-quant-content.mjs';
test('Registered Quant content is structurally valid',()=>{const r=auditQuant();assert.equal(r.totals.parts,59);assert.deepEqual(r.issues,[],JSON.stringify(r.issues.slice(0,30),null,2));});
