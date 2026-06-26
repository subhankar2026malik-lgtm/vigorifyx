'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase, Profile } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, TrendingUp, Loader2 } from 'lucide-react';

type LeaderboardEntry = Profile & { skills_count: number };

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    const { data: profilesData, error } = await supabase
      .from('profiles')
      .select('*')
      .order('stock_price', { ascending: false })
      .limit(20);

    if (error) {
      setLoading(false);
      return;
    }

    const profilesWithSkills = await Promise.all(
      (profilesData || []).map(async (profile) => {
        const { count } = await supabase
          .from('skills')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', profile.id);
        return {
          ...profile,
          skills_count: count || 0,
        };
      })
    );

    setLeaderboard(profilesWithSkills as LeaderboardEntry[]);
    setLoading(false);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-muted-foreground">{rank}</span>;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500';
    if (rank === 2) return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
    if (rank === 3) return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-500';
    return '';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Talent Leaderboard
          </span>
        </h1>
        <p className="text-muted-foreground">
          Top performing talents ranked by stock price
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            Rankings
          </CardTitle>
          <CardDescription>
            Top 20 talents by stock price
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No profiles found
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16 text-center">Rank</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-right">Stock Price</TableHead>
                  <TableHead className="text-center">Skills</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboard.map((entry, index) => (
                  <TableRow key={entry.id} className="group hover:bg-muted/50 transition-colors">
                    <TableCell className="text-center">
                      <div className={`flex items-center justify-center h-8 w-8 rounded-full mx-auto ${getRankBadge(index + 1)}`}>
                        {getRankIcon(index + 1)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/u/${entry.id}`}
                        className="font-medium hover:text-emerald-600 transition-colors"
                      >
                        {entry.full_name || 'Anonymous'}
                      </Link>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-bold text-emerald-600">
                        ₹{entry.stock_price.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="font-mono">
                        {entry.skills_count}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
