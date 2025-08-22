import React from "react";
import clsx from "clsx";

export function Card({ className, children, ...props }) {
  const cn = clsx("card-root", className);
  return (
    <div className={cn} {...props} style={{ background: "white", borderRadius: 12, border: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
      {children}
    </div>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={clsx(className)} {...props} style={{ padding: 16 }}>
      {children}
    </div>
  );
}
