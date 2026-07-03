import type { Group, Match, Team } from "../types";

const countryData = [
  ["A", "Mexico", "South Africa", "South Korea", "Czechia"],
  ["B", "Canada", "Bosnia and Herzegovina", "Qatar", "Switzerland"],
  ["C", "Brazil", "Morocco", "Haiti", "Scotland"],
  ["D", "USA", "Paraguay", "Australia", "Türkiye"],
  ["E", "Germany", "Curaçao", "Ivory Coast", "Ecuador"],
  ["F", "Netherlands", "Japan", "Sweden", "Tunisia"],
  ["G", "Belgium", "Egypt", "Iran", "New Zealand"],
  ["H", "Spain", "Cabo Verde", "Saudi Arabia", "Uruguay"],
  ["I", "France", "Senegal", "Iraq", "Norway"],
  ["J", "Argentina", "Algeria", "Austria", "Jordan"],
  ["K", "Portugal", "DR Congo", "Uzbekistan", "Colombia"],
  ["L", "England", "Croatia", "Ghana", "Panama"]
];

export const countryCodeByName: Record<string, string> = {
  Mexico: "mx",
  "South Africa": "za",
  "South Korea": "kr",
  Czechia: "cz",
  Canada: "ca",
  "Bosnia and Herzegovina": "ba",
  Qatar: "qa",
  Switzerland: "ch",
  Brazil: "br",
  Morocco: "ma",
  Haiti: "ht",
  Scotland: "gb-sct",
  USA: "us",
  Paraguay: "py",
  Australia: "au",
  Türkiye: "tr",
  Germany: "de",
  Curaçao: "cw",
  "Ivory Coast": "ci",
  Ecuador: "ec",
  Netherlands: "nl",
  Japan: "jp",
  Sweden: "se",
  Tunisia: "tn",
  Belgium: "be",
  Egypt: "eg",
  Iran: "ir",
  "New Zealand": "nz",
  Spain: "es",
  "Cabo Verde": "cv",
  "Saudi Arabia": "sa",
  Uruguay: "uy",
  France: "fr",
  Senegal: "sn",
  Iraq: "iq",
  Norway: "no",
  Argentina: "ar",
  Algeria: "dz",
  Austria: "at",
  Jordan: "jo",
  Portugal: "pt",
  "DR Congo": "cd",
  Uzbekistan: "uz",
  Colombia: "co",
  England: "gb",
  Croatia: "hr",
  Ghana: "gh",
  Panama: "pa"
};

const fallbackEmojiByName: Record<string, string> = {
  Scotland: "🏴",
  England: "🇬🇧",
  "Ivory Coast": "🇨🇮",
  "DR Congo": "🇨🇩",
  Türkiye: "🇹🇷",
  Curaçao: "🇨🇼"
};

const starMap: Record<string, string[]> = {
  Argentina: ["Lionel Messi", "Julian Alvarez", "Emiliano Martinez"],
  Brazil: ["Vinicius Junior", "Rodrygo", "Alisson"],
  Portugal: ["Cristiano Ronaldo", "Bruno Fernandes", "Bernardo Silva"],
  France: ["Kylian Mbappe", "Antoine Griezmann", "Mike Maignan"],
  England: ["Jude Bellingham", "Harry Kane", "Bukayo Saka"],
  Spain: ["Lamine Yamal", "Pedri", "Rodri"],
  Germany: ["Florian Wirtz", "Jamal Musiala", "Kai Havertz"],
  Netherlands: ["Virgil van Dijk", "Cody Gakpo", "Xavi Simons"]
};

function flagEmoji(country: string, flagCode: string) {
  if (fallbackEmojiByName[country]) return fallbackEmojiByName[country];
  const code = flagCode.slice(0, 2).toUpperCase();
  return code
    .split("")
    .map((letter) => String.fromCodePoint(letter.charCodeAt(0) + 127397))
    .join("");
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function flagUrl(flagCode: string) {
  return `https://flagcdn.com/w40/${flagCode}.png`;
}

export const groups: Group[] = countryData.map(([group, ...names]) => ({
  id: group,
  teams: names.map((name) => {
    const flagCode = countryCodeByName[name];
    return {
      id: `${group}-${slugify(name)}`,
      name,
      group,
      flagCode,
      flagEmoji: flagEmoji(name, flagCode),
      flagUrl: flagUrl(flagCode),
      keyPlayers: starMap[name] ?? ["Captain", "Playmaker", "Goalkeeper"],
      description: `${name} enters Group ${group} with a route built around momentum, discipline, and knockout ambition.`
    };
  }) as Team[]
}));

export const teams = groups.flatMap((group) => group.teams);

export const groupMatches: Match[] = groups.flatMap((group) => {
  const [a, b, c, d] = group.teams;
  const pairings = [
    [a, b],
    [c, d],
    [a, c],
    [b, d],
    [a, d],
    [b, c]
  ];
  return pairings.map(([home, away], index) => ({
    id: `${group.id}-${index + 1}`,
    groupId: group.id,
    homeId: home.id,
    awayId: away.id
  }));
});
