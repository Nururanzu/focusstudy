'use strict';

// Teacher schedule is selected by the real calendar date, not by a rolling
// lesson-day counter. Kazakhstan's 2026-2027 school year starts on
// 2026-09-01 (Tuesday) and ends on 2027-05-25; term breaks and public
// holidays below keep the teacher panel from showing lessons on non-study days.

const TEACHER_WEEKLY_SCHEDULE = Object.freeze({
  1: ['11А Алгебра', '11А Геометрия', '10Б Алгебра', '9А Геометрия', '8Б Алгебра', 'Консультация 11А', 'Классный час'],
  2: ['10А Геометрия', '11А Алгебра', '9Б Алгебра', '8А Геометрия', '11А Практика ЕНТ', 'Методический час', 'Консультация'],
  3: ['9А Алгебра', '10Б Геометрия', '11А Геометрия', '8Б Практика', '10А Алгебра', 'Проверка работ', 'Кружок'],
  4: ['11А Алгебра', '9Б Геометрия', '10А Практика', '8А Алгебра', '11А Геометрия', 'Консультация 10А', 'Резерв'],
  5: ['10Б Алгебра', '11А Практика ЕНТ', '9А Геометрия', '8Б Алгебра', '10А Геометрия', 'Классный час 11А', 'Планирование'],
});

const SCHOOL_YEAR_START = '2026-09-01';
const SCHOOL_YEAR_END = '2027-05-25';

const SCHOOL_BREAKS = Object.freeze([
  ['2026-10-27', '2026-11-01'],
  ['2026-12-17', '2027-01-10'],
  ['2027-03-22', '2027-03-28'],
]);

const PUBLIC_HOLIDAYS = Object.freeze(new Set([
  '2026-10-26', // Republic Day observed after Sunday 2026-10-25
  '2026-12-16',
  '2027-03-08',
  '2027-03-22',
  '2027-03-23',
  '2027-05-07',
  '2027-05-10', // Victory Day observed after Sunday 2027-05-09
]));

function parseLocalDate(isoDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    throw new Error(`Expected YYYY-MM-DD date, got: ${isoDate}`);
  }
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== isoDate) {
    throw new Error(`Invalid calendar date: ${isoDate}`);
  }
  return date;
}

function isBetweenInclusive(date, start, end) {
  return date >= start && date <= end;
}

function getTeacherScheduleForDate(isoDate) {
  const date = parseLocalDate(isoDate);
  const day = date.getUTCDay();

  if (!isBetweenInclusive(isoDate, SCHOOL_YEAR_START, SCHOOL_YEAR_END)) {
    return { date: isoDate, status: 'vacation', lessons: [] };
  }

  if (day === 0 || day === 6) {
    return { date: isoDate, status: 'weekend', lessons: [] };
  }

  if (PUBLIC_HOLIDAYS.has(isoDate) || SCHOOL_BREAKS.some(([start, end]) => isBetweenInclusive(isoDate, start, end))) {
    return { date: isoDate, status: 'holiday', lessons: [] };
  }

  return {
    date: isoDate,
    status: 'study-day',
    weekday: day,
    lessons: TEACHER_WEEKLY_SCHEDULE[day],
  };
}

module.exports = {
  getTeacherScheduleForDate,
  TEACHER_WEEKLY_SCHEDULE,
  SCHOOL_BREAKS,
  PUBLIC_HOLIDAYS,
};
