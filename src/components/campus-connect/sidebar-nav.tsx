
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
import { Home, Settings, GraduationCap, LogOut, ChevronsUpDown, Bookmark, Shield } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';
import Link from 'next/link';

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
  const [isUgOpen, setUgOpen] = useState(false);
  const [isPgOpen, setPgOpen] = useState(false);


  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/'} tooltip="Home">
                  <div className="flex items-center gap-2">
                    <Home />
                    <span className="group-data-[collapsible=icon]:hidden">Home</span>
                  </div>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Collapsible open={isDegreesOpen} onOpenChange={setDegreesOpen}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton tooltip="Degrees" className="w-full justify-between" isActive={pathname.startsWith('/degree')}>
                  <div className="flex items-center gap-2">
                    <GraduationCap />
                    <span className="group-data-[collapsible=icon]:hidden">Degrees</span>
                  </div>
                  <ChevronsUpDown className="h-4 w-4 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                     <Collapsible open={isUgOpen} onOpenChange={setUgOpen}>
                       <CollapsibleTrigger asChild>
                         <SidebarMenuSubButton className="w-full justify-between" isActive={pathname.startsWith('/degree/ug')}>
                            <span>UG</span>
                            <ChevronsUpDown className="h-4 w-4"/>
                         </SidebarMenuSubButton>
                       </CollapsibleTrigger>
                       <CollapsibleContent>
                            <SidebarMenuSub>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug" isActive={pathname === '/degree/ug'}>All UG</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug/bsc-cs" isActive={pathname === '/degree/ug/bsc-cs'}>B.Sc. CS</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug/bca" isActive={pathname === '/degree/ug/bca'}>BCA</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug/bsc-physics" isActive={pathname === '/degree/ug/bsc-physics'}>B.Sc. Physics</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug/bsc-math" isActive={pathname === '/degree/ug/bsc-math'}>B.Sc. Math</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug/bsc-zoology" isActive={pathname === '/degree/ug/bsc-zoology'}>B.Sc. Zoology</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/ug/bsc-botany" isActive={pathname === '/degree/ug/bsc-botany'}>B.Sc. Botany</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            </SidebarMenuSub>
                       </CollapsibleContent>
                    </Collapsible>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <Collapsible open={isPgOpen} onOpenChange={setPgOpen}>
                       <CollapsibleTrigger asChild>
                         <SidebarMenuSubButton className="w-full justify-between" isActive={pathname.startsWith('/degree/pg')}>
                            <span>PG</span>
                            <ChevronsUpDown className="h-4 w-4"/>
                         </SidebarMenuSubButton>
                       </CollapsibleTrigger>
                       <CollapsibleContent>
                            <SidebarMenuSub>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg" isActive={pathname === '/degree/pg'}>All PG</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg/msc-cs" isActive={pathname === '/degree/pg/msc-cs'}>M.Sc. CS</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg/mca" isActive={pathname === '/degree/pg/mca'}>MCA</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg/msc-physics" isActive={pathname === '/degree/pg/msc-physics'}>M.Sc. Physics</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg/msc-math" isActive={pathname === '/degree/pg/msc-math'}>M.Sc. Math</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg/msc-zoology" isActive={pathname === '/degree/pg/msc-zoology'}>M.Sc. Zoology</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                                 <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/degree/pg/msc-botany" isActive={pathname === '/degree/pg/msc-botany'}>M.Sc. Botany</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            </SidebarMenuSub>
                       </CollapsibleContent>
                    </Collapsible>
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
                                    <SidebarMenuSubButton href="/degree/engineering/electrical" isActive={pathname === '/degree/engineering/electrical'}>Electrical</SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            </SidebarMenuSub>
                       </CollapsibleContent>
                    </Collapsible>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <Link href="/library" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/library'} tooltip="My Library">
                  <div className="flex items-center gap-2">
                    <Bookmark />
                    <span className="group-data-[collapsible=icon]:hidden">My Library</span>
                  </div>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <Separator className="my-2 group-data-[collapsible=icon]:hidden"/>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/admin" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/admin'} tooltip="Admin">
                  <div className="flex items-center gap-2">
                    <Shield />
                    <span className="group-data-[collapsible=icon]:hidden">Admin</span>
                  </div>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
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
