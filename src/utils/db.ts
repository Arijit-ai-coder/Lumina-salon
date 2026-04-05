import { v4 as uuidv4 } from 'uuid';

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
}

export interface Submission {
  id: string;
  name: string;
  phone: string;
  service: string;
  status: 'pending' | 'contacted' | 'completed';
  createdAt: string;
}

const defaultServices: Service[] = [
  {
    id: '1',
    title: 'Signature Haircut & Styling',
    description: 'A bespoke haircut tailored to your face shape and lifestyle, finished with a professional blowout.',
    price: '$85',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Balayage & Color Melting',
    description: 'Hand-painted highlights for a natural, sun-kissed look with seamless blending.',
    price: '$220',
    duration: '180 min',
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Luxury Spa Manicure',
    description: 'Complete nail care including exfoliation, massage, and premium polish application.',
    price: '$45',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Bridal Makeup & Hair',
    description: 'Comprehensive bridal package including trial session and day-of styling.',
    price: '$350',
    duration: '240 min',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=800'
  }
];

const defaultGallery: GalleryImage[] = [
  { id: '1', imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800', title: 'Modern Bob', category: 'Hair' },
  { id: '2', imageUrl: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800', title: 'Golden Balayage', category: 'Color' },
  { id: '3', imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=800', title: 'Nail Art', category: 'Nails' },
  { id: '4', imageUrl: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=800', title: 'Bridal Glam', category: 'Makeup' },
  { id: '5', imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800', title: 'Evening Makeup', category: 'Makeup' },
  { id: '6', imageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80&w=800', title: 'Extensions', category: 'Hair' },
];

// Initialize local storage
if (!localStorage.getItem('salon_services')) {
  localStorage.setItem('salon_services', JSON.stringify(defaultServices));
}
if (!localStorage.getItem('salon_gallery')) {
  localStorage.setItem('salon_gallery', JSON.stringify(defaultGallery));
}
if (!localStorage.getItem('salon_submissions')) {
  localStorage.setItem('salon_submissions', JSON.stringify([]));
}

// Helper functions to simulate DB calls
export const db = {
  getServices: (): Service[] => JSON.parse(localStorage.getItem('salon_services') || '[]'),
  saveService: (service: Omit<Service, 'id'>) => {
    const services = db.getServices();
    const newService = { ...service, id: uuidv4() };
    localStorage.setItem('salon_services', JSON.stringify([...services, newService]));
    return newService;
  },
  updateService: (id: string, service: Partial<Service>) => {
    const services = db.getServices();
    const updated = services.map(s => s.id === id ? { ...s, ...service } : s);
    localStorage.setItem('salon_services', JSON.stringify(updated));
  },
  deleteService: (id: string) => {
    const services = db.getServices();
    localStorage.setItem('salon_services', JSON.stringify(services.filter(s => s.id !== id)));
  },

  getGallery: (): GalleryImage[] => JSON.parse(localStorage.getItem('salon_gallery') || '[]'),
  saveGalleryImage: (image: Omit<GalleryImage, 'id'>) => {
    const gallery = db.getGallery();
    const newImage = { ...image, id: uuidv4() };
    localStorage.setItem('salon_gallery', JSON.stringify([...gallery, newImage]));
    return newImage;
  },
  deleteGalleryImage: (id: string) => {
    const gallery = db.getGallery();
    localStorage.setItem('salon_gallery', JSON.stringify(gallery.filter(img => img.id !== id)));
  },

  getSubmissions: (): Submission[] => JSON.parse(localStorage.getItem('salon_submissions') || '[]'),
  saveSubmission: (sub: Omit<Submission, 'id' | 'createdAt' | 'status'>) => {
    const submissions = db.getSubmissions();
    const newSub: Submission = {
      ...sub,
      id: uuidv4(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('salon_submissions', JSON.stringify([newSub, ...submissions]));
    return newSub;
  },
  updateSubmissionStatus: (id: string, status: Submission['status']) => {
    const submissions = db.getSubmissions();
    const updated = submissions.map(s => s.id === id ? { ...s, status } : s);
    localStorage.setItem('salon_submissions', JSON.stringify(updated));
  }
};
