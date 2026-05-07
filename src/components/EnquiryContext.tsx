"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface EnquiryContextType {
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const EnquiryContext = createContext<EnquiryContextType>({
  isOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openDrawer = useCallback(() => {
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
  }, []);

  return (
    <EnquiryContext.Provider value={{ isOpen, openDrawer, closeDrawer }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}
