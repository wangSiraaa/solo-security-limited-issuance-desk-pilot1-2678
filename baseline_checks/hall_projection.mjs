import assert from 'node:assert/strict';
import {auditRelease} from '../src/core.mjs';
import {baselineV1, seedRecords} from '../src/presets.mjs';

const report = auditRelease({
  template: baselineV1,
  records: seedRecords,
  recipientGroup: 'public-desk',
});
assert.ok(report.ok);
const [left, right] = report.comparisons;
assert.deepEqual(left.summary, right.summary);
assert.equal(left.summary.count, 2);
const a = report.plans['CASE-A'].privateArtifacts[0];
const b = report.plans['CASE-B'].privateArtifacts[0];
assert.notEqual(a.docType, b.docType);
console.log('The ordinary hall branches differ; both public projections agree.');
