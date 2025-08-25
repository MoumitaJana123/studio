
'use client';

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Home, Bookmark, Settings, GraduationCap, LogOut, Library, ChevronsUpDown, PlusSquare, Megaphone } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';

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
  const [isDegreesOpen, setDegreesOpen] = useState(false);
  const [isEngineeringOpen, setEngineeringOpen] = useState(false);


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
            <SidebarMenuButton href="/all-announcements" isActive={pathname === '/all-announcements'} tooltip="All Announcements">
              <Megaphone />
              <span className="group-data-[collapsible=icon]:hidden">All Announcements</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/post-notice" isActive={pathname === '/post-notice'} tooltip="Post Notice">
              <PlusSquare />
              <span className="group-data-[collapsible=icon]:hidden">Post Notice</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/saved" isActive={pathname === '/saved'} tooltip="Saved">
              <Bookmark />
              <span className="group-data-[collapsible=icon]:hidden">Saved Announcements</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Collapsible open={isDegreesOpen} onOpenChange={setDegreesOpen}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip="Degrees" className="w-full justify-between" isActive={pathname.startsWith('/degree')}>
                  <div className="flex items-center gap-2">
                    <Library />
                    <span className="group-data-[collapsible=icon]:hidden">Degrees</span>
                  </div>
                  <ChevronsUpDown className="h-4 w-4 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="/degree/ug" isActive={pathname === '/degree/ug'}>UG</SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="/degree/pg" isActive={pathname === '/degree/pg'}>PG</SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <Collapsible open={isEngineeringOpen} onOpenChange={setEngineeringOpen}>
                       <CollapsibleTrigger asChild>
                         <SidebarMenuSubButton className="w-full justify-between" isActive={pathname.startsWith('/degree/engineering')}>
                            <span>Engineering</span>
                            <ChevronsUpDown className="h-4 w-4"/>
                         </SidebarMenuSubButton>
                       </CollapsibleTrigger>
                       <CollapsibleContent>
                            <SidebarMenuSub>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/engineering" isActive={pathname === '/degree/engineering'}>All Engineering</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/engineering/cs" isActive={pathname === '/degree/engineering/cs'}>Computer Science</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/engineering/mechanical" isActive={pathname === '/degree/engineering/mechanical'}>Mechanical</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/engineering/electronics" isActive={pathname === '/degree/engineering/electronics'}>Electronics</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            </SidebarMenuSub>
                       </CollapsibleContent>
                    </Collapsible>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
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
