"use client";

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

interface SettingsContextProps {
  textSizeMultiplier: number;
  setTextSizeMultiplier: (multiplier: number) => void;
  highlightLinks: boolean;
  setHighlightLinks: (highlight: boolean) => void;
}

const SettingsContext = createContext<SettingsContextProps | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [textSizeMultiplier, setTextSizeMultiplierState] = useState<number>(1);
  const [highlightLinks, setHighlightLinksState] = useState<boolean>(false);

  // Load settings from localStorage on initial mount
  useEffect(() => {
    const storedTextSize = localStorage.getItem('textSizeMultiplier');
    if (storedTextSize) {
      setTextSizeMultiplierState(parseFloat(storedTextSize));
    }
    const storedHighlightLinks = localStorage.getItem('highlightLinks');
    if (storedHighlightLinks) {
      setHighlightLinksState(storedHighlightLinks === 'true');
    }
  }, []);

  // Update localStorage when settings change
  const setTextSizeMultiplier = (multiplier: number) => {
    setTextSizeMultiplierState(multiplier);
    localStorage.setItem('textSizeMultiplier', multiplier.toString());
  };

  const setHighlightLinks = (highlight: boolean) => {
    setHighlightLinksState(highlight);
    localStorage.setItem('highlightLinks', highlight.toString());
  };

  return (
    <SettingsContext.Provider value={{ textSizeMultiplier, setTextSizeMultiplier, highlightLinks, setHighlightLinks }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
