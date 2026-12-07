"use client";

import { useEffect } from "react";

export default function SnapRoot() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("snap");
    return () => root.classList.remove("snap");
  }, []);
  return null;
}