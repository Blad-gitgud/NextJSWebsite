"use client";

import React from "react";

export default function Label({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`text-sm font-medium ${className}`.trim()}>
      {children}
    </label>
  );
}
