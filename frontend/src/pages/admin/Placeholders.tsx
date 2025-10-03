import React from "react";

export function Placeholder({ title }: { title: string }) {
  return <div className="p-4 text-gray-600">{title} - coming soon</div>;
}
