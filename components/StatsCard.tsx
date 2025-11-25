import { statsCardProps } from "@/types/types";

export default function StatsCard({ label, Icon, value }: statsCardProps) {
  return (
    <div className="flex items-start gap-3 p-5 rounded-xl group bg-white">
      {/* icon */}
      <span className="shrink-0 size-12 flex items-center justify-center  rounded-lg group-nth-[1]:bg-blue-100 group-nth-[1]:text-blue-600 group-nth-[2]:bg-green-100 group-nth-[2]:text-green-600 group-nth-[3]:bg-orange-100 group-nth-[3]:text-orange-600 group-nth-[4]:bg-purple-100 group-nth-[4]:text-purple-600">
        <Icon />
      </span>
      {/* content */}
      <div className="space-y-0.5">
        <p className="text-muted-foreground text-xs">{label}</p>
        <p className="text-2xl font-semibold truncate">{value}</p>
      </div>
    </div>
  );
}
