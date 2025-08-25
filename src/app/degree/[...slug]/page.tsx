
'use client';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementCard } from '@/components/campus-connect/announcement-card';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Library } from 'lucide-react';


const getAudienceFromSlug = (slug: string[]): string => {
    if (slug.length === 1) {
        if (slug[0] === 'ug' || slug[0] === 'pg') {
            return slug[0];
        }
    }
    if (slug.length > 0 && slug[0] === 'engineering') {
        if (slug.length === 2) {
            return `engineering-${slug[1]}`; // e.g., 'engineering-cs'
        }
        return 'engineering';
    }
    return 'all';
};

const getTitleFromSlug = (slug: string[]): string => {
    if (slug.length === 1) {
        if (slug[0] === 'ug') return 'Undergraduate Announcements';
        if (slug[0] === 'pg') return 'Postgraduate Announcements';
    }
    if (slug[0] === 'engineering') {
        if (slug.length === 2) {
            if (slug[1] === 'cs') return 'Computer Science Engineering';
            if (slug[1] === 'mechanical') return 'Mechanical Engineering';
            if (slug[1] === 'electronics') return 'Electronics Engineering';
        }
        return 'Engineering Announcements';
    }
    return 'All Announcements';
}


export default function DegreePage({ params }: { params: { slug: string[] } }) {
  const { announcements } = useAnnouncements();
  const audience = getAudienceFromSlug(params.slug || []);
  const pageTitle = getTitleFromSlug(params.slug || []);

  const filteredAnnouncements = announcements.filter(ann => {
    // General announcements (no target audience) should not show on specific degree pages unless it's the 'all' page.
    if (audience === 'all') {
        return !ann.targetAudience || ann.targetAudience === 'all';
    }
    
    // Show announcements for specific branch + general engineering announcements
    if (audience.startsWith('engineering-')) {
        return ann.targetAudience === audience || ann.targetAudience === 'engineering'
    }
    // Show UG/PG announcements
    return ann.targetAudience === audience;
  });

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <div className="flex items-center gap-4 mb-8">
                <Library className="h-8 w-8 text-primary"/>
                <div>
                    <h2 className="text-3xl font-headline font-bold tracking-tight">{pageTitle}</h2>
                    <p className="text-muted-foreground">Notices and updates relevant to your degree.</p>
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
