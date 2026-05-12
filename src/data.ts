import { Service, Client, Professional, ServiceRequest } from './types';

export const services: Service[] = [
  {
    id: 's1',
    name: 'Mecánica Integral',
    professionalName: 'Pedro Martínez',
    professionalId: 'p1',
    price: 80,
    rating: 4.9,
    category: 'Mecánica',
    image: 'https://sefhor.com/wp-content/uploads/mecanico-vehiculos.jpg'
  },
  {
    id: 's2',
    name: 'Instalaciones Eléctricas',
    professionalName: 'Julian Sastre',
    professionalId: 'p2',
    price: 50,
    rating: 4.8,
    category: 'Electricidad',
    image: 'https://grupoindustronic.com/wp-content/uploads/2024/06/Instalacion-electrica.webp'
  },
  {
    id: 's3',
    name: 'Fontanería Urgente',
    professionalName: 'Marcos Rivas',
    professionalId: 'p3',
    price: 45,
    rating: 4.7,
    category: 'Fontanería',
    image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's4',
    name: 'Jardinería y Paisajismo',
    professionalName: 'Sofía Laredo',
    professionalId: 'p4',
    price: 35,
    rating: 5.0,
    category: 'Jardinería',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's5',
    name: 'Albañilería y Reformas',
    professionalName: 'Alberto Ruiz',
    professionalId: 'p5',
    price: 120,
    rating: 4.6,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's6',
    name: 'Chef a Domicilio',
    professionalName: 'Diana Prince',
    professionalId: 'p6',
    price: 150,
    rating: 4.9,
    category: 'Gastronomía',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's7',
    name: 'Limpieza Personalizada',
    professionalName: 'Lucía Torres',
    professionalId: 'p7',
    price: 25,
    rating: 4.8,
    category: 'Limpieza',
    image: 'https://www.emiser.es/wp-content/uploads/2023/09/limpieza-de-oficinas.jpg'
  },
  {
    id: 's8',
    name: 'Carpintería de Autor',
    professionalName: 'Hugo Boss',
    professionalId: 'p8',
    price: 90,
    rating: 4.7,
    category: 'Carpintería',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's9',
    name: 'Reparación de Lavadoras',
    professionalName: 'Enrique Iglesias',
    professionalId: 'p9',
    price: 60,
    rating: 4.5,
    category: 'Electrodomésticos',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's10',
    name: 'Pintura de Interiores',
    professionalName: 'Pablo Picasso',
    professionalId: 'p10',
    price: 40,
    rating: 4.9,
    category: 'Pintura',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's11',
    name: 'Paseo y Cuidado de Canes',
    professionalName: 'César Millán',
    professionalId: 'p11',
    price: 15,
    rating: 5.0,
    category: 'Mascotas',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=300&h=200'
  },
  {
    id: 's12',
    name: 'Clases de Inglés (C1)',
    professionalName: 'Will Smith',
    professionalId: 'p12',
    price: 30,
    rating: 4.8,
    category: 'Educación',
    image: 'https://images.unsplash.com/photo-1543165796-5426273eaab3?auto=format&fit=crop&q=80&w=300&h=200'
  }
];

export const clients: Client[] = [
  {
    id: 'c1',
    name: 'Ricardo Sosa',
    email: 'rsosa@email.com',
    avatar: 'https://i.pravatar.cc/150?u=c1',
    phone: '+52 555-9090',
    address: 'Calle Falsa 123, Colonia Roma',
    history: [
      { id: 'h1', serviceId: 's1', serviceName: 'Mecánica Integral', date: '2024-03-10', status: 'Completado' },
      { id: 'h2', serviceId: 's3', serviceName: 'Fontanería Urgente', date: '2024-04-15', status: 'En Proceso' }
    ]
  },
  {
    id: 'c2',
    name: 'Carmen Vega',
    email: 'carmen.veg@email.com',
    avatar: 'https://i.pravatar.cc/150?u=c2',
    phone: '+52 555-8080',
    address: 'Av. Siempre Viva 742',
    history: [
      { id: 'h3', serviceId: 's2', serviceName: 'Instalaciones Eléctricas', date: '2024-02-20', status: 'Completado' }
    ]
  },
  {
    id: 'c3',
    name: 'María García',
    email: 'mgarcia@email.com',
    avatar: 'https://i.pravatar.cc/150?u=c3',
    phone: '+52 555-7070',
    address: 'Paseo de la Reforma 450',
    history: []
  },
  {
    id: 'c4',
    name: 'Roberto Jiménez',
    email: 'rjimenez@email.com',
    avatar: 'https://i.pravatar.cc/150?u=c4',
    phone: '+52 555-6060',
    address: 'Insurgentes Sur 12',
    history: [
      { id: 'h4', serviceId: 's4', serviceName: 'Jardinería y Paisajismo', date: '2024-04-22', status: 'Completado' }
    ]
  }
];

