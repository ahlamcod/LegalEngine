import { projectId, publicAnonKey } from './supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-07d2a674`;

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Initialize database with seed data
export async function initializeDatabase(): Promise<ApiResponse<any>> {
  try {
    const response = await fetch(`${API_BASE}/init-database`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    return { success: data.success, data, error: data.error };
  } catch (error: any) {
    console.error('Error initializing database:', error);
    return { success: false, error: error.message };
  }
}

// Get all laws
export async function getAllLaws(): Promise<ApiResponse<any[]>> {
  try {
    const response = await fetch(`${API_BASE}/laws`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();
    return { success: data.success, data: data.laws, error: data.error };
  } catch (error: any) {
    console.error('Error fetching laws:', error);
    return { success: false, error: error.message };
  }
}

// Get specific law by ID
export async function getLawById(id: string): Promise<ApiResponse<any>> {
  try {
    const response = await fetch(`${API_BASE}/laws/${id}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();
    return { success: data.success, data: data.law, error: data.error };
  } catch (error: any) {
    console.error('Error fetching law:', error);
    return { success: false, error: error.message };
  }
}

// Get explanation for an article
export async function getExplanation(itemId: string): Promise<ApiResponse<string>> {
  try {
    const response = await fetch(`${API_BASE}/explanations/${itemId}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();
    return { success: data.success, data: data.explanation, error: data.error };
  } catch (error: any) {
    console.error('Error fetching explanation:', error);
    return { success: false, error: error.message };
  }
}

// Search across all content
export async function searchLaws(query: string): Promise<ApiResponse<any[]>> {
  try {
    const response = await fetch(`${API_BASE}/search`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    const data = await response.json();
    return { success: data.success, data: data.results, error: data.error };
  } catch (error: any) {
    console.error('Error searching:', error);
    return { success: false, error: error.message };
  }
}

// Health check
export async function healthCheck(): Promise<ApiResponse<any>> {
  try {
    const response = await fetch(`${API_BASE}/health`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });

    const data = await response.json();
    return { success: true, data };
  } catch (error: any) {
    console.error('Error with health check:', error);
    return { success: false, error: error.message };
  }
}
