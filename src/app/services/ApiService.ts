// API Service - Configuration et utilitaires
// Version adaptée pour backend PHP avec sessions

const API_BASE_URL = "http://localhost:8000";

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  role: 'client' | 'admin';
  address?: string;
}

export class ApiService {
  /**
   * Effectuer une requête API (avec credentials pour les sessions)
   */
  private static async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include', // Important pour les sessions PHP
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erreur API");
      }

      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  }

  // ========================
  // AUTHENTIFICATION (PHP avec sessions)
  // ========================

  /**
   * Inscription d'un nouveau client
   */
  static async register(userData: {
    nom: string;
    prenom: string;
    email: string;
    telephone?: string;
    password: string;
    address?: string;
  }): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify(userData),
      });
      const result = await response.json();
      
      if (result.success && result.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
      }
      
      return result;
    } catch (error) {
      console.error("Erreur register:", error);
      return { success: false, message: "Erreur de connexion au serveur" };
    }
  }

  /**
   * Connexion (client ou admin)
   */
  static async login(email: string, password: string): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();
      
      if (result.success && result.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
      }
      
      return result;
    } catch (error) {
      console.error("Erreur login:", error);
      return { success: false, message: "Erreur de connexion au serveur" };
    }
  }

  /**
   * Déconnexion
   */
  static async logout(): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/logout.php`, {
        method: "POST",
        credentials: 'include',
      });
      const result = await response.json();
      
      if (result.success) {
        localStorage.removeItem('user');
      }
      
      return result;
    } catch (error) {
      console.error("Erreur logout:", error);
      return { success: false, message: "Erreur lors de la déconnexion" };
    }
  }

  /**
   * Vérifier l'état de l'authentification
   */
  static async checkAuth(): Promise<ApiResponse<{ authenticated: boolean; user?: User }>> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/check-auth.php`, {
        method: "GET",
        credentials: 'include',
      });
      return await response.json();
    } catch (error) {
      console.error("Erreur checkAuth:", error);
      return { success: false, message: "Erreur de vérification" };
    }
  }

  /**
   * Récupérer l'utilisateur connecté depuis localStorage
   */
  static getCurrentUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * Vérifier si l'utilisateur est authentifié
   */
  static isAuthenticated(): boolean {
    return localStorage.getItem('user') !== null;
  }

  /**
   * Vérifier si l'utilisateur est admin
   */
  static isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user !== null && user.role === 'admin';
  }

  /**
   * Vérifier si l'utilisateur est client
   */
  static isClient(): boolean {
    const user = this.getCurrentUser();
    return user !== null && user.role === 'client';
  }

  /**
   * Changer le mot de passe
   */
  static async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<any>> {
    return this.request("/auth/change-password.php", {
      method: "POST",
      body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
    });
  }

  // ========================
  // PLATS (Menu)
  // ========================

  static async getPlats(): Promise<ApiResponse<any[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Erreur getPlats:", error);
      return { success: false, message: "Erreur de connexion au serveur" };
    }
  }

  static async getPlatById(id: number): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?id=${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Erreur getPlatById:", error);
      return { success: false, message: "Erreur de connexion au serveur" };
    }
  }

  static async getCategories(): Promise<ApiResponse<any[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=categories`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Erreur getCategories:", error);
      return { success: false, message: "Erreur de connexion au serveur" };
    }
  }

  static async getPlatsByCategory(categoryId: number): Promise<ApiResponse<any[]>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=category&id=${categoryId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Erreur getPlatsByCategory:", error);
      return { success: false, message: "Erreur de connexion au serveur" };
    }
  }

  static async createPlat(platData: any): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(platData),
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: "Erreur de connexion" };
    }
  }

  static async updatePlat(id: number, platData: any): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=update&id=${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(platData),
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: "Erreur de connexion" };
    }
  }

  static async deletePlat(id: number): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=delete&id=${id}`, {
        method: "DELETE",
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: "Erreur de connexion" };
    }
  }

  static async createCategory(name: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=create-category`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: "Erreur de connexion" };
    }
  }

  static async updateCategory(id: number, name: string): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=update-category&id=${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: "Erreur de connexion" };
    }
  }

  static async deleteCategory(id: number): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/plats.php?action=delete-category&id=${id}`, {
        method: "DELETE",
      });
      return await response.json();
    } catch (error) {
      return { success: false, message: "Erreur de connexion" };
    }
  }

  // Compatibilité avec l'ancien nom
  static async getDishes(): Promise<ApiResponse<any[]>> {
    return this.getPlats();
  }

  static async getDishById(id: number): Promise<ApiResponse<any>> {
    return this.getPlatById(id);
  }

  // ========================
  // ORDERS (Commandes)
  // ========================

