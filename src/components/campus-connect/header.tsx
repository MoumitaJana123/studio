import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 sm:px-6 lg:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold font-headline hidden md:block">Notice Board</h1>
      </div>
      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1.5 block h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
              <span className="sr-only">Notifications</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">Notifications</h4>
                <p className="text-sm text-muted-foreground">
                  You have 2 unread messages.
                </p>
              </div>
              <div className="grid gap-2">
                <div className="flex items-start gap-4 p-2 rounded-lg hover:bg-accent">
                  <div className="w-2.5 h-2.5 mt-1.5 rounded-full bg-primary" />
                  <div className="grid gap-1">
                    <p className="text-sm font-medium">New event posted</p>
                    <p className="text-sm text-muted-foreground">"Innovate 2024" is now live.</p>
                  </div>
                </div>
                 <div className="flex items-start gap-4 p-2 rounded-lg hover:bg-accent">
                  <div className="w-2.5 h-2.5 mt-1.5 rounded-full bg-primary" />
                  <div className="grid gap-1">
                    <p className="text-sm font-medium">Deadline Reminder</p>
                    <p className="text-sm text-muted-foreground">Course registration ends soon.</p>
                  </div>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
         <Avatar className="h-9 w-9">
            <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="person face" />
            <AvatarFallback>CC</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
