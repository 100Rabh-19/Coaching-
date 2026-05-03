'use client';

export default function AdminPopupPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-2xl font-bold text-white mb-6">Exam Popup</h1>

      <div className="bg-card border border-muted rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-[0.2em]">Active announcement</p>
            <h2 className="text-xl font-semibold text-white">Important exam updates</h2>
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm hover:bg-primary/90 transition-colors">
            Edit Popup
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-muted/50 border border-muted rounded-2xl p-5">
            <p className="text-white font-semibold">Term 2 exams begin 12 May</p>
            <p className="text-sm text-muted-foreground mt-2">Ensure all students submit project assignments by 10 May. Attendance is mandatory for all sessions.</p>
          </div>

          <div className="bg-muted/50 border border-muted rounded-2xl p-5">
            <p className="text-white font-semibold">Exam hall rules</p>
            <p className="text-sm text-muted-foreground mt-2">No mobile phones or calculators unless approved. Students must arrive 15 minutes before the exam start time.</p>
          </div>

          <div className="bg-muted/50 border border-muted rounded-2xl p-5">
            <p className="text-white font-semibold">Library access</p>
            <p className="text-sm text-muted-foreground mt-2">Library remains open until 7 PM for exam revision. Please keep noise levels low.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
