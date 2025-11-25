"use client";
import { sidebarNavItems } from "@/data/data";
import { RiUserLine } from "@remixicon/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Sidebar, SidebarContent } from "./ui/sidebar";

export default function AppSidebar() {
  const pathname = usePathname();
  return (
    <Sidebar>
      <SidebarContent>
        <aside className="md:flex md:flex-col flex-1 lg:fixed lg:w-64 lg:inset-y-0 border-r px-6 min-h-svh bg-white">
          {/* Logo */}
          <div className="flex items-center h-16 gap-2">
            <span className="size-10 rounded-xl bg-violet-600 flex items-center justify-center text-white font-bold text-xl shrink-0">
              C
            </span>
            <p className="text-xl font-bold">Cipher</p>
          </div>

          {/* Navigation */}
          <nav className="overflow-y-auto py-6">
            <ul className="space-y-2">
              {sidebarNavItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-violet-600 text-white"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <span className="shrink-0">
                      <item.icon />
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* user Profile */}
          <div className="mt-auto p-4 border-t flex items-center gap-3">
            <Avatar className="size-8">
              <AvatarImage src="/images/profile-img.png" />
              <AvatarFallback>JA</AvatarFallback>
            </Avatar>
            <div className="">
              <p className="text-sm font-semibold truncate">John Carter</p>
              <p className="text-xs text-muted-foreground truncate">
                john@email.com
              </p>
            </div>
          </div>
        </aside>
      </SidebarContent>
    </Sidebar>
  );
}
