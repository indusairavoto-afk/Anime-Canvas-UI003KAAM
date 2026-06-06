import { motion } from "framer-motion";
import { useState } from "react";
import { Clock, Play } from "lucide-react";
import { Link } from "wouter";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const SCHEDULE_DATA: Record<string, { title: string; episode: number; time: string; genre: string[]; cover: string; animeId?: number }[]> = {
  MON: [
    { title: "Attack on Titan", episode: 87, time: "9:00 AM", genre: ["Action", "Drama"], cover: "https://cdn.myanimelist.net/images/anime/10/47347.jpg", animeId: 1 },
    { title: "Mob Psycho 100", episode: 12, time: "2:30 PM", genre: ["Action", "Comedy"], cover: "https://cdn.myanimelist.net/images/anime/8/80356.jpg" },
  ],
  TUE: [
    { title: "Jujutsu Kaisen", episode: 24, time: "11:00 AM", genre: ["Action", "Horror"], cover: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg" },
  ],
  WED: [
    { title: "Demon Slayer", episode: 11, time: "8:00 AM", genre: ["Action", "Fantasy"], cover: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg" },
    { title: "Hunter x Hunter", episode: 78, time: "3:00 PM", genre: ["Action", "Adventure"], cover: "https://cdn.myanimelist.net/images/anime/11/33657.jpg" },
  ],
  THU: [
    { title: "Death Note", episode: 37, time: "7:25 AM", genre: ["Mystery", "Thriller"], cover: "https://cdn.myanimelist.net/images/anime/9/9453.jpg" },
    { title: "Steins;Gate", episode: 24, time: "1:00 PM", genre: ["Sci-Fi", "Thriller"], cover: "https://cdn.myanimelist.net/images/anime/5/73199.jpg" },
  ],
  FRI: [
    { title: "Vinland Saga", episode: 24, time: "7:25 AM", genre: ["Action", "Drama"], cover: "https://cdn.myanimelist.net/images/anime/1517/100633.jpg" },
    { title: "One Punch Man", episode: 12, time: "4:00 PM", genre: ["Action", "Comedy"], cover: "https://cdn.myanimelist.net/images/anime/12/76049.jpg" },
  ],
  SAT: [
    { title: "Fullmetal Alchemist: Brotherhood", episode: 64, time: "10:00 AM", genre: ["Action", "Drama"], cover: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg" },
    { title: "Spy x Family", episode: 25, time: "2:00 PM", genre: ["Comedy", "Action"], cover: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg" },
  ],
  SUN: [
    { title: "Cowboy Bebop", episode: 26, time: "12:00 PM", genre: ["Action", "Sci-Fi"], cover: "https://cdn.myanimelist.net/images/anime/4/19644.jpg" },
  ],
};

const TODAY_INDEX = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

export default function Schedule() {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - TODAY_INDEX);

  const [selectedDay, setSelectedDay] = useState(DAYS[TODAY_INDEX]);

  const episodes = SCHEDULE_DATA[selectedDay] ?? [];

  return (
    <div className="bg-black text-white min-h-screen">
      <div className="text-center pt-10 sm:pt-16 pb-8 sm:pb-12 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl sm:text-5xl text-white mb-2 sm:mb-3"
        >
          Weekly Schedule
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-white/30 font-mono text-xs uppercase tracking-widest"
        >
          {today.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </motion.p>
      </div>

      <div className="border-y border-white/5 overflow-x-auto">
        <div className="flex min-w-max mx-auto px-4 sm:px-0 sm:min-w-0 sm:max-w-3xl sm:justify-center">
          {DAYS.map((day, i) => {
            const date = new Date(weekStart);
            date.setDate(weekStart.getDate() + i);
            const isToday = i === TODAY_INDEX;
            const isSelected = day === selectedDay;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`relative flex flex-col items-center py-3 sm:py-4 px-5 sm:px-8 transition-colors flex-shrink-0 ${isSelected ? "text-white" : "text-white/30 hover:text-white/60"}`}
              >
                <span className="text-[10px] font-mono uppercase tracking-widest mb-1">{day}</span>
                <span className={`text-lg sm:text-xl font-serif ${isToday ? "text-white" : ""}`}>{date.getDate()}</span>
                {isToday && <span className="text-[8px] font-mono text-white/40 uppercase mt-0.5">Today</span>}
                {isSelected && <div className="absolute bottom-0 left-0 right-0 h-px bg-white" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {episodes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/20 font-mono text-sm">No episodes scheduled</p>
          </div>
        ) : (
          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {episodes.map((ep, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="group flex items-center gap-3 sm:gap-5 border border-white/5 hover:border-white/20 bg-zinc-950/40 hover:bg-white/[0.02] transition-all p-3 sm:p-5"
              >
                <div className="text-right flex-shrink-0 w-16 sm:w-20">
                  <div className="flex items-center gap-1 text-white/40 text-xs sm:text-sm font-mono justify-end">
                    <Clock className="w-3 h-3 flex-shrink-0" />
                    <span className="text-[10px] sm:text-xs">{ep.time}</span>
                  </div>
                </div>
                <div className="w-px h-10 bg-white/10 flex-shrink-0 hidden sm:block" />
                <div className="relative flex-shrink-0 overflow-hidden w-14 sm:w-16">
                  <img src={ep.cover} alt={ep.title} className="w-full aspect-[2/3] object-cover transition-all duration-500 group-hover:scale-105" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-serif text-base sm:text-lg leading-snug mb-1 truncate">{ep.title}</h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">EP {ep.episode}</span>
                    <div className="flex gap-1 flex-wrap">
                      {ep.genre.map((g) => (
                        <span key={g} className="text-[8px] font-mono uppercase tracking-widest border border-white/10 px-1.5 py-0.5 text-white/30">{g}</span>
                      ))}
                    </div>
                  </div>
                </div>
                {ep.animeId ? (
                  <Link href={`/anime/${ep.animeId}`}>
                    <button className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 border border-white/10 flex items-center justify-center text-white/30 hover:border-white/40 hover:text-white transition-all group-hover:border-white/30">
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                    </button>
                  </Link>
                ) : (
                  <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 border border-white/5 flex items-center justify-center text-white/10">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
