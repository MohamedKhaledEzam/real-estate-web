import { createContext, useContext, useEffect, useState } from "react";
import mockProperties from "../data/mockProperties";

const AppContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [properties, setProperties] = useState(() =>
    readStorage("estatehub_properties", mockProperties)
  );
  const [user, setUser] = useState(() => readStorage("estatehub_user", null));
  const [favorites, setFavorites] = useState(() =>
    readStorage("estatehub_favorites", [])
  );
  const [inquiries, setInquiries] = useState(() =>
    readStorage("estatehub_inquiries", [])
  );

  useEffect(() => {
    localStorage.setItem("estatehub_properties", JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("estatehub_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("estatehub_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("estatehub_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("estatehub_inquiries", JSON.stringify(inquiries));
  }, [inquiries]);

  const login = (email, password) => {
    if (email === "admin@estatehub.com" && password === "admin123") {
      setUser({ name: "Admin", email, role: "admin" });
      return { ok: true };
    }
    if (!email || password.length < 6) {
      return { ok: false, message: "Enter a valid email and a password with at least 6 characters." };
    }
    setUser({ name: email.split("@")[0], email, role: "user" });
    return { ok: true };
  };

  const register = (name, email, password) => {
    if (!name.trim() || !email.trim() || password.length < 6) {
      return { ok: false, message: "Fill in every field and use a password with at least 6 characters." };
    }
    setUser({ name: name.trim(), email: email.trim(), role: "user" });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const toggleFavorite = (propertyId) => {
    if (!user) {
      return { ok: false, message: "Please log in to save properties." };
    }
    setFavorites((current) =>
      current.includes(propertyId)
        ? current.filter((id) => id !== propertyId)
        : [...current, propertyId]
    );
    return { ok: true };
  };

  const addProperty = (property) => {
    const newProperty = {
      ...property,
      id: Date.now(),
      featured: false,
    };
    setProperties((current) => [newProperty, ...current]);
  };

  const updateProperty = (id, updates) => {
    setProperties((current) =>
      current.map((property) =>
        property.id === id ? { ...property, ...updates, id } : property
      )
    );
  };

  const deleteProperty = (id) => {
    setProperties((current) => current.filter((property) => property.id !== id));
    setFavorites((current) => current.filter((favoriteId) => favoriteId !== id));
  };

  const addInquiry = (inquiry) => {
    setInquiries((current) => [
      {
        ...inquiry,
        id: Date.now(),
        created_at: new Date().toISOString(),
        status: "new",
      },
      ...current,
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        properties,
        user,
        favorites,
        inquiries,
        login,
        register,
        logout,
        toggleFavorite,
        addProperty,
        updateProperty,
        deleteProperty,
        addInquiry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
}
