import React, { useState, useEffect } from 'react';
import { db, Service } from '../utils/db';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export default function ManageServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    duration: '',
    image: ''
  });

  useEffect(() => {
    setServices(db.getServices());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      db.updateService(editingId, formData);
    } else {
      db.saveService(formData);
    }
    setServices(db.getServices());
    closeModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      db.deleteService(id);
      setServices(db.getServices());
    }
  };

  const openEdit = (service: Service) => {
    setEditingId(service.id);
    setFormData({
      title: service.title,
      description: service.description,
      price: service.price,
      duration: service.duration,
      image: service.image
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', description: '', price: '', duration: '', image: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif text-white">Manage Services</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-gold-500 hover:bg-gold-400 text-dark-900 px-4 py-2 rounded-sm font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(service => (
          <div key={service.id} className="bg-dark-800 border border-gray-800 rounded-sm overflow-hidden">
            <div className="h-48 overflow-hidden">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-serif text-white mb-2">{service.title}</h3>
              <p className="text-gold-500 mb-4">{service.price} &bull; {service.duration}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => openEdit(service)}
                  className="flex-1 bg-dark-900 hover:bg-gray-800 text-white py-2 rounded-sm flex items-center justify-center gap-2 transition-colors border border-gray-700"
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 py-2 rounded-sm flex items-center justify-center gap-2 transition-colors border border-red-500/20"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-dark-800 border border-gray-800 rounded-sm w-full max-w-lg p-6 relative">
            <button onClick={closeModal} className="absolute right-4 top-4 text-gray-400 hover:text-white">
              <X size={24} />
            </button>
            <h2 className="text-2xl font-serif text-white mb-6">
              {editingId ? 'Edit Service' : 'Add New Service'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none h-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Price</label>
                  <input required type="text" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" placeholder="e.g. $85" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Duration</label>
                  <input required type="text" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" placeholder="e.g. 60 min" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Image URL</label>
                <input required type="url" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-gold-500 text-dark-900 font-medium py-3 rounded-sm hover:bg-gold-400 transition-colors">
                  {editingId ? 'Save Changes' : 'Add Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
