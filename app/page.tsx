'use client';

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black">
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="relative">
          <svg
            viewBox="0 0 200 200"
            className="w-64 h-64"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 100 20 L 160 50 L 160 110 Q 100 170 100 170 Q 100 170 40 110 L 40 50 Z"
              fill="#0052CC"
              stroke="#002080"
              strokeWidth="2"
            />
            <g transform="translate(100, 100)">
              <path
                d="M -25 -35 Q -25 -50 -10 -50 Q 5 -50 5 -40 Q 5 -30 -15 -25 Q -35 -20 -35 -5 Q -35 10 -20 15 Q -5 20 10 15 Q 20 12 25 5"
                fill="none"
                stroke="#FFCC00"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M -25 20 Q -25 5 -10 5 Q 5 5 5 15 Q 5 25 -15 30 Q -35 35 -35 50 Q -35 65 -20 70 Q -5 75 10 70 Q 20 67 25 60"
                fill="none"
                stroke="#FFCC00"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
        <div className="text-center">
          <h1 className="text-6xl font-black text-white tracking-wider mb-4">
            SUPERMAN
          </h1>
          <p className="text-xl text-gray-300 font-light tracking-wide">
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