"use client";

import { useEffect } from "react";

export function WeddingBodyTheme() {
  useEffect(() => {
    document.body.dataset.theme = "wedding";
    return () => {
      delete document.body.dataset.theme;
    };
  }, []);
  return null;
}
