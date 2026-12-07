import React, { createContext, useContext, useEffect, useState } from 'react';

const JerseyContext = createContext(null);

const ORDERS_STORAGE_KEY = 'cskv_jersey_orders';
const AUTH_STORAGE_KEY = 'cskv_admin_auth';

export const ADMIN_EMAIL = 'admin@citizensportsclubkv.com';
export const ADMIN_PASSWORD = 'Citizen@2026';

const INITIAL_SAMPLE_ORDERS = [
  {
    id: 'CSKV-1001',
    name: 'Karthik V',
    size: '40',
    backNumber: '10',
    sleeveType: 'Half Hand',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'CSKV-1002',
    name: 'Arjun Kumar',
    size: '42',
    backNumber: '7',
    sleeveType: 'Full Hand',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

function loadInitialOrders() {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_ORDERS));
    return INITIAL_SAMPLE_ORDERS;
  } catch {
    return INITIAL_SAMPLE_ORDERS;
  }
}

export function JerseyProvider({ children }) {
  const [orders, setOrders] = useState(loadInitialOrders);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const addOrder = ({ name, size, backNumber, sleeveType }) => {
    const nextNumber = 1001 + orders.length + Math.floor(Math.random() * 90);
    const newOrder = {
      id: `CSKV-${nextNumber}`,
      name: name.trim(),
      size: String(size).trim(),
      backNumber: String(backNumber).trim(),
      sleeveType,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrder = (id, updatedFields) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? {
              ...order,
              name: updatedFields.name.trim(),
              size: String(updatedFields.size).trim(),
              backNumber: String(updatedFields.backNumber).trim(),
              sleeveType: updatedFields.sleeveType,
              updatedAt: new Date().toISOString(),
            }
          : order
      )
    );
  };

  const deleteOrder = (id) => {
    setOrders((prev) => prev.filter((order) => order.id !== id));
  };

  const login = (email, password) => {
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      password === ADMIN_PASSWORD
    ) {
      setIsAuthenticated(true);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password. Please try again.' };
  };

  const logout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <JerseyContext.Provider
      value={{
        orders,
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
