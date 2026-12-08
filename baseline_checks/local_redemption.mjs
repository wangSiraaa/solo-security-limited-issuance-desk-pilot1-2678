import assert from 'node:assert/strict';
import {addDocsToBook, applyRedemption, auditRelease, createStation, issuePlanDocuments, redeemDocument} from '../src/core.mjs';
import {baselineV1, seedRecords} from '../src/presets.mjs';

const recipientGroup = 'public-desk';
const audit = auditRelease({template: baselineV1, records: seedRecords, recipientGroup});
const docs = await issuePlanDocuments({
  audit,
  records: seedRecords,
  template: baselineV1,
  recipientGroup,
  issuedAt: '2026-11-27T09:00:00.000Z',
});
const receipt = docs.find(({docType}) => docType === 'PAYMENT_ORDER');
assert.ok(receipt);
const station = addDocsToBook(
  createStation({id: recipientGroup, acceptedTemplateVersions: ['1.0.0']}),
  docs,
);
const result = await redeemDocument(station, receipt, '2026-11-27T09:20:00.000Z');
assert.equal(result.code, 'REDEEMED');
const after = applyRedemption(station, result);
const repeated = await redeemDocument(after, receipt, '2026-11-27T09:21:00.000Z');
assert.equal(repeated.code, 'ALREADY_REDEEMED');
console.log('An issued entry is genuinely redeemed from the offline book, once.');
