'use client';

const DEMO_SEMI_ADMINS = [
  { id: 'sa1', name: 'Ravi Kumar', role: 'Front Desk', mobile: '9988776601', active: true },
  { id: 'sa2', name: 'Meera Singh', role: 'Data Entry', mobile: '9988776602', active: true },
];

export default function AdminSemiAdminsPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Manage Semi Admins</h1>
        <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm">
          Add Semi Admin
        </button>
      </div>

      <div className="bg-card border border-muted rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground border-b border-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Assigned Role</th>
                <th className="px-6 py-4 font-medium">Contact Number</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              {DEMO_SEMI_ADMINS.map((admin) => (
                <tr key={admin.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-white font-medium">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center font-bold mr-3">
                        {admin.name.charAt(0)}
                      </div>
                      {admin.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{admin.role}</td>
                  <td className="px-6 py-4 text-muted-foreground">{admin.mobile}</td>
                  <td className="px-6 py-4">
                    {admin.active ? (
                      <span className="inline-block px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs rounded border border-emerald-500/20">
                        Active
                      </span>
                    ) : (
                      <span className="inline-block px-2 py-1 bg-red-500/10 text-red-500 text-xs rounded border border-red-500/20">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium mr-4">
                      Edit
                    </button>
                    <button className="text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                      Revoke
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
