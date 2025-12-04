import axios from "axios";
import { Service } from "../types/service";
import SERVER from "../config/config";

const API_URL = SERVER + "api/getAllServices";

export async function getServices(): Promise<Service[]> {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.log("Error cargando servicios:", error);
    return [];
  }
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