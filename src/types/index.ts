export interface User {
    id: string;
    email: string;
    role: 'user' | 'admin';
    createdAt: string;
    updatedAt: string;
  }
  
  export interface Sweet {
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
    imageUrl: string;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface AuthResponse {
    status: string;
    message: string;
    data: {
      user: User;
      token: string;
    };
  }
  
  export interface SweetsResponse {
    status: string;
    message: string;
    data: {
      sweets: Sweet[];
    };
  }
  
  export interface SweetResponse {
    status: string;
    message: string;
    data: {
      sweet: Sweet;
    };
  }
  
  export interface SearchParams {
    name?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
  }