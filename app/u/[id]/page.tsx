'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase, Profile, Skill } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, ArrowLeft, Loader2, User } from 'lucide-react';

export default function PublicProfilePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProfile();
    }
  }, [id]);

  const fetchProfile = async () => {
    const { data: profileData, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !profileData) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setProfile(profileData as Profile);

    const { data: skillsData } = await supabase
      .from('skills')
      .select('*')
      .eq('user_id', id);

    setSkills((skillsData as Skill[]) || []);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <User className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Profile Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The profile you are looking for does not exist.
        </p>
        <Button onClick={() => router.push('/leaderboard')}>
          View Leaderboard
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Button
        variant="ghost"
        className="mb-6 gap-2"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <Card className="overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-500" />
        <CardHeader className="relative -mt-16 pb-4">
          <div className="flex items-end gap-4">
            <div className="h-24 w-24 rounded-full bg-background border-4 border-background flex items-center justify-center text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg">
              {(profile?.full_name?.[0] || profile?.email[0] || '?').toUpperCase()}
            </div>
            <div className="flex-1 pb-2">
              <CardTitle className="text-2xl">
                {profile?.full_name || 'Anonymous'}
              </CardTitle>
              <CardDescription>Talent Stock Exchange Profile</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Stock Price</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                ₹{profile?.stock_price.toFixed(2) || '100.00'}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Bio</h3>
            <p className="text-foreground">
              {profile?.bio || 'No bio provided yet.'}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Skills</h3>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill.id}
                    variant="secondary"
                    className="px-3 py-1.5 text-sm"
                  >
                    {skill.skill_name}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No skills listed yet.</p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 text-center">
        <Link href="/leaderboard">
          <Button variant="outline">
            View All Rankings
          </Button>
        </Link>
      </div>
    </div>
  );
}
