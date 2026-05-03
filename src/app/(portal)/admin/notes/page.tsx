'use client';

export default function AdminNotesPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Notes & Remarks</h1>

      <div className="bg-card border border-muted rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-[0.2em]">Student feedback</p>
            <h2 className="text-xl font-semibold text-white">Recent remarks</h2>
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm hover:bg-primary/90 transition-colors">
            Add Remark
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-muted/50 border border-muted rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-white font-semibold">Rahul Sharma — 11-A</p>
              <span className="text-xs text-muted-foreground uppercase tracking-[0.2em]">Attendance</span>
            </div>
            <p className="text-sm text-muted-foreground">Marked absent without leave on 24 April. Follow up with parent and confirm transport arrangements.</p>
          </div>

          <div className="bg-muted/50 border border-muted rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-white font-semibold">Priya Gupta — 10-B</p>
              <span className="text-xs text-muted-foreground uppercase tracking-[0.2em]">Performance</span>
            </div>
            <p className="text-sm text-muted-foreground">Needs extra coaching in mathematics to improve problem-solving speed for the upcoming assessment.</p>
          </div>

          <div className="bg-muted/50 border border-muted rounded-2xl p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-white font-semibold">Amit Verma — 12-C</p>
              <span className="text-xs text-muted-foreground uppercase tracking-[0.2em]">Behavior</span>
            </div>
            <p className="text-sm text-muted-foreground">Excellent participation in group discussions and strong leadership during the science project.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
