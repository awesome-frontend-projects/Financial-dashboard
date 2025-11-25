import { titleProps } from "@/types/types";

export default function Title({ title, text }: titleProps) {
  return (
    <div className="space-y-1">
      <h2 className="text-3xl font-bold">{title}</h2>
      <p className="text-muted-foreground">{text}</p>
    </div>
  );
}
