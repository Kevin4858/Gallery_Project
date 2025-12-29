import React from "react";
import PhotoCard from "./PhotoCard";

const CardList = ({ loading, userData, index, onPageChange }) => {
  return (
    <main className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading || userData.length === 0
          ? Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-slate-900 rounded-2xl h-64 w-full border border-slate-800"
              />
            ))
          : userData.map((ele) => <PhotoCard key={ele.id} photo={ele} />)}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center py-16 gap-4">
        <button
          disabled={index <= 1 || loading}
          className="disabled:opacity-20 bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all active:scale-95 border border-slate-700"
          onClick={() => onPageChange(index - 1)}
        >
          Previous
        </button>

        <button
          disabled={loading}
          className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-8 py-2.5 rounded-xl font-bold transition-all active:scale-95 shadow-lg shadow-amber-500/20"
          onClick={() => onPageChange(index + 1)}
        >
          Next Page
        </button>
      </div>
    </main>
  );
};

export default CardList;
