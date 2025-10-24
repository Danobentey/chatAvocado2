import { writable } from 'svelte/store';
import type { Conversation, Message, Appointment, DashboardStats } from '$lib/types';

// Dashboard stats store
export const dashboardStats = writable<DashboardStats | null>(null);

// Conversations store
export const conversations = writable<Conversation[]>([]);
export const activeConversation = writable<Conversation | null>(null);

// Messages store for the active conversation
export const messages = writable<Message[]>([]);

// Appointments store
export const appointments = writable<Appointment[]>([]);

// UI state stores
export const isLoading = writable(false);
export const error = writable<string | null>(null);

// Real-time WebSocket connection status
export const wsConnected = writable(false);

// Helper functions
export function setError(message: string) {
  error.set(message);
  setTimeout(() => error.set(null), 5000); // Clear error after 5 seconds
}

export function addMessage(message: Message) {
  messages.update(msgs => [...msgs, message]);
}