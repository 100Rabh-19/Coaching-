'use client';

const DEMO_STUDENTS = [
  { id: '1', name: 'Naman Singh', role: 'student', classSection: '12-D', admissionNo: '4466', mobile: '7088117326' },
  { id: '2', name: 'Rahul Sharma', role: 'student', classSection: '11-A', admissionNo: '4467', mobile: '9876543210' },
  { id: '3', name: 'Priya Gupta', role: 'student', classSection: '10-B', admissionNo: '4468', mobile: '9876543211' },
  { id: '4', name: 'Amit Verma', role: 'student', classSection: '12-C', admissionNo: '4469', mobile: '9876543212' },
  { id: '5', name: 'Sneha Joshi', role: 'student', classSection: '9-A', admissionNo: '4470', mobile: '9876543213' },
];

export default function AdminStudentsPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Manage Students</h1>
        <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
          Add Student
        </button>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/50 text-yellow-500 text-sm px-4 py-3 rounded-lg mb-6">
        Database not connected. Showing demo data.
      </div>

      <div className="bg-card border border-muted rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground border-b border-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Admission No.</th>
                <th className="px-6 py-4 font-medium">Class & Section</th>
                <th className="px-6 py-4 font-medium">Mobile</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              {DEMO_STUDENTS.map((student) => (
                <tr key={student.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-white font-medium">{student.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{student.admissionNo}</td>
                  <td className="px-6 py-4 text-muted-foreground">{student.classSection}</td>
                  <td className="px-6 py-4 text-muted-foreground">{student.mobile}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 mr-3 transition-colors">Edit</button>
                    <button className="text-red-500 hover:text-red-400 transition-colors">Delete</button>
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
