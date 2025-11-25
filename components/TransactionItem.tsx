import { TransactionItemProps } from "@/types/types";
import React from "react";
import { Badge } from "./ui/badge";

export default function TransactionItem({
  icon,
  title,
  category,
  date,
  type,
  amount,
}: TransactionItemProps) {
  return (
    <div className="flex items-center gap-4 justify-between cursor-pointer group p-4 hover:bg-accent/50 rounded-xl">
      <div className="flex items-center gap-4">
        <span
          className={`size-12 rounded-xl flex items-center justify-center text-2xl transition shrink-0 ${
            type === "income" ? "bg-green-100" : "bg-purple-100"
          }`}
        >
          {icon}
        </span>
        <div>
          <p className="">{title}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <Badge variant={"outline"} className="text-xs">
              {category}
            </Badge>
            <p className="text-xs text-muted-foreground">
              {new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>
      {/* Right */}
      <p
        className={`font-bold text-lg text-right ${
          type === "income" ? "text-green-600" : "text-foreground"
        }`}
      >
        {amount < 0 ? amount : `+${amount}`}
      </p>
    </div>
  );
}
