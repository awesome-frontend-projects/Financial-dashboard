import { Button } from "./ui/button";
import { Bell, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import SearchBar from "./SearchBar";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { SidebarTrigger } from "./ui/sidebar";

export default function Header() {
  return (
    <header className="sticky top-0 bg-white border-b py-3 px-4 z-40">
      <div className="flex justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          {/* Trigger */}
          <div className="max-md:hidden shrink-0">
            <SidebarTrigger />
          </div>
          {/* Search bar */}
          <SearchBar />
        </div>
        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant={"ghost"}
            size={"icon-lg"}
            className="relative rounded-xl"
          >
            <span>
              <Bell />
            </span>
            <Badge className="absolute -top-1 -right-1 size-5 flex items-center justify-center bg-red-500 text-white text-xs">
              3
            </Badge>
          </Button>

          <Button
            size={"icon-lg"}
            className="rounded-xl max-lg:hidden"
            variant={"ghost"}
          >
            <span className="">
              <Settings />
            </span>
          </Button>

          <Avatar className="size-8 mx-auto lg:hidden">
            <AvatarImage src="/images/profile-img.png" />
            <AvatarFallback>JA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
