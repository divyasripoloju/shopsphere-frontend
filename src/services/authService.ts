import api from './api';
import { SERVICE_MODE } from './config';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  Role,
} from '../types/auth';

export async function login(request: LoginRequest): Promise<AuthResponse> {
  if (SERVICE_MODE.auth === 'api') {
    const response = await api.post<AuthResponse>('/auth/login', request);
    return response.data;
  }

  const email = request.email.trim().toLowerCase();
  if (!email || !request.password.trim()) {
    throw new Error('Email and password are required');
  }

  const isAdmin = email.includes('admin');
  const role: Role = isAdmin ? 'ROLE_ADMIN' : 'ROLE_USER';

  return {
    token: `mock-jwt-${btoa(`${email}:${role}`)}`,
    user: {
      id: isAdmin ? 'admin-demo-1' : 'user-demo-1',
      fullName: isAdmin ? 'ShopSphere Admin' : 'Divya Sri',
      email,
      role,
    },
  };
}

export async function register(
  request: RegisterRequest,
): Promise<AuthResponse> {
  if (SERVICE_MODE.auth === 'api') {
    const response = await api.post<AuthResponse>('/auth/register', request);
    return response.data;
  }

  if (!request.fullName.trim() || !request.email.trim() || request.password.length < 6) {
    throw new Error('Name, valid email, and password (min 6 chars) are required');
  }

  const email = request.email.trim().toLowerCase();
  return {
    token: `mock-jwt-${btoa(`${email}:ROLE_USER`)}`,
    user: {
      id: `user-${Date.now()}`,
      fullName: request.fullName.trim(),
      email,
      role: 'ROLE_USER',
    },
  };
}
