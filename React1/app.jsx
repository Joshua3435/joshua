import React from "react";

// Single-page React component with one paragraph in the body.
// Uses Tailwind utility classes for simple styling.

export default function SingleParagraphPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-500 shadow-[0_0_60px_20px_rgba(0,0,0,0.7)]">
      <main className="max-w-2xl p-8 bg-white/80 backdrop-blur rounded-2xl shadow-2xl">
        <p className="text-lg leading-relaxed text-gray-700">
          Welcome — this is a single React page containing exactly one paragraph. Use
          this component as your app's main page or drop it into a route. Replace
          this text with whatever short message or content you like.
        </p>
      </main>
    </div>
  );
}
