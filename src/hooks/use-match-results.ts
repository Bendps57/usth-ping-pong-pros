import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface DatabaseMatchResult {
  id: string;
  team_name: string;
  championship: string;
  tour: number;
  match_date: string;
  opponent_team: string;
  our_score: number | null;
  opponent_score: number | null;
  is_home: boolean;
}

export interface FormattedResult {
  tour: number;
  date: string;
  match: string;
  isHome: boolean;
  isVictory: boolean;
  isDraw: boolean;
}

export interface TeamWithResults {
  name: string;
  championship: string;
  results: FormattedResult[];
}

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

const formatMatchResult = (result: DatabaseMatchResult & { our_score: number; opponent_score: number }): FormattedResult => {
  const isVictory = result.our_score > result.opponent_score;
  const isDraw = result.our_score === result.opponent_score;
  
  // Format match string based on home/away
  let matchString: string;
  if (result.is_home) {
    matchString = `${result.team_name} ${result.our_score} - ${result.opponent_score} ${result.opponent_team}`;
  } else {
    matchString = `${result.opponent_team} ${result.opponent_score} - ${result.our_score} ${result.team_name}`;
  }
  
  return {
    tour: result.tour,
    date: formatDate(result.match_date),
    match: matchString,
    isHome: result.is_home,
    isVictory,
    isDraw
  };
};

export const useMatchResults = () => {
  const [dbResults, setDbResults] = useState<DatabaseMatchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      const { data, error } = await supabase
        .from('match_results')
        .select('*')
        .order('tour', { ascending: true });

      if (error) {
        console.error('Error fetching match results:', error);
      } else {
        setDbResults(data || []);
      }
      setIsLoading(false);
    };

    fetchResults();
  }, []);

  // Group results by team
  const getResultsByTeam = (teamName: string): FormattedResult[] => {
    return dbResults
      .filter(r => r.team_name === teamName && r.our_score !== null && r.opponent_score !== null)
      .map(r => formatMatchResult(r as DatabaseMatchResult & { our_score: number; opponent_score: number }));
  };

  // Matchs à venir : rencontres saisies sans score
  const upcomingMatches = dbResults
    .filter(r => r.our_score === null || r.opponent_score === null)
    .sort((a, b) => a.match_date.localeCompare(b.match_date) || a.tour - b.tour)
    .map(r => ({
      tour: r.tour,
      team: r.team_name,
      date: formatDate(r.match_date),
      match: r.is_home ? `${r.team_name} vs ${r.opponent_team}` : `${r.opponent_team} vs ${r.team_name}`,
    }));

  return { dbResults, getResultsByTeam, upcomingMatches, isLoading };
};
