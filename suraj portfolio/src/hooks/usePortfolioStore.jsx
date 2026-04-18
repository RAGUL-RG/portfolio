import { createContext, useContext, useEffect, useState } from "react";
import defaultPortfolio from "../data/defaultPortfolio.json";
import { mergePortfolioData, slugify, storageKey, themeStorageKey } from "../utils/portfolio";

const PortfolioContext = createContext(null);

const cloneData = () => JSON.parse(JSON.stringify(defaultPortfolio));

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(() => {
    const baseData = cloneData();
    const stored = window.localStorage.getItem(storageKey);

    if (!stored) {
      return baseData;
    }

    try {
      return mergePortfolioData(baseData, JSON.parse(stored));
    } catch {
      return baseData;
    }
  });

  const [theme, setTheme] = useState(() => window.localStorage.getItem(themeStorageKey) || "dark");

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  const addItem = (section, item) => {
    setPortfolio((current) => ({
      ...current,
      [section]: [
        {
          id: item.id || `${slugify(item.title || item.name || section)}-${Date.now()}`,
          ...item
        },
        ...current[section]
      ]
    }));
  };

  const updateItem = (section, id, updates) => {
    setPortfolio((current) => ({
      ...current,
      [section]: current[section].map((item) => (item.id === id ? { ...item, ...updates } : item))
    }));
  };

  const deleteItem = (section, id) => {
    setPortfolio((current) => ({
      ...current,
      [section]: current[section].filter((item) => item.id !== id)
    }));
  };

  const resetPortfolio = () => {
    setPortfolio(cloneData());
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        setPortfolio,
        addItem,
        updateItem,
        deleteItem,
        resetPortfolio,
        theme,
        toggleTheme
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolioStore() {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error("usePortfolioStore must be used within PortfolioProvider");
  }

  return context;
}
