'use client';

export default function TimetablePage() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const periods = [
    { id: 1, label: 'Period 1' },
    { id: 2, label: 'Period 2' },
    { id: 3, label: 'Period 3' },
    { id: 4, label: 'Period 4' },
    { id: 5, label: 'Period 5' },
    { id: 6, label: 'Period 6' },
  ];

  const schedule: Record<number, Record<string, string>> = {
    1: {
      Monday: 'Mathematics',
      Tuesday: 'Physics',
      Wednesday: 'Chemistry',
      Thursday: 'English',
      Friday: 'Mathematics',
    },
    2: {
      Monday: 'Physics',
      Tuesday: 'Chemistry',
      Wednesday: 'Mathematics',
      Thursday: 'Computer Science',
      Friday: 'Physics',
    },
    3: {
      Monday: 'Chemistry',
      Tuesday: 'English',
      Wednesday: 'Physics',
      Thursday: 'Mathematics',
      Friday: 'Chemistry',
    },
    4: {
      Monday: 'English',
      Tuesday: 'Mathematics',
      Wednesday: 'English',
      Thursday: 'Physics',
      Friday: 'English',
    },
    5: {
      Monday: 'Computer Science',
      Tuesday: 'Chemistry',
      Wednesday: 'Computer Science',
      Thursday: 'Chemistry',
      Friday: 'Computer Science',
    },
    6: {
      Monday: 'Break / Revision',
      Tuesday: 'Break / Revision',
      Wednesday: 'Break / Revision',
      Thursday: 'Break / Revision',
      Friday: 'Break / Revision',
    },
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Time Table</h1>
        <p className="text-muted-foreground">Student weekly schedule</p>
      </div>

      <div className="overflow-x-auto bg-card border border-muted rounded-xl p-6 shadow-sm">
        <table className="min-w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="border-b border-muted/70 px-4 py-3 text-sm font-semibold text-muted-foreground">Period</th>
              {days.map((day) => (
                <th key={day} className="border-b border-muted/70 px-4 py-3 text-sm font-semibold text-muted-foreground">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periods.map((period) => (
              <tr key={period.id} className="hover:bg-muted/10">
                <td className="border-b border-muted/20 px-4 py-4 font-medium text-foreground">{period.label}</td>
                {days.map((day) => (
                  <td key={`${period.id}-${day}`} className="border-b border-muted/20 px-4 py-4 text-foreground">
                    {schedule[period.id][day]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
