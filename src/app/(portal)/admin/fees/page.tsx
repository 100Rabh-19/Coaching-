'use client';

const DEMO_STUDENTS = [
  { id: '1', name: 'Naman Singh', classSection: '12-D', admissionNo: '4466', feePaid: true },
  { id: '2', name: 'Rahul Sharma', classSection: '11-A', admissionNo: '4467', feePaid: false },
  { id: '3', name: 'Priya Gupta', classSection: '10-B', admissionNo: '4468', feePaid: true },
  { id: '4', name: 'Amit Verma', classSection: '12-C', admissionNo: '4469', feePaid: true },
  { id: '5', name: 'Sneha Joshi', classSection: '9-A', admissionNo: '4470', feePaid: false },
];

export default function AdminFeesPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Student Fees Tracking</h1>
      </div>

      <div className="bg-card border border-muted rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground border-b border-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Admission No.</th>
                <th className="px-6 py-4 font-medium">Class & Section</th>
                <th className="px-6 py-4 font-medium">Fee Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              {DEMO_STUDENTS.map((student) => (
                <tr key={student.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-white font-medium">{student.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{student.admissionNo}</td>
                  <td className="px-6 py-4 text-muted-foreground">{student.classSection}</td>
                  <td className="px-6 py-4">
                    {student.feePaid ? (
                      <span className="inline-block px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs rounded border border-emerald-500/20">
                        Paid
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-1 bg-red-500/10 text-red-500 text-xs rounded border border-red-500/20">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 transition-colors">
                      {student.feePaid ? 'Mark Pending' : 'Mark Paid'}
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
