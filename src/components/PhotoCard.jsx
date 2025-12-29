import React from "react";

const PhotoCard = ({ photo }) => (
  <a
    href={photo.url}
    target="_blank"
    rel="noreferrer"
    className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(251,191,36,0.2)]"
  >
    <div className="h-48 overflow-hidden bg-slate-800">
      <img
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
        src={photo.download_url}
        alt={photo.author}
        loading="lazy"
      />
    </div>
    <div className="p-4 bg-linear-to-t from-slate-900 to-transparent">
      <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
        Photographer
      </p>
      <h2 className="font-bold text-lg truncate group-hover:text-amber-400 transition-colors">
        {photo.author}
      </h2>
    </div>
  </a>
);

export default PhotoCard;
