'use client';

const friends = [
  "/avatar1.jpg",
  "/avatar2.jpg",
  "/avatar3.jpg",
  "/avatar4.jpg",
  "/avatar5.jpg",
];

export default function Circles() {
  return (
    <div className="fixed right-6 top-1/3 flex flex-col items-center space-y-4 z-50 hidden md:flex">
      {/* Botón rojo encima del primer círculo */}
      <button className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center text-xl border-2 border-white mb-2">
        +
      </button>

      {friends.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`user-${i}`}
          className="w-10 h-10 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform duration-200 cursor-pointer"
        />
      ))}
    </div>
  );
}
