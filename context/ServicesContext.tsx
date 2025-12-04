import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getServices } from "../mocks/services";
import { Service, ServiceStatus } from "../types/service";

interface ServicesContextProps {
  services: Service[];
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
}

const ServicesContext = createContext<ServicesContextProps>({} as any);

export const ServicesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [filterStatus, setFilterStatus] = useState<ServiceStatus | "todos">("todos");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const [workerStats, setWorkerStats] = useState({
    totalJobs: 0,
    completed: 0,
    rating: 4.7,
    earnings: 0,
  });

  // 🟢 CARGA REAL DE SERVICIOS DESDE LA API
  useEffect(() => {
    async function load() {
      const data = await getServices();
      const normalized = data.map(s => ({
        ...s,
        location: {
          latitude: Number(s.latitude),
          longitude: Number(s.longitude),
        }
      }));
      setServices(normalized);

      // Calcular estadísticas básicas
      const completed = normalized.filter(s => s.status === "completado").length;
      const earnings = normalized.reduce((sum, s) => sum + (s.status === "completado" ? s.price : 0), 0);

      setWorkerStats({
        totalJobs: normalized.length,
        completed,
        rating: 4.8, // puedes cambiar luego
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

  return (
    <ServicesContext.Provider
      value={{
        services,
        setServices,
        filteredServices,
        filterStatus,
        setFilterStatus,
        selectedService,
        setSelectedService,
        workerStats,
      }}
    >
      {children}
    </ServicesContext.Provider>
  );
};

export const useServices = () => useContext(ServicesContext);