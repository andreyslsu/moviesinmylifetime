export default function Footer() {
  return (
    <footer className="border-t border-border px-5 py-12 text-center">
      <p className="font-display text-xl font-light italic">
        A journal of films I enjoyed.
      </p>
      <p className="label mx-auto mt-6 max-w-md !tracking-[0.2em] !normal-case">
        Movie data and images provided by TMDB. This product uses the TMDB API
        but is not endorsed or certified by TMDB.
      </p>
    </footer>
  );
}