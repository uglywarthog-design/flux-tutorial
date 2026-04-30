'use client';

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-700">
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="relative">
          <svg
            viewBox="0 0 200 200"
            className="w-64 h-64"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 100 20 L 160 50 L 160 110 Q 100 170 100 170 Q 100 170 40 110 L 40 50 Z"
              fill="#FFDD00"
              stroke="#E6B800"
              strokeWidth="4"
            />
            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="100"
              fontWeight="900"
              fill="#E60000"
              fontFamily="Arial, Helvetica, sans-serif"
            >
              S
            </text>
          </svg>
        </div>
        <div className="text-center">
          <h1 className="text-6xl font-black text-white tracking-wider mb-4">
            SUPERMAN
          </h1>
          <p className="text-xl text-gray-200 font-light tracking-wide">
            Man of Steel
          </p>
        </div>
        <button className="mt-8 px-12 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
          Enter
        </button>
      </div>
    </div>
  );
}