'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { supabase, Profile, Skill } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { TrendingUp, Edit2, Save, X, Plus, Trash2, Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [editFullName, setEditFullName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [addingSkill, setAddingSkill] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      fetchProfile();
    }
  }, [user, authLoading, router]);

  const fetchProfile = async () => {
    if (!user) return;

    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      toast({
        title: 'Error',
        description: 'Could not load profile',
        variant: 'destructive',
      });
      setLoading(false);
      return;
    }

    setProfile(profileData as Profile);
    setEditFullName(profileData?.full_name || '');
    setEditBio(profileData?.bio || '');

    const { data: skillsData } = await supabase
      .from('skills')
      .select('*')
      .eq('user_id', user.id);

    setSkills((skillsData as Skill[]) || []);
    setLoading(false);
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setSaving(true);

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: editFullName,
        bio: editBio,
      })
      .eq('id', user.id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update profile',
        variant: 'destructive',
      });
      setSaving(false);
      return;
    }

    setProfile((prev) =>
      prev ? { ...prev, full_name: editFullName, bio: editBio } : prev
    );
    setEditMode(false);
    setSaving(false);
    toast({
      title: 'Success',
      description: 'Profile updated successfully',
    });
  };

  const handleAddSkill = async () => {
    if (!user || !newSkill.trim()) return;
    setAddingSkill(true);

    const { data, error } = await supabase
      .from('skills')
      .insert({
        user_id: user.id,
        skill_name: newSkill.trim(),
      })
      .select()
      .single();

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to add skill',
        variant: 'destructive',
      });
      setAddingSkill(false);
      return;
    }

    setSkills((prev) => [...prev, data as Skill]);
    setNewSkill('');
    setAddingSkill(false);
    toast({
      title: 'Skill added',
      description: 'Your new skill has been added',
    });
  };

  const handleDeleteSkill = async (skillId: string) => {
    const { error } = await supabase.from('skills').delete().eq('id', skillId);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete skill',
        variant: 'destructive',
      });
      return;
    }

    setSkills((prev) => prev.filter((s) => s.id !== skillId));
    toast({
      title: 'Skill removed',
      description: 'The skill has been removed',
    });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-muted-foreground">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <Card className="overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-500" />
          <CardHeader className="relative -mt-16 pb-4">
            <div className="flex items-end gap-4">
              <div className="h-24 w-24 rounded-full bg-background border-4 border-background flex items-center justify-center text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                {(profile.full_name?.[0] || profile.email[0]).toUpperCase()}
              </div>
              <div className="flex-1 pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">
                      {profile.full_name || 'Anonymous'}
                    </CardTitle>
                    <CardDescription>{profile.email}</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditMode(!editMode)}
                    className="gap-2"
                  >
                    {editMode ? (
                      <>
                        <X className="h-4 w-4" />
                        Cancel
                      </>
                    ) : (
                      <>
                        <Edit2 className="h-4 w-4" />
                        Edit
                      </>
                    )}
                  </Button>
                </div>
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
                  ₹{profile.stock_price.toFixed(2)}
                </p>
              </div>
            </div>

            {editMode ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="editName">Full Name</Label>
                  <Input
                    id="editName"
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editBio">Bio</Label>
                  <Textarea
                    id="editBio"
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                    rows={4}
                  />
                </div>
                <Button
                  onClick={handleSaveProfile}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Bio</h3>
                  <p className="text-foreground">
                    {profile.bio || 'No bio yet. Click edit to add one!'}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Skills</CardTitle>
          <CardDescription>Showcase your talents</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge
                key={skill.id}
                variant="secondary"
                className="px-3 py-1.5 text-sm gap-2 group"
              >
                {skill.skill_name}
                <button
                  onClick={() => handleDeleteSkill(skill.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            {skills.length === 0 && (
              <p className="text-muted-foreground text-sm">No skills added yet</p>
            )}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a new skill..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
              className="flex-1"
            />
            <Button
              onClick={handleAddSkill}
              disabled={!newSkill.trim() || addingSkill}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
            >
              {addingSkill ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
