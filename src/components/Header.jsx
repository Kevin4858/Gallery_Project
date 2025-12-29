import React from "react";

const Header = ({ index }) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800/50 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-400 rounded-lg rotate-12 flex items-center justify-center">
            <span className="text-black font-black -rotate-12">G</span>
          </div>
          <h1 className="text-xl font-black tracking-tighter">
            GALLERY<span className="text-amber-400">PRO</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
          <span className="text-[10px] font-bold text-slate-500 uppercase">Current Page</span>
          <span className="font-mono font-bold text-amber-400">{index}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;