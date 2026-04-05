import { useState, useEffect } from 'react';
import { db, Submission, Service, GalleryImage } from '../utils/db';
import { Users, Scissors, Image as ImageIcon, Calendar } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    services: 0,
    gallery: 0,
    submissions: 0,
    pendingSubmissions: 0
  });

  useEffect(() => {
    const services = db.getServices();
    const gallery = db.getGallery();
    const submissions = db.getSubmissions();

    setStats({
      services: services.length,
      gallery: gallery.length,
      submissions: submissions.length,
      pendingSubmissions: submissions.filter(s => s.status === 'pending').length
    });
  }, []);

  const statCards = [
    { title: 'Total Services', value: stats.services, icon: Scissors, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Gallery Images', value: stats.gallery, icon: ImageIcon, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { title: 'Total Requests', value: stats.submissions, icon: Users, color: 'text-green-400', bg: 'bg-green-400/10' },
    { title: 'Pending Requests', value: stats.pendingSubmissions, icon: Calendar, color: 'text-gold-500', bg: 'bg-gold-500/10' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-serif text-white mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-dark-800 border border-gray-800 rounded-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <span className="text-3xl font-bold text-white">{stat.value}</span>
              </div>
              <h3 className="text-gray-400 font-medium">{stat.title}</h3>
            </div>
          );
        })}
      </div>

      <div className="bg-dark-800 border border-gray-800 rounded-sm p-6">
        <h2 className="text-xl font-serif text-white mb-6">Recent Booking Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-sm uppercase tracking-wider">
                <th className="pb-4 font-medium">Name</th>
                <th className="pb-4 font-medium">Service</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {db.getSubmissions().slice(0, 5).map((sub) => (
                <tr key={sub.id} className="border-b border-gray-800/50 last:border-0">
                  <td className="py-4">{sub.name}</td>
                  <td className="py-4">{sub.service}</td>
                  <td className="py-4">{new Date(sub.createdAt).toLocaleDateString()}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      sub.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                      sub.status === 'contacted' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-green-500/10 text-green-500'
                    }`}>
                      {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                    </span>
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
