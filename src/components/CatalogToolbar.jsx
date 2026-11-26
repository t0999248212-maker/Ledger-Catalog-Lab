
export function CatalogToolbar({
  sortKey,
  onChoose,
  search,
  onSearch,
  genre,
  onGenreChange,
  genres,
}) {
  return (
    <div className="toolbar">
      <p className="quiet">Sort the loaded shows</p>

      <input
        type="text"
        placeholder="Search shows..."
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <select
        value={genre}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="all">All Genres</option>

        {genres.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <div className="sorts">
        <button
          type="button"
          className={sortKey === "title" ? "chip is-on" : "chip"}
          onClick={() => onChoose("title")}
        >
          Name
        </button>

        <button
          type="button"
          className={sortKey === "rating" ? "chip is-on" : "chip"}
          onClick={() => onChoose("rating")}
        >
          Rating
        </button>
      </div>
    </div>
  );
}
