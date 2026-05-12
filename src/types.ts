/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  professionalName: string;
  professionalId: string;
  price: number;
  rating: number;
  category: string;
  image: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  address: string;
  history: ServiceHistory[];
}

export interface ServiceHistory {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  status: 'Completado' | 'En Proceso' | 'Cancelado';
}

export interface Professional {
  id: string;
  name: string;
  title: string;
  experience: string;
  rating: number;
  location: string;
  distance: number;
  avatar: string;
  description: string;
  skills: string[];
  phone: string;
  status: 'Disponible' | 'Ocupado';
  verified: boolean;
  gallery: string[];
  reviewsCount: number;
  joinedDate: string;
}

export interface ServiceRequest {
  id: string;
  clientId: string;
  clientName: string;
  professionalId: string;
  serviceName: string;
  description: string;
  status: 'Pendiente' | 'Aceptada' | 'Rechazada' | 'Cotizada' | 'Finalizada';
  createdAt: string;
  preferredDate: string;
  budget?: number;
  estimatedTime?: string;
  professionalNote?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'location';
}
