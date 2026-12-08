import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MonthSelector = ({ month, year, onChange }) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 7 }, (_, i) => currentYear - 5 + i);
  if (!years.includes(year)) {
    years.push(year);
    years.sort((a, b) => a - b);
  }

  const stepMonth = (delta) => {
    const nextDate = new Date(year, month - 1 + delta, 1);
    onChange(nextDate.getMonth() + 1, nextDate.getFullYear());
  };

  return (
    <div className="flex flex-wrap items-center gap-2 glass-card px-3 py-2 rounded-2xl">
      <Calendar className="h-4 w-4 text-purple-300 ml-1 hidden sm:block" />
      <button
        type="button"
        onClick={() => stepMonth(-1)}
        aria-label="Previous month"
        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <select
        aria-label="Select month"
        value={month}
        onChange={(e) => onChange(Number(e.target.value), year)}
        className="rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400 [&>option]:text-gray-900"
      >
        {MONTHS.map((name, idx) => (
          <option key={name} value={idx + 1}>
            {name}
          </option>
        ))}
      </select>

      <select
        aria-label="Select year"
        value={year}
        onChange={(e) => onChange(month, Number(e.target.value))}
        className="rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400 [&>option]:text-gray-900"
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={() => stepMonth(1)}
        aria-label="Next month"
        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
};

export default MonthSelector;
