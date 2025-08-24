'use client';

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Home, User, Settings, GraduationCap, Building2, LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';

const Logo = () => (
    <div className="flex items-center gap-2 px-2">
      <div className="p-2 bg-primary rounded-lg">
        <GraduationCap className="w-6 h-6 text-primary-foreground" />
      </div>
      <h1 className="text-xl font-headline font-bold text-primary whitespace-nowrap group-data-[collapsible=icon]:hidden">CampusConnect</h1>
    </div>
  );

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/" isActive={pathname === '/'} tooltip="Home">
              <Home />
              <span className="group-data-[collapsible=icon]:hidden">Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/student-zone" isActive={pathname === '/student-zone'} tooltip="Student Zone">
              <User />
              <span className="group-data-[collapsible=icon]:hidden">Student Zone</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/admin" isActive={pathname === '/admin'} tooltip="Admin Panel">
              <Building2 />
              <span className="group-data-[collapsible=icon]:hidden">Admin Panel</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <Separator className="my-2 group-data-[collapsible=icon]:hidden"/>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" tooltip="Settings">
              <Settings />
               <span className="group-data-[collapsible=icon]:hidden">Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton href="#" tooltip="Logout">
              <LogOut />
               <span className="group-data-[collapsible=icon]:hidden">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
