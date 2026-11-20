export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error?: string;
  success: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

