'use strict';

const assert = require('node:assert/strict');
const { getTeacherScheduleForDate } = require('../mvp-server/schedule');

assert.equal(getTeacherScheduleForDate('2026-09-01').status, 'study-day');
assert.equal(getTeacherScheduleForDate('2026-09-01').weekday, 2);
assert.equal(getTeacherScheduleForDate('2026-09-01').lessons[1], '11А Алгебра');

assert.equal(getTeacherScheduleForDate('2026-09-07').weekday, 1);
assert.equal(getTeacherScheduleForDate('2026-09-07').lessons[0], '11А Алгебра');

assert.equal(getTeacherScheduleForDate('2026-10-26').status, 'holiday');
assert.equal(getTeacherScheduleForDate('2026-10-27').status, 'holiday');
assert.equal(getTeacherScheduleForDate('2026-11-02').status, 'study-day');
assert.equal(getTeacherScheduleForDate('2027-03-24').status, 'holiday');
assert.equal(getTeacherScheduleForDate('2027-05-10').status, 'holiday');
assert.equal(getTeacherScheduleForDate('2027-05-25').status, 'study-day');
assert.equal(getTeacherScheduleForDate('2027-05-26').status, 'vacation');
assert.equal(getTeacherScheduleForDate('2026-09-05').status, 'weekend');

assert.throws(() => getTeacherScheduleForDate('2026-02-30'), /Invalid calendar date/);
