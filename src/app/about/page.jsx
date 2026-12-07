"use client";

import clsx from "clsx";
import { Icon } from "@iconify/react";

// ---------------------------------------------------------------------------
// Timeline data
//
// Add a new entry at the top after each competition season.
//   year       - ICPC season (the contest itself may fall in the next calendar year)
//   date       - when the regional was held (optional, display only)
//   event      - competition name
//   kind       - "competition" | "milestone" (milestones have no results)
//   teams      - [{ name, division, rank, total, solved, members }]
//                  division: "D1" | "D2" | null (null = single-division year, 2019-2021)
//                  rank / total: finish among Mid-Atlantic USA teams in that division
//                                (Kattis standings, filtered to the Mid-Atlantic region)
//                  members:  optional list of names
//   highlight  - one-line takeaway for the year (optional)
//   photo      - optional { src, alt } ; src is a path in /public (omit for no photo)
//
// Sources (Kattis):
//   2019-2021  https://mausa{19,20,21}.kattis.com/contests/mausa{YY}/standings
//   2022       https://nasouth22d2.kattis.com/contests/nasouth22d2/standings
//   2023-2026  https://nasouth{YY}.kattis.com/contests/nasouth{YY}d{1,2}/standings
// ---------------------------------------------------------------------------
const timeline = [
  {
    year: 2026,
    date: "Nov 2026",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: null,
    teams: [
      { name: "Mark Merry's Little Lambs", division: "D1", rank: 17, total: 64, solved: 5, members: ["Colter Radke", "Nate O'Neill", "Isaiah Mellace"] },
      { name: "saved++", division: "D1", rank: 32, total: 64, solved: 4, members: ["Will Cook", "Will Eves", "Ethan Works"] },
      { name: "Compiling Python...", division: "D2", rank: 4, total: 53, solved: 9, members: ["Caleb Hellmund", "Noah Beaudoin", "Ryan Miller"] },
      { name: "Team Greatness", division: "D2", rank: 24, total: 53, solved: 6, members: ["Christian de los Ríos", "Ty Jenkins", "Evan King"] },
    ],
    photo: { src: "/images/2026Regional.jpeg", alt: "Liberty teams at the 2026 Mid-Atlantic Regional" },
  },
  {
    year: 2025,
    date: "Nov 2025",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: null,
    teams: [
      { name: "Byte-SizedChomps", division: "D1", rank: 27, total: 64, solved: 3, members: ["Jonathan Bowers", "Loc Nguyen", "Reilly Krause"] },
      { name: "Mr. Tensor and the Neural Nets", division: "D1", rank: 30, total: 64, solved: 3, members: ["Colter Radke", "Josiah Lane", "Samuel McDowell"] },
      { name: "saved++", division: "D1", rank: 44, total: 64, solved: 3, members: ["Cameron Kauffman", "Will Eves", "William Starling"] },
      { name: "Brute Force", division: "D1", rank: 46, total: 64, solved: 3, members: ["Caleb Hellmund", "Ethan Works", "Will Cook"] },
    ],
    photo: { src: "/images/2025Regional.jpeg", alt: "Liberty teams at the 2025 Mid-Atlantic Regional" },
  },
  {
    year: 2024,
    date: "Nov 2024",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: "Liberty hosted a regional site",
    // Kattis's Mid-Atlantic filter is incomplete this year (D2 shows only 17 of 61 teams),
    // so these ranks are recomputed from the full standings over teams at Mid-Atlantic sites.
    teams: [
      { name: "Mark Merry's Little Lambs", division: "D1", rank: 26, total: 68, solved: 5, members: ["Alexa Wenger", "Colter Radke", "Josiah Lane"] },
      { name: "every problem is a graph problem", division: "D1", rank: 28, total: 68, solved: 5, members: ["Cameron Kauffman", "Samuel McDowell", "Kyle Wells"] },
      { name: "Big Bytes", division: "D1", rank: 36, total: 68, solved: 4, members: ["Jonathan Bowers", "Loc Nguyen", "Reilly Krause"] },
      { name: "JMU Team 1", division: "D2", rank: 5, total: 61, solved: 7, members: ["Sangcheon Kim", "William Starling", "Zachary Hoffman"] },
      { name: "The Sorcerers' Staffs", division: "D2", rank: 6, total: 61, solved: 7, members: ["Ethan Works", "Violet Cramer", "Will Cook"] },
      { name: "☭ Coding Comrades ☭", division: "D2", rank: 10, total: 61, solved: 6, members: ["Caleb Hellmund", "Jonathan Sulgrove", "Kaelyn Haynie"] },
      { name: "IQ = NULL", division: "D2", rank: 27, total: 61, solved: 5, members: ["Benjamin Peterson", "Joel Boeve", "Noah Harris"] },
    ],
    photo: { src: "/images/2024Regional.jpeg", alt: "Liberty team at the 2024 Mid-Atlantic Regional" },
  },
  {
    year: 2023,
    date: "Feb 2024",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: "First Liberty teams in Division 1",
    teams: [
      // Third member is hidden on Kattis; Kyle Wells per club memory, not confirmed by a source
      { name: "DROP TABLE Team;", division: "D1", rank: 27, total: 69, solved: 4, members: ["Cameron Kauffman", "Samuel McDowell", "Kyle Wells"] },
      { name: "We Need Arrays", division: "D1", rank: 34, total: 69, solved: 4, members: ["Josiah Lane", "Liam Spillane", "Zachary Hoffman"] },
      { name: "Binary Tree Huggers", division: "D1", rank: 59, total: 69, solved: 2, members: ["Alexa Wenger", "William Starling", "Zaden Connell"] },
      { name: "brogrammers", division: "D2", rank: 12, total: 54, solved: 7, members: ["Benjamin Peterson", "Jonathan Bowers", "Loc Nguyen"] },
      { name: "Debug Thugs", division: "D2", rank: 23, total: 54, solved: 6, members: ["Davis King", "Miqueas Nava", "Nathan Taylor"] },
    ],
    photo: { src: "/images/2023Regional.jpg", alt: "Liberty teams at the 2023 Mid-Atlantic Regional" },
  },
  {
    year: 2022,
    date: "Feb 2023",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: null,
    teams: [
      { name: "Addend", division: "D2", rank: 2, total: 46, solved: 5, members: ["Zach Hoffman", "Jacob Hoffman"] },
      { name: "Stacked Inc.", division: "D2", rank: 10, total: 46, solved: 4, members: ["Cameron Kauffman", "Kyle Wells", "Collin McDevitt"] },
      { name: "Multiplicand", division: "D2", rank: 13, total: 46, solved: 4, members: ["Kaelyn Haynie", "William Starling", "Samuel McDowell"] },
      { name: "Dividend", division: "D2", rank: 19, total: 46, solved: 4, members: ["Christopher Westling", "Liam Spillane", "John Courtright"] },
      { name: "Team Team", division: "D2", rank: 35, total: 46, solved: 3, members: ["Brandon Pyle", "Loc Nguyen", "Christopher Shiu"] },
    ],
    photo: { src: "/images/team_2022.jpg", alt: "Liberty teams at the 2022 Mid-Atlantic Regional" },
  },
  {
    year: 2021,
    date: "Feb 2022",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: null,
    teams: [
      { name: "Big Uh-Oh", division: null, rank: 36, total: 120, solved: 5, members: ["Jacob Hoffman", "Mark Dulaney", "Paul Sawyer"] },
      { name: "Shipley's Sophomores", division: null, rank: 70, total: 120, solved: 4, members: ["Andrew Rioux", "Joshua Shipley", "Michael Dokken"] },
      { name: "Awkward Party", division: null, rank: 79, total: 120, solved: 3, members: ["David Michael", "Harrison Granger", "Wyatt Benner"] },
      { name: "Women in STEM", division: null, rank: 88, total: 120, solved: 3, members: ["Karl Erb", "Kayleigh Diamond", "Michelle Kantamage"] },
    ],
    photo: { src: "/images/team_2021.jpg", alt: "Liberty teams at the 2021 Mid-Atlantic Regional" },
  },
  {
    year: 2020,
    date: "Mar 2021 (virtual)",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: null,
    teams: [
      { name: "Brought to You By Stack Overflow", division: null, rank: 43, total: 90, solved: 4, members: ["Brianna Croye", "Jacob Hoffman", "Mark Dulaney"] },
      { name: "Give Me Liberty", division: null, rank: 69, total: 90, solved: 3, members: ["David Michael", "Harrison Granger", "Wyatt Benner"] },
    ],
  },
  {
    year: 2019,
    date: "Nov 2019",
    kind: "competition",
    event: "ICPC Mid-Atlantic Regional",
    highlight: "First regional appearance",
    teams: [
      { name: "Decaf", division: null, rank: 102, total: 160, solved: 2 },
      { name: "Or Give Me Python", division: null, rank: 144, total: 160, solved: 1 },
      { name: "Give Me Liberty!", division: null, rank: 148, total: 160, solved: 1 },
    ],
  },
  {
    year: 2019,
    kind: "milestone",
    event: "Club founded",
    highlight: "Started by Professor Mark Merry and his students",
  },
];

