
'use client';
import { useState } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementCard } from '@/components/campus-connect/announcement-card';
import { useAnnouncements } from '@/hooks/use-announcements';
import { GraduationCap } from 'lucide-react';
import { useParams } from 'next/navigation';

const getAudienceFromSlug = (slug: string | string[]): string => {
    const slugArray = Array.isArray(slug) ? slug : [slug];
    if (slugArray.length > 0) {
        if (slugArray[0] === 'engineering') {
            if (slugArray.length === 2) {
                return `engineering-${slugArray[1]}`; // e.g., 'engineering-cs'
            }
            return 'engineering';
        }
         if (slugArray[0] === 'ug') {
            if (slugArray.length === 2) {
                return `ug-${slugArray[1]}`; // e.g., 'ug-bsc-cs'
            }
            return 'ug';
        }
        if (slugArray[0] === 'pg') {
            if (slugArray.length === 2) {
                return `pg-${slugArray[1]}`; // e.g., 'pg-msc-cs'
            }
            return 'pg';
        }
    }
    return 'all';
};

const getTitleFromSlug = (slug: string | string[]): string => {
    const slugArray = Array.isArray(slug) ? slug : [slug];
     if (slugArray.length > 0) {
        if (slugArray[0] === 'engineering') {
            if (slugArray.length === 2) {
                if (slugArray[1] === 'cs') return 'Computer Science Engineering';
                if (slugArray[1] === 'mechanical') return 'Mechanical Engineering';
                if (slugArray[1] === 'electrical') return 'Electrical Engineering';
            }
            return 'Engineering Announcements';
        }
        if (slugArray[0] === 'ug') {
            if (slugArray.length === 2) {
                if (slugArray[1] === 'bsc-cs') return 'B.Sc. in Computer Science';
                if (slugArray[1] === 'bca') return 'BCA';
                if (slugArray[1] === 'bsc-physics') return 'B.Sc. in Physics';
                if (slugArray[1] === 'bsc-math') return 'B.Sc. in Math';
                if (slugArray[1] === 'bsc-zoology') return 'B.Sc. in Zoology';
                if (slugArray[1] === 'bsc-botany') return 'B.Sc. in Botany';
            }
            return 'Undergraduate Announcements';
        }
        if (slugArray[0] === 'pg') {
             if (slugArray.length === 2) {
                if (slugArray[1] === 'msc-cs') return 'M.Sc. in Computer Science';
                if (slugArray[1] === 'mca') return 'MCA';
                if (slugArray[1] === 'msc-physics') return 'M.Sc. in Physics';
                if (slugArray[1] === 'msc-math') return 'M.Sc. in Math';
                if (slugArray[1] === 'msc-zoology') return 'M.Sc. in Zoology';
                if (slugArray[1] === 'msc-botany') return 'M.Sc. in Botany';
            }
            return 'Postgraduate Announcements';
        }
    }
    return 'All Announcements';
}


export default function DegreePage() {
  const params = useParams();
  const { slug } = params;
  const { announcements } = useAnnouncements();
  const audience = getAudienceFromSlug(slug || []);
  const pageTitle = getTitleFromSlug(slug || []);

  const filteredAnnouncements = announcements.filter(ann => {
    if (audience.startsWith('engineering-')) {
        return ann.targetAudience === audience || ann.targetAudience === 'engineering' || ann.targetAudience === 'all';
    }
    if (audience.startsWith('ug-')) {
        return ann.targetAudience === audience || ann.targetAudience === 'ug' || ann.targetAudience === 'all';
    }
    if (audience.startsWith('pg-')) {
        return ann.targetAudience === audience || ann.targetAudience === 'pg' || ann.targetAudience === 'all';
    }
    if (audience === 'ug' || audience === 'pg' || audience === 'engineering') {
        return ann.targetAudience?.startsWith(audience) || ann.targetAudience === 'all';
    }
    return ann.targetAudience === 'all';
  });

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <div className="flex items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <GraduationCap className="h-8 w-8 text-primary"/>
                    <div>
                        <h2 className="text-3xl font-headline font-bold tracking-tight">{pageTitle}</h2>
                        <p className="text-muted-foreground">Notices and updates relevant to your degree.</p>
                    </div>
                </div>
            </div>
            {filteredAnnouncements.length > 0 ? (
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredAnnouncements.map((ann) => (
                    <AnnouncementCard key={ann.id} announcement={ann} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">No Specific Announcements</h3>
                    <p className="text-muted-foreground mt-2">There are no announcements specifically for this section right now.</p>
                </div>
            )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
