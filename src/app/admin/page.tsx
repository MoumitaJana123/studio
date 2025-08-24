import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2 } from 'lucide-react';

export default function AdminPanel() {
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
                <Card>
                    <CardHeader>
                        <CardTitle>Coming Soon!</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>This section is under construction. The admin panel will allow for comprehensive management of the notice board.</p>
                    </CardContent>
                </Card>
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
