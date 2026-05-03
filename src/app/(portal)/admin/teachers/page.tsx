'use client';

const DEMO_TEACHERS = [
  { id: 't1', name: 'Mr. R.K. Sharma', subject: 'Physics', classes: ['12-A', '12-B', '11-C'], mobile: '9988776655' },
  { id: 't2', name: 'Mrs. S. Verma', subject: 'Chemistry', classes: ['11-A', '11-B', '10-A'], mobile: '9988776656' },
  { id: 't3', name: 'Dr. A. Gupta', subject: 'Mathematics', classes: ['12-C', '12-D', '10-B'], mobile: '9988776657' },
];

export default function AdminTeachersPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Teachers & Timetable</h1>
      </div>

      <div className="bg-card border border-muted rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground border-b border-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Subject</th>
                <th className="px-6 py-4 font-medium">Assigned Classes</th>
                <th className="px-6 py-4 font-medium">Contact Number</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              {DEMO_TEACHERS.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-white font-medium">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold mr-3">
                        {teacher.name.charAt(teacher.name.startsWith('M') ? 4 : 0)}
                      </div>
                      {teacher.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{teacher.subject}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {teacher.classes.map(cls => (
                        <span key={cls} className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs rounded border border-primary/20">
                          {cls}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{teacher.mobile}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                      View Timetable
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
