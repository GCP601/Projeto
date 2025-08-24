// src/services/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api/rest", // backend rodando local
});


const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get('/');
  return response.data;
};

export const getProductById = async (id: number): Promise<Product | null> => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) return null;
    throw error;
  }
};

export const createProduct = async (data: NewProduct): Promise<Product> => {
  const response = await api.post('/', data);
  return response.data;
};

export const updateProduct = async (id: number, data: Partial<NewProduct>): Promise<Product> => {
  const response = await api.put(`/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await api.delete(`/${id}`);
};
