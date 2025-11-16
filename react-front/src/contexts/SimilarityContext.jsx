import { createContext, useState } from "react";

export const SimilarityContext = createContext();

export const SimilarityProvider = ({ children }) => {
  const [result, setResult] = useState(null);
  return (
    <SimilarityContext.Provider value={{ result, setResult }}>
      {children}
    </SimilarityContext.Provider>
  );
};