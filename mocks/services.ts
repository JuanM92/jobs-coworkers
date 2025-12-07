import axios from "axios";
import { Service, ServiceCategory, ApiResponse } from "../types/service";
import SERVER from "../config/config";

const API_URL = SERVER + "api/getAllServices";

export async function getServicesAndCategories(): Promise<ApiResponse> {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.log("Error cargando servicios:", error);
    return { services: [], categories: [] };
  }
}

export async function getServices(): Promise<Service[]> {
  const data = await getServicesAndCategories();
  return data.services;
}

export async function getCategories(): Promise<ServiceCategory[]> {
  const data = await getServicesAndCategories();
  return data.categories;
}

export async function getServiceById(id: number): Promise<Service | null> {
  try {
    const response = await axios.get(API_URL + "get/" + id);
    return response.data;
  } catch (error) {
    console.log("Error cargando servicio:", error);
    return null;
  }
}