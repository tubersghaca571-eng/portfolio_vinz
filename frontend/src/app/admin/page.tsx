'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, FolderKanban, FileText, Mail, Users, ArrowUpRight, Clock, Eye, Edit, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { adminApi } from '@/lib/api';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

function StatCard({ title, value, change, icon, href, color }: StatCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Link href={href}>
        <Card className="h-full" padding="lg">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">{title}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
              {change && (
                <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  {change}
                </p>
              )}
            </div>
            <div className={`p-3 rounded-xl ${color}`}>
              {icon}
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

interface RecentActivityProps {
  activity: Array<{
    type: string;
    id: string;
    title: string;
    createdAt: string;
  }>;
}

function RecentActivity({ activity }: RecentActivityProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'project': return <FolderKanban className="h-5 w-5 text-blue-600" />;
      case 'post': return <FileText className="h-5 w-5 text-green-600" />;
      case 'message': return <Mail className="h-5 w-5 text-purple-600" />;
      default: return <Clock className="h-5 w-5 text-slate-600" />;
    }
  };

  const getHref = (type: string, id: string) => {
    switch (type) {
      case 'project': return `/admin/projects/${id}`;
      case 'post': return `/admin/posts/${id}`;
      case 'message': return `/admin/messages/${id}`;
      default: return '#';
    }
  };

  if (!activity.length) {
    return (
      <Card padding="lg">
        <p className="text-center text-slate-500 dark:text-slate-400">No recent activity</p>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activity.slice(0, 10).map((item) => (
          <Link key={item.id} href={getHref(item.type, item.id)} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">{getIcon(item.type)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{item.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(item.createdAt).toLocaleString()}</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </Link>
        ))}
      </div>
    </Card>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<{ users: number; projects: number; posts: number; unreadMessages: number } | null>(null);
  const [activity, setActivity] = useState<RecentActivityProps['activity']>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [{ stats: statsData }, { activity: activityData }] = await Promise.all([
          adminApi.stats(),
          adminApi.activity({ limit: '20' }),
        ]);
        setStats(statsData);
        setActivity(activityData);
      } catch (error) {
        console.error('Failed to fetch admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card padding="lg" className="animate-pulse">
                <div className="h-4 w-1/4 bg-slate-200 dark:bg-slate-700 rounded mb-2" />
                <div className="h-8 w-1/2 bg-slate-200 dark:bg-slate-700 rounded" />
              </Card>
            </motion.div>
          ))}
        </div>
        <Card padding="lg" className="animate-pulse">
          <div className="h-4 w-1/4 bg-slate-200 dark:bg-slate-700 rounded mb-4" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-slate-200 dark:bg-slate-700 rounded" />
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Overview of your portfolio content and activity.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Projects"
          value={stats?.projects || 0}
          icon={<FolderKanban className="h-6 w-6 text-white" />}
          href="/admin/projects"
          color="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Blog Posts"
          value={stats?.posts || 0}
          icon={<FileText className="h-6 w-6 text-white" />}
          href="/admin/posts"
          color="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
        />
        <StatCard
          title="Messages"
          value={stats?.unreadMessages || 0}
          change={`${stats?.unreadMessages || 0} unread`}
          icon={<Mail className="h-6 w-6 text-white" />}
          href="/admin/messages"
          color="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
        />
        <StatCard
          title="Users"
          value={stats?.users || 0}
          icon={<Users className="h-6 w-6 text-white" />}
          href="/admin/users"
          color="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <RecentActivity activity={activity} />
        
        <Card padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/admin/projects/new">
              <Button variant="outline" className="h-24 flex-col gap-2">
                <FolderKanban className="h-8 w-8" />
                <span>New Project</span>
              </Button>
            </Link>
            <Link href="/admin/posts/new">
              <Button variant="outline" className="h-24 flex-col gap-2">
                <FileText className="h-8 w-8" />
                <span>New Post</span>
              </Button>
            </Link>
            <Link href="/admin/messages">
              <Button variant="outline" className="h-24 flex-col gap-2">
                <Mail className="h-8 w-8" />
                <span>View Messages</span>
              </Button>
            </Link>
            <Link href="/admin/users">
              <Button variant="outline" className="h-24 flex-col gap-2">
                <Users className="h-8 w-8" />
                <span>Manage Users</span>
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

import Link from 'next/link';