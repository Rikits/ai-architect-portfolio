const { test } = require('node:test');
const assert = require('node:assert/strict');
const { samples, leads, briefs, validateDraft, scoreLead, estimateHours } = require('./app.js');

test('blocks incorrect price and a draft quoting both prices', () => {
  assert.equal(validateDraft(samples[0], samples[0].draft), false);
  assert.equal(validateDraft(samples[0], '$249 or $199'), false);
  assert.equal(validateDraft(samples[0], samples[0].corrected), true);
});

test('checks unsupported booking and marketing claims', () => {
  assert.equal(validateDraft(samples[1], samples[1].draft), false);
  assert.equal(validateDraft(samples[1], 'Jordan will call back Tuesday.'), true);
  assert.equal(validateDraft(samples[2], samples[2].draft), false);
  assert.equal(validateDraft(samples[2], 'Bookings subject to availability.'), true);
  assert.equal(validateDraft(samples[3], samples[3].draft), true);
});

test('scores and holds all four sales scenarios', () => {
  assert.deepEqual(leads.map(scoreLead), [
    { points:100, held:false, label:'Priority' },
    { points:40, held:false, label:'Nurture' },
    { points:60, held:true, label:'Hold for verification' },
    { points:30, held:true, label:'Hold for verification' }
  ]);
});

test('sample owner briefs surface overdue work, source conflicts and price errors', () => {
  assert.match(briefs.backlog.result, /five overdue/i);
  assert.match(briefs.conflict.result, /12.*16.*pending reconciliation/);
  assert.match(briefs.price.result, /Hold.*\$249.*\$199/);
});

test('time savings clamp at zero when review costs more than manual work', () => {
  assert.equal(estimateHours(60, 10, 5), 5);
  assert.equal(estimateHours(60, 5, 10), 0);
});
