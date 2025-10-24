import type { ApiResponse, PaginatedResponse, Conversation, Message, Appointment, DashboardStats } from '$lib/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

class ApiClient {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Conversations
  async getConversations(page = 1, per_page = 20): Promise<PaginatedResponse<Conversation>> {
    return this.request(`/conversations?page=${page}&per_page=${per_page}`);
  }

  async getConversation(id: string): Promise<ApiResponse<Conversation>> {
    return this.request(`/conversations/${id}`);
  }

  // Messages
  async getMessages(conversationId: string, page = 1): Promise<PaginatedResponse<Message>> {
    return this.request(`/conversations/${conversationId}/messages?page=${page}`);
  }

  async sendMessage(conversationId: string, content: string): Promise<ApiResponse<Message>> {
    return this.request(`/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
  }

  // Appointments
  async getAppointments(page = 1): Promise<PaginatedResponse<Appointment>> {
    return this.request(`/appointments?page=${page}`);
  }

  async createAppointment(appointment: Partial<Appointment>): Promise<ApiResponse<Appointment>> {
    return this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointment),
    });
  }

  async updateAppointment(id: string, updates: Partial<Appointment>): Promise<ApiResponse<Appointment>> {
    return this.request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  // Dashboard
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    return this.request('/dashboard/stats');
  }

  // WhatsApp Webhook (for testing)
  async triggerWebhook(phoneNumber: string, message: string): Promise<ApiResponse<any>> {
    return this.request('/webhooks/whatsapp', {
      method: 'POST',
      body: JSON.stringify({
        entry: [{
          changes: [{
            value: {
              messages: [{
                from: phoneNumber,
                text: { body: message },
                type: 'text'
              }]
            }
          }]
        }]
      }),
    });
  }
}

export const api = new ApiClient();