'use client';

import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  TrendingUp,
  Users,
  Trophy,
  BarChart3,
  ArrowRight,
  Shield,
  Zap,
  Target,
} from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Stock Price Tracking',
    description: 'Your talent has value. Watch it grow as you develop skills.',
  },
  {
    icon: Trophy,
    title: 'Leaderboard',
    description: 'Compete with others and see where you stand in the talent market.',
  },
  {
    icon: Target,
    title: 'Skill Showcasing',
    description: 'List your skills and build your professional portfolio.',
  },
  {
    icon: BarChart3,
    title: 'Market Insights',
    description: 'Track your progress and growth over time.',
  },
];

const stats = [
  { label: 'Talents', value: '100+' },
  { label: 'Skills Listed', value: '500+' },
  { label: 'Avg. Stock Price', value: '₹150' },
];

export default function Home() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-teal-50 to-background dark:from-emerald-950/20 dark:via-teal-950/20 dark:to-background py-20 sm:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              The Future of Talent Trading
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Invest in Talent.
              </span>
              <br />
              <span className="text-foreground">Track Growth.</span>
              <br />
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Build the Future.
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              VigorifyX is a talent stock exchange where your skills have real value.
              Create your portfolio, showcase your talents, and watch your stock price grow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {!loading && !user && (
                <>
                  <Link href="/signup">
                    <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-lg px-8 py-6 rounded-xl shadow-lg shadow-emerald-500/25">
                      Get Started
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/leaderboard">
                    <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-xl">
                      View Leaderboard
                    </Button>
                  </Link>
                </>
              )}
              {!loading && user && (
                <>
                  <Link href="/profile">
                    <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-lg px-8 py-6 rounded-xl shadow-lg shadow-emerald-500/25">
                      View Profile
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/leaderboard">
                    <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-xl">
                      View Leaderboard
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30 border-y">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Create your talent portfolio in minutes and start tracking your professional growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">
            Secure & Reliable
          </h2>
          <p className="text-muted-foreground mb-8">
            Your data is protected with industry-standard security practices.
            We use Supabase for secure authentication and data storage.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {!loading && !user && (
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600">
                  Create Your Portfolio
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            )}
            {!loading && user && (
              <Link href="/profile">
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600">
                  Manage Your Profile
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-bold">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-1.5 rounded-lg">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                VigorifyX
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Talent Stock Exchange - Invest in Growth
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
