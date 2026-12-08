'use client';

import { DayPicker, type DateRange } from 'react-day-picker';
import 'react-day-picker/style.css';
import { book } from '@/content/book';

/** YYYY-MM-DD ⇄ local-midnight Date. Only calendar days are involved, so there is no timezone maths. */
function toDate(value: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : undefined;
}
function toIso(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

type Props = {
  checkIn: string;
  checkOut: string;
  /** Today in Africa/Lagos, YYYY-MM-DD. Earlier days are disabled. */
  today: string;
  months: 1 | 2;
  status: string;
  onSelect: (next: { checkIn: string; checkOut: string }) => void;
};

/** The react-day-picker range calendar. Loaded on demand so it stays out of /book's first-load JS. */
export default function CalendarPanel({ checkIn, checkOut, today, months, status, onSelect }: Props) {
  const todayDate = toDate(today);
  const selected: DateRange | undefined = checkIn ? { from: toDate(checkIn), to: toDate(checkOut) } : undefined;

  return (
    <DayPicker
      mode="range"
      selected={selected}
      onSelect={(range) => {
        const nextIn = range?.from ? toIso(range.from) : '';
        const nextOut = range?.from && range.to && range.to > range.from ? toIso(range.to) : '';
        onSelect({ checkIn: nextIn, checkOut: nextOut });
      }}
      numberOfMonths={months}
      pagedNavigation
      showOutsideDays={false}
      weekStartsOn={1}
      min={1}
      max={book.maxNights}
      excludeDisabled
      resetOnSelect
      disabled={todayDate ? { before: todayDate } : undefined}
      startMonth={todayDate}
      defaultMonth={selected?.from ?? todayDate}
      autoFocus
      footer={<p className="cal-status">{status}</p>}
    />
  );
}
