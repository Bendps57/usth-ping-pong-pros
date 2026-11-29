export type CompetitionTeam = {
  name: string;
  badge: string; // ex: "Championnat GE5" ou "Coupe Mirabelle"
  pool?: string;
};

export type Competition = {
  id: string;
  label: string;
  teams: CompetitionTeam[];
};

// Compétitions de la saison en cours. Ajouter ici une nouvelle phase / saison.
export const competitions: Competition[] = [
  {
    id: "championnat-p1-2627",
    label: "Championnat par équipe 26/27 - Phase 1",
    teams: [
      { name: "HAYANGE USTH 1", badge: "Championnat GE5", pool: "Poule 5" },
      { name: "HAYANGE USTH 2", badge: "Championnat GE7", pool: "Poule 12" },
      { name: "HAYANGE USTH 3", badge: "Championnat GE7", pool: "Poule 13" },
    ],
  },
  {
    id: "coupe-mirabelle-2627",
    label: "Coupe Mirabelle 26/27",
    teams: [
      { name: "MIRABELLE HAYANGE USTH 1", badge: "Coupe Mirabelle" },
      { name: "MIRABELLE HAYANGE USTH 2", badge: "Coupe Mirabelle" },
      { name: "MIRABELLE HAYANGE USTH 3", badge: "Coupe Mirabelle" },
    ],
  },
];

export const allTeams = competitions.flatMap(c => c.teams);
