import { useState, useEffect } from 'react';
import { db, Submission } from '../utils/db';

export default function ManageSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    setSubmissions(db.getSubmissions());
  }, []);

  const handleStatusChange = (id: string, status: Submission['status']) => {
    db.updateSubmissionStatus(id, status);
    setSubmissions(db.getSubmissions());
  };

  return (
    <div>
      <h1 className="text-3xl font-serif text-white mb-8">Booking Requests</h1>

      <div className="bg-dark-800 border border-gray-800 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-900 border-b border-gray-800 text-gray-400 text-sm uppercase tracking-wider">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Client Info</th>
                <th className="p-4 font-medium">Requested Service</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-300 divide-y divide-gray-800/50">
              {submissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-dark-900/50 transition-colors">
                  <td className="p-4 whitespace-nowrap">
                    {new Date(sub.createdAt).toLocaleDateString()}<br/>
                    <span className="text-xs text-gray-500">{new Date(sub.createdAt).toLocaleTimeString()}</span>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-white">{sub.name}</div>
                    <div className="text-sm text-gray-400">{sub.phone}</div>
                  </td>
                  <td className="p-4">{sub.service}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                      sub.status === 'contacted' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-green-500/10 text-green-500'
                    }`}>
                      {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={sub.status}
                      onChange={(e) => handleStatusChange(sub.id, e.target.value as Submission['status'])}
                      className="bg-dark-900 border border-gray-700 rounded-sm px-3 py-1.5 text-sm text-white focus:outline-none focus:border-gold-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="contacted">Contacted</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
              {submissions.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500">
                    No booking requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
