function Filter({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) {
  return (
    <section className="filters" aria-label="Filter movies">
      <label>
        <span>Search by title</span>
        <input
          type="text"
          placeholder="e.g. Inception"
          value={titleFilter}
          onChange={(event) => setTitleFilter(event.target.value)}
        />
      </label>
      <label>
        <span>Minimum rating</span>
        <select
          value={ratingFilter}
          onChange={(event) => setRatingFilter(Number(event.target.value))}
        >
          <option value={0}>All ratings</option>
          <option value={5}>5 / 10 or higher</option>
          <option value={7}>7 / 10 or higher</option>
          <option value={8}>8 / 10 or higher</option>
          <option value={9}>9 / 10 or higher</option>
        </select>
      </label>
    </section>
  );
}

export default Filter;
