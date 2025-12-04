export type ServiceCategory = 
  | 'carpinteria'
  | 'pintura'
  | 'mecanica'
  | 'plomeria'
  | 'electricidad'
  | 'jardineria'
  | 'limpieza'
  | 'polarizado';


export type ServiceStatus = 'disponible' | 'en_progreso' | 'completado';

export interface Service {
  location: any;
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  client: string;
  idCliente: number;
  address: string;
  latitude: number;
  longitude: number;
  price: number;
  status: ServiceStatus;
  date: string;
  urgency: "baja" | "media" | "alta";
  estimatedDuration: string;
  imageUrl: string;
  coworker: number | null;
  chat: number | null;
}

export interface WorkerStats {
  totalJobs: number;
  completed: number;
  rating: number;
  earnings: number;
}