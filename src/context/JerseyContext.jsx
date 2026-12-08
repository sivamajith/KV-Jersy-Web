import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const JerseyContext = createContext(null);

const AUTH_TOKEN_KEY = 'cskv_admin_token';

function getStoredToken() {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function JerseyProvider({ children }) {
  const [token, setToken] = useState(getStoredToken);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const isAuthenticated = Boolean(token);

  const logout = useCallback(() => {
    setToken('');
    setOrders([]);
    try {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const refreshOrders = useCallback(
    async (overrideToken) => {
      const activeToken = overrideToken ?? token;
      if (!activeToken) return [];

      setLoadingOrders(true);
      try {
        const data = await apiRequest('/orders', { token: activeToken });
        setOrders(data);
        return data;
      } catch (error) {
        if (error.status === 401) {
          logout();
        }
        throw error;
      } finally {
        setLoadingOrders(false);
      }
    },
    [token, logout]
  );

  useEffect(() => {
    if (token) {
      refreshOrders(token).catch(() => {
        // Handled in refreshOrders (e.g. 401 logs out)
      });
    }
  }, [token, refreshOrders]);

  const addOrder = async ({ name, size, backNumber, sleeveType }) => {
    const created = await apiRequest('/orders', {
      method: 'POST',
      body: {
        name: name.trim(),
        size: String(size).trim(),
        backNumber: String(backNumber).trim(),
        sleeveType,
      },
    });

    if (token) {
      setOrders((prev) => [created, ...prev]);
    }
    return created;
  };

  const updateOrder = async (id, updatedFields) => {
    const updated = await apiRequest(`/orders/${encodeURIComponent(id)}`, {
      method: 'PUT',
      token,
      body: {
        name: updatedFields.name.trim(),
        size: String(updatedFields.size).trim(),
        backNumber: String(updatedFields.backNumber).trim(),
        sleeveType: updatedFields.sleeveType,
      },
    });

    setOrders((prev) => prev.map((order) => (order.id === id ? updated : order)));
    return updated;
  };

  const deleteOrder = async (id) => {
    await apiRequest(`/orders/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    });
    setOrders((prev) => prev.filter((order) => order.id !== id));
  };

  const login = async (email, password) => {
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: { email: email.trim(), password },
      });

      try {
        localStorage.setItem(AUTH_TOKEN_KEY, data.token);
      } catch {
        // Ignore storage errors
      }
      setToken(data.token);
      await refreshOrders(data.token);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Invalid email or password. Please try again.',
      };
    }
  };

  return (
    <JerseyContext.Provider
      value={{
        orders,
        loadingOrders,
        refreshOrders,
        addOrder,
        updateOrder,
        deleteOrder,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </JerseyContext.Provider>
  );
}

export function useJersey() {
  const ctx = useContext(JerseyContext);
  if (!ctx) {
    throw new Error('useJersey must be used inside a JerseyProvider');
  }
  return ctx;
}
