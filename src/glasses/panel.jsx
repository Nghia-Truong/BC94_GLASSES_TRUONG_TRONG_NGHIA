import React from "react";

export default function Panel({ data, selected, onSelect }) {
  return (
    <div className="bg-white rounded-xl shadow-xl p-4 w-[680px]">
      <div className="grid grid-cols-6 gap-2">
        {data.map((glasses) => (
          <button
            key={glasses.id}
            onClick={() => onSelect(glasses)}
            className={`border-2 rounded p-1 transition-all ${
              selected.id === glasses.id
                ? "border-orange-400"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <img
              src={glasses.url}
              alt={glasses.name}
              className="w-full h-10 object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