static async createOrder(orderData: any): Promise<ApiResponse<any>> {
  try {
    const response = await fetch(`${API_BASE_URL}/orders.php?action=create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(orderData),
    });
    return await response.json();
  } catch (error) {
    console.error("Erreur createOrder:", error);
    return { success: false, message: "Erreur de connexion" };
  }
}

  static async getOrders(limit = 20, offset = 0): Promise<ApiResponse<any[]>> {
    return this.request(`/orders.php?limit=${limit}&offset=${offset}`);
  }

  static async getOrderById(id: number): Promise<ApiResponse<any>> {
    return this.request(`/orders.php?id=${id}`);
  }

  static async updateOrder(id: number, data: any): Promise<ApiResponse<any>> {
    return this.request(`/orders.php?id=${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  static async deleteOrder(id: number): Promise<ApiResponse<any>> {
    return this.request(`/orders.php?id=${id}`, {
      method: "DELETE",
    });
  }

  static async getOrdersByStatus(status: string): Promise<ApiResponse<any[]>> {
    return this.request(`/orders.php?status=${status}`);
  }

  // ========================
  // USERS (Utilisateurs)
  // ========================

  static async getUsers(limit = 20, offset = 0): Promise<ApiResponse<any[]>> {
    return this.request(`/users.php?limit=${limit}&offset=${offset}`);
  }

  static async getUserById(id: number): Promise<ApiResponse<any>> {
    return this.request(`/users.php?id=${id}`);
  }

  static async getAllClients(): Promise<ApiResponse<any[]>> {
    return this.request("/users.php?role=client");
  }

  static async getAllAdmins(): Promise<ApiResponse<any[]>> {
    return this.request("/users.php?role=admin");
  }

  static async updateUser(id: number, data: any): Promise<ApiResponse<any>> {
    return this.request(`/users.php?id=${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  static async deleteUser(id: number): Promise<ApiResponse<any>> {
    return this.request(`/users.php?id=${id}`, {
      method: "DELETE",
    });
  }

  // ========================
  // RESERVATIONS
  // ========================
// Créer une réservation
static async createReservation(data: any): Promise<ApiResponse<any>> {
  return this.request("/reservations.php?action=create", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Récupérer toutes les réservations
static async getReservations(limit = 20, offset = 0): Promise<ApiResponse<any[]>> {
  return this.request(`/reservations.php?limit=${limit}&offset=${offset}`);
}

// Récupérer une réservation par ID
static async getReservationById(id: number): Promise<ApiResponse<any>> {
  return this.request(`/reservations.php?id=${id}`);
}

// Mettre à jour le statut d'une réservation (admin)
static async updateReservationStatus(id: number, status: string): Promise<ApiResponse<any>> {
  return this.request(`/reservations.php?action=status&id=${id}`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });
}

// Supprimer une réservation (admin)
static async deleteReservation(id: number): Promise<ApiResponse<any>> {
  return this.request(`/reservations.php?id=${id}`, {
    method: "DELETE",
  });
}

// Vérifier la disponibilité des tables
static async checkAvailability(date: string, time: string, couverts: number): Promise<ApiResponse<any>> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/reservations.php?action=disponibles&date=${date}&heure=${time}&couverts=${couverts}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      }
    );

    const result = await response.json();
    console.log("checkAvailability response:", result); // debug
    return result;
  } catch (error) {
    console.error("Erreur checkAvailability:", error);
    return { success: false, message: "Erreur de connexion" };
  }
}

// Récupérer toutes les tables
static async getTables(): Promise<ApiResponse<any[]>> {
  return this.request(`/reservations.php?action=tables`);
}

  // ========================
  // CONTACT
  // ========================

  static async sendContactMessage(data: any): Promise<ApiResponse<any>> {
    try {
      const response = await fetch(`${API_BASE_URL}/contact.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Erreur sendContactMessage:", error);
      return {
        success: false,
        message: "Erreur de connexion au serveur. Vérifie que PHP est lancé (php -S localhost:8000)"
      };
    }
  }

  static async getContactMessages(limit = 20, offset = 0): Promise<ApiResponse<any[]>> {
    return this.request(`/contact.php?limit=${limit}&offset=${offset}`);
  }

  static async getContactMessageById(id: number): Promise<ApiResponse<any>> {
    return this.request(`/contact.php?id=${id}`);
  }

  static async deleteContactMessage(id: number): Promise<ApiResponse<any>> {
    return this.request(`/contact.php?id=${id}`, {
      method: "DELETE",
    });
  }
}

export default ApiService;