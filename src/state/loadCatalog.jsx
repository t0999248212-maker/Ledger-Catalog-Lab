export async function loadCatalog() {
  const response = await fetch("https://api.tvmaze.com/shows");
   if (!response.ok) {
    throw new Error("Failed to load shows");
  }

  const shows = await response.json();

 return shows.slice(0, 100).map((show) => {
  return {
    id: show.id,
    title: show.name,
    year: show.premiered
  ? show.premiered.slice(0, 4)
  : "Unknown",
  genres: show.genres,
  rating: show.rating.average ?? 0,
  image: show.image?.medium || "",
  imageLarge: show.image?.original || "",
  summary: show.summary || "",
  runtime: show.runtime ? `${show.runtime} min` : "Unknown",
  status: show.status || "Unknown",
  language: show.language || "Unknown",
  };
});
}

