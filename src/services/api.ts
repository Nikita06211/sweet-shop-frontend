import axios from 'axios';
import type { AxiosInstance, AxiosError } from 'axios';
import type { 
  AuthResponse, 
  Sweet, 
  SweetsResponse, 
  SweetResponse,
  SearchParams 
} from '../types';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/register', {
      email,
      password,
    });
    return response.data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  }

  // Sweets endpoints
  async getSweets(): Promise<Sweet[]> {
    const response = await this.api.get<SweetsResponse>('/sweets');
    return response.data.data.sweets.map(sweet => ({
      ...sweet,
      price: Number(sweet.price),
      quantity: Number(sweet.quantity),
    }));
  }

  async searchSweets(params: SearchParams): Promise<Sweet[]> {
    const queryParams = new URLSearchParams();
    if (params.name) queryParams.append('name', params.name);
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());

    const response = await this.api.get<SweetsResponse>(
      `/sweets/search?${queryParams.toString()}`
    );
    return response.data.data.sweets.map(sweet => ({
      ...sweet,
      price: Number(sweet.price),
      quantity: Number(sweet.quantity),
    }));
  }

  async getSweet(id: string): Promise<Sweet> {
    const response = await this.api.get<SweetResponse>(`/sweets/${id}`);
    const sweet = response.data.data.sweet;
    return {
      ...sweet,
      price: Number(sweet.price),
      quantity: Number(sweet.quantity),
    };
  }

  async createSweet(sweet: Omit<Sweet, 'id' | 'createdAt' | 'updatedAt'>): Promise<Sweet> {
    const response = await this.api.post<SweetResponse>('/sweets', sweet);
    return response.data.data.sweet;
  }

  async updateSweet(
    id: string,
    updates: Partial<Omit<Sweet, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<Sweet> {
    const response = await this.api.put<SweetResponse>(`/sweets/${id}`, updates);
    return response.data.data.sweet;
  }

  async deleteSweet(id: string): Promise<void> {
    await this.api.delete(`/sweets/${id}`);
  }

  async purchaseSweet(id: string, quantity: number): Promise<Sweet> {
    const response = await this.api.post<SweetResponse>(`/sweets/${id}/purchase`, {
      quantity,
    });
    const sweet = response.data.data.sweet;
    return {
      ...sweet,
      price: Number(sweet.price),
      quantity: Number(sweet.quantity),
    };
  }

  async restockSweet(id: string, quantity: number): Promise<Sweet> {
    const response = await this.api.post<SweetResponse>(`/sweets/${id}/restock`, {
      quantity,
    });
    const sweet = response.data.data.sweet;
    return {
      ...sweet,
      price: Number(sweet.price),
      quantity: Number(sweet.quantity),
    };
  }
}

export const apiService = new ApiService();