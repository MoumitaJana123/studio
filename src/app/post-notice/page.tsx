
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { PostNoticeForm } from '@/components/campus-connect/post-notice-form';

export default function PostNoticePage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-2xl mx-auto">
                <div className="mb-8">
                    <h2 className="text-3xl font-headline font-bold tracking-tight">Post a New Notice</h2>
                    <p className="text-muted-foreground">Fill out the form below to post a new announcement to the board.</p>
                </div>
                <PostNoticeForm />
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
