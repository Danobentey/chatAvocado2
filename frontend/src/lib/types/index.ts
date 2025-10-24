// Core API types for the ChatAvocado platform

export interface Business {
  id: string;
  name: string;
  phone_number: string;
  whatsapp_phone_number_id: string;
  whatsapp_access_token: string;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  business_id: string;
  customer_phone: string;
  customer_name?: string;
  status: 'active' | 'inactive' | 'closed';
  last_message_at: string;
  created_at: string;
  updated_at: string;
  messages?: Message[];
}

export interface Message {
  id: string;
  conversation_id: string;
  from_phone: string;
  to_phone: string;
  message_type: 'text' | 'image' | 'document';
  content: string;
  whatsapp_message_id?: string;
  direction: 'inbound' | 'outbound';
  ai_processed: boolean;
  ai_intent?: string;
  ai_extracted_data?: Record<string, any>;
  created_at: string;
}

export interface Appointment {
  id: string;
  business_id: string;
  conversation_id?: string;
  customer_name: string;
  customer_phone: string;
  service_type: string;
  scheduled_at: string;
  duration_minutes: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Schedule {
  id: string;
  business_id: string;
  day_of_week: number; // 0-6, Sunday = 0
  start_time: string; // HH:mm format
  end_time: string; // HH:mm format
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  data: T;
  status: 'ok' | 'error';
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total_count: number;
    total_pages: number;
  };
}

export interface DashboardStats {
  total_conversations: number;
  active_conversations: number;
  pending_appointments: number;
  messages_today: number;
  response_rate: number;
  avg_response_time_minutes: number;
}