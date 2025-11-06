import { cn } from "@/lib/utils";
import { BotMessageSquare } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <BotMessageSquare className="h-6 w-6 text-primary" />
      <span className="text-lg font-semibold text-foreground">Smart IT</span>
    </div>
  );
}
