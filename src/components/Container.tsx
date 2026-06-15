"use client";

import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "default";
  as?: "div" | "nav" | "section";
}

const maxWidths = {
  default: "80rem",
  md: "56rem",
  sm: "48rem",
};

export default function Container({
  children,
  className = "",
  size = "default",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={className}
      style={{
        width: "100%",
        maxWidth: maxWidths[size],
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: "clamp(1rem, 3vw, 2rem)",
        paddingRight: "clamp(1rem, 3vw, 2rem)",
      }}
    >
      {children}
    </Component>
  );
}
