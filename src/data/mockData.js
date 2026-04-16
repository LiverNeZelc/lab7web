// Mock Events Data
export const mockEvents = [
  {
    id: 1,
    title: 'React Conference 2026',
    date: '2026-05-15',
    time: '09:00',
    endTime: '18:00',
    description: 'Annual conference for React developers featuring talks, workshops, and networking opportunities.',
    category: 'Conference',
    location: {
      name: 'Convention Center',
      address: '123 Tech Boulevard, San Francisco, CA',
      coordinates: { lat: 37.7749, lng: -122.4194 },
      capacity: 1200
    },
    price: 299,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    attendees: 856,
    capacity: 1200,
    speakers: ['Dan Abramov', 'Kent C. Dodds', 'Sarah Drasner'],
    tags: ['Frontend', 'JavaScript', 'Web Development']
  },
  {
    id: 2,
    title: 'JavaScript Workshop Series',
    date: '2026-04-20',
    time: '14:00',
    endTime: '17:00',
    description: 'Intensive workshop covering advanced JavaScript patterns and best practices.',
    category: 'Workshop',
    location: {
      name: 'Tech Hub Downtown',
      address: '456 Code Street, New York, NY',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      capacity: 100
    },
    price: 79,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
    attendees: 87,
    capacity: 100,
    speakers: ['Kyle Simpson'],
    tags: ['JavaScript', 'Training', 'ES6+']
  },
  {
    id: 3,
    title: 'Web Development Meetup',
    date: '2026-04-25',
    time: '18:30',
    endTime: '20:30',
    description: 'Local community meetup for web developers. Share projects, network, and learn from peers.',
    category: 'Meetup',
    location: {
      name: 'Coffee & Code Cafe',
      address: '789 Developer Lane, Austin, TX',
      coordinates: { lat: 30.2672, lng: -97.7431 },
      capacity: 50
    },
    price: 0,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    attendees: 32,
    capacity: 50,
    speakers: ['Community Members'],
    tags: ['Local', 'Networking', 'Meetup']
  },
  {
    id: 4,
    title: 'UI/UX Design Summit',
    date: '2026-05-05',
    time: '10:00',
    endTime: '17:00',
    description: 'Comprehensive summit on modern UI/UX design trends and methodologies.',
    category: 'Summit',
    location: {
      name: 'Creative Space Gallery',
      address: '321 Design Avenue, Los Angeles, CA',
      coordinates: { lat: 34.0522, lng: -118.2437 },
      capacity: 300
    },
    price: 199,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    attendees: 245,
    capacity: 300,
    speakers: ['Figma Designer', 'UX Researcher'],
    tags: ['Design', 'UX', 'UI']
  },
  {
    id: 5,
    title: 'DevOps Bootcamp',
    date: '2026-05-20',
    time: '09:00',
    endTime: '16:00',
    description: 'Practical bootcamp covering Docker, Kubernetes, and CI/CD pipelines.',
    category: 'Training',
    location: {
      name: 'Innovation Hub',
      address: '555 Cloud Street, Seattle, WA',
      coordinates: { lat: 47.6062, lng: -122.3321 },
      capacity: 80
    },
    price: 149,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    attendees: 62,
    capacity: 80,
    speakers: ['DevOps Expert'],
    tags: ['DevOps', 'Docker', 'Cloud']
  }
];

// Mock Registered Attendees
export const mockAttendees = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    company: 'Tech Innovations Inc',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    tickets: 1,
    registeredDate: '2026-04-01'
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    company: 'Digital Solutions',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    tickets: 2,
    registeredDate: '2026-04-03'
  },
  {
    id: 3,
    name: 'Carol Williams',
    email: 'carol@example.com',
    company: 'Web Developers Co',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
    tickets: 1,
    registeredDate: '2026-04-05'
  },
  {
    id: 4,
    name: 'David Brown',
    email: 'david@example.com',
    company: 'Code Masters',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    tickets: 3,
    registeredDate: '2026-04-07'
  },
  {
    id: 5,
    name: 'Emma Davis',
    email: 'emma@example.com',
    company: 'Frontend Experts',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    tickets: 1,
    registeredDate: '2026-04-10'
  }
];

// Mock Tickets
export const mockTickets = [
  {
    id: 'CONF-2026-001',
    eventId: 1,
    attendeeId: 1,
    type: 'Early Bird',
    purchaseDate: '2026-04-01',
    price: 199,
    status: 'purchased'
  },
  {
    id: 'CONF-2026-002',
    eventId: 1,
    attendeeId: 2,
    type: 'Standard',
    purchaseDate: '2026-04-03',
    price: 299,
    status: 'purchased'
  },
  {
    id: 'CONF-2026-003',
    eventId: 1,
    attendeeId: 3,
    type: 'Standard',
    purchaseDate: '2026-04-05',
    price: 299,
    status: 'purchased'
  }
];

// Calendar Data
export const calendarDays = {
  2026: {
    4: 30,
    5: 31,
    6: 30
  }
};
