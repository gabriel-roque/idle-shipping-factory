import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  description: string;
  icon: LucideIcon;
  title: string;
  value: string;
  children?: ReactNode;
  className?: string;
  valueClassName?: string;
}

export function StatCard({
  description,
  icon: Icon,
  title,
  value,
  children,
  className,
  valueClassName,
}: StatCardProps) {
  return (
    <Card className={cn("border-primary/15", className)}>
      <CardHeader className="flex-row items-start justify-between gap-4 space-y-0">
        <div className="space-y-2">
          <Badge className="w-fit bg-secondary/55" variant="outline">
            {title}
          </Badge>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <div className="rounded-full border border-primary/15 bg-primary/10 p-3 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className={cn("font-heading text-3xl font-bold text-foreground", valueClassName)}>{value}</p>
        <CardDescription>{description}</CardDescription>
        {children}
      </CardContent>
    </Card>
  );
}
