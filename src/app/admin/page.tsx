
'use client';

import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { Building2, FileText, BarChart, MessageSquare } from 'lucide-react';
import { AnnouncementTable } from '@/components/campus-connect/announcement-table';
import { announcements as initialAnnouncements } from '@/lib/data';
import { useState, useMemo } from 'react';
import type { Announcement } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Pie, PieChart, Cell } from 'recharts';

export default function AdminPanel() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);

  const handleDelete = (id: string) => {
    setAnnouncements(announcements.filter((ann) => ann.id !== id));
  };

  const categoryCounts = useMemo(() => {
    return announcements.reduce((acc, ann) => {
      acc[ann.category] = (acc[ann.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, [announcements]);

  const chartData = useMemo(() => Object.entries(categoryCounts).map(([name, value]) => ({ name, value, fill: `var(--color-${name.toLowerCase()})` })), [categoryCounts]);
  
  const chartConfig = {
    value: {
      label: 'Announcements',
    },
    events: {
      label: 'Events',
      color: 'hsl(var(--chart-1))',
    },
    deadlines: {
      label: 'Deadlines',
      color: 'hsl(var(--chart-2))',
    },
    general: {
      label: 'General',
      color: 'hsl(var(--chart-3))',
    },
    sports: {
      label: 'Sports',
      color: 'hsl(var(--chart-4))',
    },
  };

  const totalAnnouncements = announcements.length;
  const unreadAnnouncements = announcements.filter(ann => !ann.read).length;

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <div className="space-y-8">
                <div className="flex items-center gap-4">
                    <Building2 className="h-8 w-8 text-primary"/>
                    <div>
                        <h2 className="text-3xl font-headline font-bold tracking-tight">Admin Panel</h2>
                        <p className="text-muted-foreground">Manage announcements, users, and categories.</p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Announcements</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{totalAnnouncements}</div>
                    </CardContent>
                  </Card>
                   <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Unread Announcements</CardTitle>
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{unreadAnnouncements}</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Categories</CardTitle>
                      <BarChart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{Object.keys(categoryCounts).length}</div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                    <div className="lg:col-span-3">
                        <AnnouncementTable announcements={announcements} onDelete={handleDelete} />
                    </div>
                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Announcements by Category</CardTitle>
                        </CardHeader>
                        <CardContent className="flex justify-center">
                            <ChartContainer
                                config={chartConfig}
                                className="mx-auto aspect-square h-[250px]"
                            >
                                <PieChart>
                                <ChartTooltip
                                    cursor={false}
                                    content={<ChartTooltipContent hideLabel />}
                                />
                                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60}>
                                    {chartData.map((entry) => (
                                        <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
                                </PieChart>
                            </ChartContainer>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
