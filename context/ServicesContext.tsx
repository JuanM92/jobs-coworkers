import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getServicesAndCategories } from "../mocks/services";
import { Service, ServiceStatus, ServiceCategory } from "../types/service";
import { Droplet, HelpCircle, Paintbrush, Sparkles, SunDim, Trees, Wrench, Zap } from "lucide-react-native";

interface ServicesContextProps {
  services: Service[];
  categories: ServiceCategory[];
  setServices: (s: Service[]) => void;
  filteredServices: Service[];
  filterStatus: ServiceStatus | "todos";
  setFilterStatus: (status: ServiceStatus | "todos") => void;
  selectedService: Service | null;
  setSelectedService: (s: Service | null) => void;
  workerStats: {
    totalJobs: number;
    completed: number;
    rating: number;
    earnings: number;
  };
  getCategoryIcon: (categoryId: string) => any;
  getCategoryColor: (categoryId: string) => string;
}

const ServicesContext = createContext<ServicesContextProps>({} as any);

export const ServicesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [filterStatus, setFilterStatus] = useState<ServiceStatus | "todos">("todos");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const [workerStats, setWorkerStats] = useState({
    totalJobs: 0,
    completed: 0,
    rating: 4.7,
    earnings: 0,
  });

  useEffect(() => {
    async function load() {
      const data = await getServicesAndCategories();
      const normalizedServices = data.services.map(s => ({
        ...s,
        location: {
          latitude: Number(s.latitude),
          longitude: Number(s.longitude),
        }
      }));
      setServices(normalizedServices);
      setCategories(data.categories);
      const completed = normalizedServices.filter(s => s.status === "completado").length;
      const earnings = normalizedServices.reduce((sum, s) => sum + (s.status === "completado" ? s.price : 0), 0);
      setWorkerStats({
        totalJobs: normalizedServices.length,
        completed,
        rating: 1,
        earnings,
      });
    }
    load();
  }, []);

  // FILTROS
  useEffect(() => {
    if (filterStatus === "todos") {
      setFilteredServices(services);
    } else {
      setFilteredServices(services.filter(s => s.status === filterStatus));
    }
  }, [filterStatus, services]);

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return HelpCircle;
    const iconMap: Record<string, any> = {
      'Hammer': Hammer,
      'Paintbrush': Paintbrush,
      'Wrench': Wrench,
      'Droplet': Droplet,
      'Zap': Zap,
      'Trees': Trees,
      'Sparkles': Sparkles,
      'SunDim': SunDim,
      'Earth': require('lucide-react-native').Earth,
      'Package': require('lucide-react-native').Package,
      'CircleGauge': require('lucide-react-native').CircleGauge,
    };
    return iconMap[category.Icon] || HelpCircle;
  };

  const getCategoryColor = (categoryId: string): string => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.Color : '#000000';
  };

  useEffect(() => {
    const loadServicesAndCategories = async () => {
      try {
        const data = await getServicesAndCategories();
        if (!data || !data.services || !Array.isArray(data.services)) {
          console.error("❌ La estructura de datos no es la esperada:", data);
          return;
        }
        const normalizedServices = data.services.map(s => ({
          ...s,
          location: {
            latitude: Number(s.latitude),
            longitude: Number(s.longitude),
          }
        }));
        setServices(normalizedServices);
        setCategories(data.categories);
        const completed = normalizedServices.filter(s => s.status === "completado").length;
        const earnings = normalizedServices.reduce((sum, s) => sum + (s.status === "completado" ? s.price : 0), 0);
        setWorkerStats({
          totalJobs: normalizedServices.length,
          completed,
          rating: 4.8,
          earnings,
        });
        console.log("🔄 Servicios y categorías actualizados desde el Contexto");
      } catch (error) {
        console.error("❌ Error cargando servicios y categorías:", error);
      }
    };
    loadServicesAndCategories();
    const intervalId = setInterval(loadServicesAndCategories, 10000);
    return () => {
      console.log("🛑 Limpiando intervalo de actualización");
      clearInterval(intervalId);
    };
  }, []);

  return (
    <ServicesContext.Provider
      value={{
        services,
        categories,
        setServices,
        filteredServices,
        filterStatus,
        setFilterStatus,
        selectedService,
        setSelectedService,
        workerStats,
        getCategoryIcon,
        getCategoryColor,
      }}
    >
      {children}
    </ServicesContext.Provider>
  );
};

export const useServices = () => useContext(ServicesContext);