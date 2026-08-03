import React, { useState } from "react";

function SearchBar({ onSearch, kategoris, onFilterKategori }) {
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Cari produk kerajinan (nama / bahan)..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <select onChange={(e) => onFilterKategori(e.target.value)} defaultValue="">
        <option value="">Semua Kategori</option>
        {kategoris.map((k) => (
          <option key={k.id} value={k.id}>
            {k.nama_kategori}
          </option>
        ))}
      </select>
      <button type="submit">Cari</button>
    </form>
  );
}

export default SearchBar;