export const professionals: Professional[] = [
  {
    id: 'p1',
    name: 'Pedro Martínez',
    title: 'Mecánico Automotriz Experto',
    experience: '15 años',
    rating: 4.9,
    location: 'Sector Norte',
    distance: 2.1,
    avatar: 'https://i.pravatar.cc/150?u=p1',
    description: 'Especialista en motores diesel y gasolina. Ofrezco servicio a domicilio y diagnóstico computarizado.',
    skills: ['Motores', 'Frenos', 'Suspensión', 'Electricidad automotriz'],
    phone: '+52 555-0101',
    status: 'Disponible',
    verified: true,
    reviewsCount: 145,
    joinedDate: '2022-01-15',
    gallery: [
      'https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'p2',
    name: 'Julian Sastre',
    title: 'Electricista Certificado',
    experience: '10 años',
    rating: 4.8,
    location: 'Centro Histórico',
    distance: 0.8,
    avatar: 'https://i.pravatar.cc/150?u=p2',
    description: 'Todo tipo de instalaciones eléctricas residenciales e industriales. Mantenimiento preventivo.',
    skills: ['Instalaciones', 'Tableros', 'Cortocircuitos', 'Iluminación LED'],
    phone: '+52 555-0202',
    status: 'Disponible',
    verified: true,
    reviewsCount: 89,
    joinedDate: '2022-08-10',
    gallery: [
      'https://images.unsplash.com/photo-1558211583-030ee6175e34?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'p3',
    name: 'Marcos Rivas',
    title: 'Maestro Plomero',
    experience: '20 años',
    rating: 4.7,
    location: 'Barrio Oriente',
    distance: 3.5,
    avatar: 'https://i.pravatar.cc/150?u=p3',
    description: 'Especialista en fugas, drenajes y calentadores. Trabajo garantizado con materiales de primera.',
    skills: ['Tuberías', 'Bombas de agua', 'Fugas', 'Calentadores'],
    phone: '+52 555-0303',
    status: 'Ocupado',
    verified: false,
    reviewsCount: 210,
    joinedDate: '2021-03-22',
    gallery: []
  },
  {
    id: 'p4',
    name: 'Sofía Laredo',
    title: 'Técnica en Paisajismo',
    experience: '7 años',
    rating: 5.0,
    location: 'Zona Poniente',
    distance: 1.5,
    avatar: 'https://i.pravatar.cc/150?u=p4',
    description: 'Diseño y mantenimiento de jardines. Especialista en plantas de sombra e instalación de riego.',
    skills: ['Poda', 'Diseño', 'Sistemas de riego', 'Fertilización'],
    phone: '+52 555-0404',
    status: 'Disponible',
    verified: true,
    reviewsCount: 56,
    joinedDate: '2023-11-05',
    gallery: [
      'https://images.unsplash.com/photo-1558905619-1ae7d188094a?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'p5',
    name: 'Alberto Ruiz',
    title: 'Maestro de Obra',
    experience: '25 años',
    rating: 4.6,
    location: 'Zona Este',
    distance: 5.2,
    avatar: 'https://i.pravatar.cc/150?u=p5',
    description: 'Construcción desde cero, remodelaciones, colocación de pisos y azulejos. Seriedad y cumplimiento.',
    skills: ['Albañilería', 'Pintura', 'Impermeabilización', 'Yeso'],
    phone: '+52 555-0505',
    status: 'Disponible',
    verified: true,
    reviewsCount: 312,
    joinedDate: '2020-05-12',
    gallery: [
      'https://images.unsplash.com/photo-1589939705384-5185138a04b9?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'p6',
    name: 'Diana Prince',
    title: 'Chef Profesional',
    experience: '12 años',
    rating: 4.9,
    location: 'Polanco',
    distance: 0.5,
    avatar: 'https://i.pravatar.cc/150?u=p6',
    description: 'Servicio de catering para eventos privados y cenas románticas. Especialidad en cocina mediterránea.',
    skills: ['Cocina', 'Catering', 'Eventos', 'Pastelería'],
    phone: '+52 555-0606',
    status: 'Disponible',
    verified: true,
    reviewsCount: 78,
    joinedDate: '2023-01-20',
    gallery: [
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'p7',
    name: 'Lucía Torres',
    title: 'Especialista en Limpieza',
    experience: '5 años',
    rating: 4.8,
    location: 'Centro',
    distance: 1.1,
    avatar: 'https://i.pravatar.cc/150?u=p7',
    description: 'Limpieza profunda de departamentos y oficinas. Uso de productos ecológicos opcional.',
    skills: ['Limpieza', 'Desinfección', 'Organización', 'Planchado'],
    phone: '+52 555-0707',
    status: 'Disponible',
    verified: true,
    reviewsCount: 92,
    joinedDate: '2023-05-15',
    gallery: []
  },
  {
    id: 'p8',
    name: 'Hugo Boss',
    title: 'Ebanista Profesional',
    experience: '18 años',
    rating: 4.7,
    location: 'Zona Industrial',
    distance: 4.5,
    avatar: 'https://i.pravatar.cc/150?u=p8',
    description: 'Fabricación y reparación de muebles a medida. Restauración de antigüedades.',
    skills: ['Carpintería', 'Ebanistería', 'Restauración', 'Barnizado'],
    phone: '+52 555-0808',
    status: 'Ocupado',
    verified: false,
    reviewsCount: 156,
    joinedDate: '2021-11-20',
    gallery: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'p9',
    name: 'Enrique Iglesias',
    title: 'Técnico de Línea Blanca',
    experience: '10 años',
    rating: 4.5,
    location: 'Sector Sur',
    distance: 2.8,
    avatar: 'https://i.pravatar.cc/150?u=p9',
    description: 'Reparación de lavadoras, refrigeradores y secadoras. Repuestos originales con garantía.',
    skills: ['Electrodomésticos', 'Electrónica', 'Mantenimiento', 'Línea Blanca'],
    phone: '+52 555-0909',
    status: 'Disponible',
    verified: true,
    reviewsCount: 64,
    joinedDate: '2022-04-10',
    gallery: []
  },
  {
    id: 'p10',
    name: 'Pablo Picasso',
    title: 'Pintor de Interiores',
    experience: '12 años',
    rating: 4.9,
    location: 'Sector Norte',
    distance: 3.2,
    avatar: 'https://i.pravatar.cc/150?u=p10',
    description: 'Especialista en acabados de lujo, texturizados y combinación de colores. Limpieza garantizada al finalizar.',
    skills: ['Pintura', 'Decoración', 'Acabados', 'Papel Tapiz'],
    phone: '+52 555-1010',
    status: 'Disponible',
    verified: true,
    reviewsCount: 88,
    joinedDate: '2021-06-30',
    gallery: []
  },
  {
    id: 'p11',
    name: 'César Millán',
    title: 'Entrenador Canino',
    experience: '20 años',
    rating: 5.0,
    location: 'Todas las zonas',
    distance: 0.0,
    avatar: 'https://i.pravatar.cc/150?u=p11',
    description: 'Paseos grupales o individuales. Entrenamiento básico de obediencia y corrección de conducta.',
    skills: ['Entrenamiento', 'Paseo', 'Cuidado', 'Psicología Canina'],
    phone: '+52 555-1111',
    status: 'Disponible',
    verified: true,
    reviewsCount: 450,
    joinedDate: '2019-01-01',
    gallery: []
  },
  {
    id: 'p12',
    name: 'Will Smith',
    title: 'Tutor de Inglés nativo',
    experience: '8 años',
    rating: 4.8,
    location: 'Online / Domicilio',
    distance: 1.5,
    avatar: 'https://i.pravatar.cc/150?u=p12',
    description: 'Clases dinámicas enfocadas en conversación y preparación para exámenes internacionales (TOEFL/IELTS).',
    skills: ['Inglés', 'Conversación', 'Traducción', 'Preparación Exámenes'],
    phone: '+52 555-1212',
    status: 'Disponible',
    verified: true,
    reviewsCount: 42,
    joinedDate: '2023-09-12',
    gallery: []
  }
];

export const serviceRequests: ServiceRequest[] = [
  {
    id: 'req1',
    clientId: 'c1',
    clientName: 'Ricardo Sosa',
    professionalId: 'p1',
    serviceName: 'Mecánica Integral',
    description: 'El coche hace un ruido extraño al frenar y sale humo blanco.',
    status: 'Pendiente',
    createdAt: '2024-05-10T10:00:00Z',
    preferredDate: '2024-05-14'
  },
  {
    id: 'req2',
    clientId: 'c2',
    clientName: 'Carmen Vega',
    professionalId: 'p2',
    serviceName: 'Instalaciones Eléctricas',
    description: 'Quisiera instalar 3 lámparas nuevas en el salón y revisar el tablero principal.',
    status: 'Cotizada',
    createdAt: '2024-05-08T09:30:00Z',
    preferredDate: '2024-05-15',
    budget: 120,
    estimatedTime: '4 horas',
    professionalNote: 'Incluye materiales básicos y mano de obra.'
  },
  {
    id: 'req3',
    clientId: 'c3',
    clientName: 'María García',
    professionalId: 'p6',
    serviceName: 'Chef a Domicilio',
    description: 'Cena para dos personas, aniversario. Menú de 3 tiempos.',
    status: 'Pendiente',
    createdAt: '2024-05-11T18:00:00Z',
    preferredDate: '2024-05-20'
  },
  {
    id: 'req4',
    clientId: 'c4',
    clientName: 'Roberto Jiménez',
    professionalId: 'p5',
    serviceName: 'Albañilería y Reformas',
    description: 'Reparación de pared con humedad en el baño.',
    status: 'Finalizada',
    createdAt: '2024-04-20T10:00:00Z',
    preferredDate: '2024-04-22'
  }
];
