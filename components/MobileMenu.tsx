"use client";
import { mobileMenuItems } from "@/data/data";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileMenu() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 z-40 w-full flex items-center justify-center bg-white border-t gap-1.5 py-0.5 px-1">
      <ul className="flex items-center justify-center flex-1 gap-0.5">
        {mobileMenuItems.map((item) => (
          <li key={item.id} className="flex-1">
            <Link
              href={item.href}
              className={`flex items-center justify-center py-2.5 rounded-md ${
                pathname === item.href
                  ? "bg-accent"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <item.icon />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
