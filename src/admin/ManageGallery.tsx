import React, { useState, useEffect } from 'react';
import { db, GalleryImage } from '../utils/db';
import { Plus, Trash2, X } from 'lucide-react';

export default function ManageGallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    imageUrl: ''
  });

  useEffect(() => {
    setImages(db.getGallery());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    db.saveGalleryImage(formData);
    setImages(db.getGallery());
    closeModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this image?')) {
      db.deleteGalleryImage(id);
      setImages(db.getGallery());
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ title: '', category: '', imageUrl: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif text-white">Manage Gallery</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-gold-500 hover:bg-gold-400 text-dark-900 px-4 py-2 rounded-sm font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={20} /> Add Image
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map(img => (
          <div key={img.id} className="relative group rounded-sm overflow-hidden bg-dark-800 border border-gray-800 aspect-square">
            <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
              <div className="text-right">
                <button
                  onClick={() => handleDelete(img.id)}
                  className="bg-red-500 text-white p-2 rounded-sm hover:bg-red-600 transition-colors inline-block"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div>
                <p className="text-white font-serif">{img.title}</p>
                <p className="text-gold-500 text-sm">{img.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-dark-800 border border-gray-800 rounded-sm w-full max-w-md p-6 relative">
            <button onClick={closeModal} className="absolute right-4 top-4 text-gray-400 hover:text-white">
              <X size={24} />
            </button>
            <h2 className="text-2xl font-serif text-white mb-6">Add Gallery Image</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" placeholder="e.g. Hair, Nails, Makeup" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Image URL</label>
                <input required type="url" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full bg-dark-900 border border-gray-700 rounded-sm px-4 py-2 text-white focus:border-gold-500 outline-none" />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-gold-500 text-dark-900 font-medium py-3 rounded-sm hover:bg-gold-400 transition-colors">
                  Add Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