// ---------------------------------------------------------------------------

function Photo({ src, alt }) {
  if (src) {
    return <img src={src} alt={alt} className="w-full aspect-[4/3] object-cover rounded-lg" />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full aspect-[4/3] rounded-lg border border-dashed border-background-600 bg-background-800 flex flex-col items-center justify-center gap-1 text-foreground/30"
    >
      <Icon icon="mdi:image-outline" width="32" height="32" />
      <span className="text-xs px-2 text-center">{alt}</span>
    </div>
  );
}

function DivisionBadge({ division }) {
  if (!division) return null;
  return (
    <span
      className={clsx(
        "inline-block rounded px-1.5 py-0.5 text-xs font-semibold",
        division === "D1" ? "bg-green-900 text-green-300" : "bg-dark-blue-900 text-dark-blue-300"
      )}
    >
      {division}
    </span>
  );
}

// Styled to match the Leaderboard table on the Competition page (src/component/Leaderboard.js)
function ResultsTable({ teams }) {
  return (
    <div className="flex w-full overflow-x-scroll lg:overflow-x-hidden text-sm lg:text-base">
      <table className="table w-full overflow-hidden rounded-lg">
        <thead className="text-foreground/80 bg-background-700">
          <tr>
            <th className="text-lg">Team</th>
            <th className="text-lg text-center">Region Rank</th>
            <th className="text-lg text-center">Solved</th>
          </tr>
        </thead>
        <tbody>
          {[...teams]
            .sort((a, b) => (a.division ?? "").localeCompare(b.division ?? "") || a.rank - b.rank)
            .map((t) => (
              <tr key={t.name}>
                <td>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl">{t.name}</h3>
                    <DivisionBadge division={t.division} />
                  </div>
                  {t.members?.length > 0 && (
                    <p className="text-sm text-foreground/60">{t.members.join(", ")}</p>
                  )}
                </td>
                <td className="text-center whitespace-nowrap">
                  <h3 className="inline">{t.rank}</h3>
                  <span className="text-foreground/50 text-sm"> / {t.total}</span>
                </td>
                <td className="text-center">
                  <h3>{t.solved}</h3>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

function TimelineEntry({ entry }) {
  const isMilestone = entry.kind === "milestone";

  return (
    <li className="relative pl-10 md:pl-0 md:grid md:grid-cols-[8rem_1fr] md:gap-10">
      {/* Year column (desktop) */}
      <div className="hidden md:flex justify-end pt-1">
        <span className="text-3xl font-bold text-white">{entry.year}</span>
      </div>

      {/* Dot on the line */}
      <span
        className={clsx(
          "absolute left-[0.4rem] md:left-[calc(8rem+1.25rem)] top-2 -translate-x-1/2 w-4 h-4 rounded-full ring-4 ring-background-900",
          isMilestone ? "bg-blue-500" : "bg-green-500"
        )}
      />

      <div className="pb-14">
        <span className="md:hidden text-2xl font-bold text-white">{entry.year}</span>
        <h2 className="leading-tight">{entry.event}</h2>
        {entry.date && <p className="text-sm text-foreground/50">{entry.date}</p>}
        {entry.highlight && (
          <p className={clsx("mt-1 text-lg", isMilestone ? "text-blue-300" : "text-green-300")}>{entry.highlight}</p>
        )}

        {(entry.teams?.length > 0 || entry.photo) && (
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem] items-start">
            {entry.teams?.length > 0 && <ResultsTable teams={entry.teams} />}
            {entry.photo && <Photo {...entry.photo} />}
          </div>
        )}
      </div>
    </li>
  );
}

export default function About() {
  return (
    <div className="flex flex-col w-full font-sans pb-12">
      <h1 className="leading-tight md:leading-none">About Us 📖</h1>
      <div className="pb-12">
        <p className="text-xl whitespace-pre-line">
          {`
            Our club was founded in 2019 by Professor Mark Merry and his students with a shared passion for competitive programming. We believe that solving challenging problems not only hones tech skills but also fosters critical thinking, collaboration, and resilience.

            Since then, we've grown into a vibrant community of students who are passionate about computer science and competitive programming. We compete in the International Collegiate Programming Competition (ICPC) every year along with hosting our own competitions.

            Beyond competitons, we're more about the journey. Through weekly practice sessions and informative club meetings, we empower students of all skill levels to push their boundaries and discover the joy of creative problem-solving.

            If you're looking for a supportive environment to learn, grow, and compete alongside like-minded peers, join us!
          `}
        </p>
      </div>

      <div className="pb-4">
        <h1 className="pb-1">Our Journey 🧭</h1>
        <p className="md:text-lg text-foreground/80">How Liberty has grown at the ICPC, year by year</p>
      </div>


      <ol className="relative mt-6 list-none">
        {/* Vertical line */}
        <span className="absolute left-[0.4rem] md:left-[calc(8rem+1.25rem)] top-2 bottom-0 w-px bg-background-600" />
        {timeline.map((entry) => (
          <TimelineEntry key={`${entry.year}-${entry.event}`} entry={entry} />
        ))}
      </ol>
    </div>
  );
}
