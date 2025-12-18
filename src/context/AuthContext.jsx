import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// API Base URL
const API_URL = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('ea_token'));

  useEffect(() => {
    // Check for saved session
    const checkAuth = async () => {
      if (token) {
        try {
          const response = await fetch(`${API_URL}/auth/me.php`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            if (data.success && data.user) {
              setUser(data.user);
            } else {
              logout();
            }
          } else {
            // Token invalid - silently logout (401 is expected for expired tokens)
            logout();
          }
        } catch (error) {
          // Network error - try to use cached user data
          const cachedUser = localStorage.getItem('ea_user');
          if (cachedUser) {
            try {
              setUser(JSON.parse(cachedUser));
            } catch {
              logout();
            }
          }
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data);
        setToken(data.token);
        localStorage.setItem('ea_token', data.token);
        localStorage.setItem('ea_user', JSON.stringify(data)); // Backup
        return { success: true, user: data };
      } else {
        return { success: false, error: data.message || 'Error de inicio de sesión' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Error de conexión' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await fetch(`${API_URL}/auth/register.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        return { success: true };
      } else {
        return { success: false, error: data.message || 'Error en registro' };
      }
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: 'Error de conexión' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ea_token');
    localStorage.removeItem('ea_user');
  };

  const updateProfile = (updates) => {
    // Optimistic update
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('ea_user', JSON.stringify(updatedUser));
    
    // TODO: Send update to API
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, register, updateProfile, token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
