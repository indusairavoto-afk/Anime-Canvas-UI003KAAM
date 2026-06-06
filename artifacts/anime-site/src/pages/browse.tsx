import { motion } from "framer-motion";
import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useListAnime } from "@workspace/api-client-react";
import { AnimeCard, AnimeCardSkeleton } from "@/components/anime-card";

const GENRES = ["Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", "Mystery", "Romance", "Sci-Fi", "Thriller", "Slice of Life", "Sports", "Supernatural"];
const STATUSES = ["ongoing", "completed", "upcoming"];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function Browse() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const params: Record<string, string> = {};
  if (search) params.search = search;
  if (genre) params.genre = genre;
  if (status) params.status = status;

  const { data: anime, isLoading } = useListAnime(Object.keys(params).length ? params : undefined);

  const activeFilters = [genre, status].filter(Boolean);

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="border-b border-white/5 pt-8 sm:pt-12 pb-6 sm:pb-8 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl sm:text-5xl text-white mb-5 sm:mb-8"
          >
            Browse
          </motion.h1>
          <div className="flex gap-2 sm:gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search anime..."
                className="w-full bg-white/[0.04] border border-white/10 text-white pl-10 pr-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
                data-testid="input-search"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 border px-4 py-3 text-sm font-mono uppercase tracking-widest transition-colors flex-shrink-0 ${showFilters ? "border-white bg-white text-black" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"}`}
              data-testid="button-filters"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilters.length > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 ${showFilters ? "bg-black text-white" : "bg-white text-black"}`}>{activeFilters.length}</span>
              )}
            </button>
          </div>

          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 space-y-4 overflow-hidden"
            >
              <div>
                <p className="text-[9px] font-mono text-white/30 uppercase tracking-[0.3em] mb-2">Genre</p>
                <div className="flex flex-wrap gap-1.5">
                  {GENRES.map((g) => (
                    <button
                      key={g}
                      onClick={() => setGenre(genre === g ? "" : g)}
                      className={`text-[10px] font-mono uppercase tracking-widest border px-2.5 sm:px-3 py-1.5 transition-all ${genre === g ? "border-white bg-white text-black" : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[9px] font-mono text-white/30 uppercase tracking-[0.3em] mb-2">Status</p>
                <div className="flex flex-wrap gap-1.5">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(status === s ? "" : s)}
                      className={`text-[10px] font-mono uppercase tracking-widest border px-2.5 sm:px-3 py-1.5 transition-all ${status === s ? "border-white bg-white text-black" : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              {activeFilters.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {genre && (
                    <button onClick={() => setGenre("")} className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest bg-white/10 text-white px-3 py-1.5 hover:bg-white/20 transition-colors">
                      {genre} <X className="w-3 h-3" />
                    </button>
                  )}
                  {status && (
                    <button onClick={() => setStatus("")} className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest bg-white/10 text-white px-3 py-1.5 hover:bg-white/20 transition-colors">
                      {status} <X className="w-3 h-3" />
                    </button>
                  )}
                  <button onClick={() => { setGenre(""); setStatus(""); }} className="text-[10px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors px-2">
                    Clear all
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-6 sm:py-10">
        <div className="flex items-center gap-3 mb-6">
          <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
            {isLoading ? "Loading..." : `${anime?.length ?? 0} series found`}
          </p>
        </div>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-4"
        >
          {isLoading
            ? Array.from({ length: 12 }).map((_, i) => <AnimeCardSkeleton key={i} />)
            : anime?.map((a) => (
                <motion.div key={a.id} variants={fadeUp}>
                  <AnimeCard anime={a} />
                </motion.div>
              ))}
        </motion.div>
      </div>
    </div>
  );
}
