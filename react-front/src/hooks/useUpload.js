import { useState } from "react";

export const useUpload = () => {
  const [personImage, setPersonImage] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPersonImage(file);
  };

  return { personImage, setPersonImage, handleUpload };
};