import { API_CONFIG } from '../config/api';

const API_BASE_URL = API_CONFIG.baseURL;

/**
 * Generic fetch wrapper for API calls
 */
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, { ...defaultOptions, ...options });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData?.error?.message || `API error: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
};

/**
 * Events API
 */
export const eventsAPI = {
  // Get events for a specific PG location
  getEventsByPG: (pgCode) =>
    apiCall(`/pg/${pgCode}/events`),

  // Get all events (if endpoint exists)
  getAll: () =>
    apiCall("/events"),
};

/**
 * Speakers API
 */
export const speakersAPI = {
  // Create a new speaker application
  create: (data) =>
    apiCall("/speakers", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get speaker by ID
  getById: (id) =>
    apiCall(`/speakers/${id}`),

  // Get all speakers
  getAll: () =>
    apiCall("/speakers"),
};

/**
 * Startups API
 */
export const startupsAPI = {
  // Create a new startup lead
  createLead: (data) =>
    apiCall("/startups/leads", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get startup lead by ID
  getLeadById: (id) =>
    apiCall(`/startups/leads/${id}`),

  // Get all startup leads
  getLeads: () =>
    apiCall("/startups/leads"),
};

/**
 * Auth API (for future use)
 */
export const authAPI = {
  login: (email, password) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (data) =>
    apiCall("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  logout: () =>
    apiCall("/auth/logout", {
      method: "POST",
    }),
};

export default {
  eventsAPI,
  speakersAPI,
  startupsAPI,
  authAPI,
};
