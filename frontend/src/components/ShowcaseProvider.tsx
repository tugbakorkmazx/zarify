"use client";
import { createContext, useContext, type ReactNode } from "react";
const ShowcaseContext = createContext(true);
export function ShowcaseProvider({ showcase, children }: { showcase: boolean; children: ReactNode }) {
  return <ShowcaseContext.Provider value={showcase}>{children}</ShowcaseContext.Provider>;
}
export const useShowcase = () => useContext(ShowcaseContext);
