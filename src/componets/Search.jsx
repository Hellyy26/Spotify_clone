// src/pages/Search.jsx
import React, { useState, useContext } from "react";
import { songsData } from "../assets/assets";
import { Playercontext } from "../context/Playercontext";

const Search = () => {
  const { playwithid } = useContext(Playercontext);
  const [query, setQuery] = useState("");

  const filteredSongs = songsData.filter((song) =>
    song.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4">Search</h1>
      <input
        type="text"
        placeholder="Search for a song..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 rounded-lg text-black"
      />

      <div className="mt-4 space-y-2">
        {query && filteredSongs.length > 0 ? (
          filteredSongs.map((song, index) => (
            <div
              key={index}
              onClick={() => playwithid(index)}
              className="flex items-center gap-3 p-2 bg-[#1f1f1f] rounded-lg cursor-pointer hover:bg-[#333]"
            >
              <img src={song.image} alt="" className="w-12 h-12 rounded" />
              <div>
                <p className="font-semibold">{song.name}</p>
                <p className="text-sm text-gray-400">{song.artist}</p>
              </div>
            </div>
          ))
        ) : query ? (
          <p className="text-gray-400">No songs found.</p>
        ) : null}
      </div>
    </div>
  );
};

export default Search;

