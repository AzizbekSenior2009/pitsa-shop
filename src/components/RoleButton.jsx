import React from 'react';

export default function RoleButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#FF3B30] px-4 py-2 text-sm font-semibold text-white shadow-md hover:opacity-95"
    >
      Rol bo'limi
    </button>
  );
}
