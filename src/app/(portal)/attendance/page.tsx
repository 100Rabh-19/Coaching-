'use client';

export default function AttendancePage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Attendance</h1>
      <div className="bg-card border border-muted rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Monthly Summary</h2>
          <select className="bg-background border border-muted rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary">
            <option>Current Month</option>
            <option>Previous Month</option>
          </select>
        </div>
        <div className="flex items-center justify-center h-64 border border-dashed border-muted rounded-lg bg-background">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full border-4 border-primary mx-auto flex items-center justify-center text-2xl font-bold text-white mb-4">
              95%
            </div>
            <p className="text-muted-foreground">Attendance for this month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
