import { useState } from "react";

export const url = "http://localhost:3000/api";

export const usePostFunc = () => {
  const [loading, setLoading] = useState(false);

  const postToBackend = async (url: string, payload: object) => {
    try {
      setLoading(true);
      const response = await fetch(`${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      const data = await response.json();
      return data;
    } catch (error: any) {
      setLoading(false);
      console.log(`error: ${error.messages}`);
    } finally {
      setLoading(false);
    }
  };

  return { loading, postToBackend };
};
