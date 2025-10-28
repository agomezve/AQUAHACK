'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Map, MessageCircle, Shield, Droplet, Home } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { Header } from './header';
import { useTranslations } from '@/hooks/use-translations';
import Image from 'next/image';


export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useTranslations();

  const menuItems = [
    {
      href: '/',
      label: t('home'),
      icon: Home,
    },
    {
      href: '/report-issue',
      label: t('reportIssue'),
      icon: MessageCircle,
    },
    {
      href: '/map',
      label: t('contaminationMap'),
      icon: Map,
    },
    {
      href: '/potable-water',
      label: t('potableWater'),
      icon: Droplet,
    },
    {
      href: '/resources',
      label: t('resources'),
      icon: BookOpen,
    },
    {
      href: '/authorities',
      label: t('authoritiesPanel'),
      icon: Shield,
    },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2 text-sidebar-foreground">
            <Image 
              src="https://lh3.googleusercontent.com/gg-dl/ABS2GSlci7w1lFPPDLS3o92o7qhj5pIQJ-TRxA9p76rbofbj9dldjq49U3LBi9wQWAXlip9icjT5BXoQQrLumBwEh1PPHlq0xqU7AwupY1b_HenGE6mxJFeBQKKvE_Eo_TiToDGHt4DNdiSv6NO8lHfKpltm2YGfs6FqjwCrERfobEc0oOKF8g=s1024-rj"
              alt="AquaHack Logo"
              width={24}
              height={24}
              className="size-6"
            />
            <span className="text-lg font-semibold text-sidebar-foreground">AquaHack</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className={cn(
                    'justify-start',
                    pathname === item.href &&
                      'bg-sidebar-accent text-sidebar-accent-foreground'
                  )}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon className="size-5" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
