import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface KpiCardProps {
  description: string;
  icon: LucideIcon;
  title: string;
  value: string;
}

export function KpiCard({ description, icon: Icon, title, value }: KpiCardProps) {
  return (
    <Card className="border-primary/15">
      <CardHeader className="flex-row items-start justify-between space-y-0">
        <div className="space-y-2">
          <Badge variant="outline" className="w-fit bg-secondary/55">
            {title}
          </Badge>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
        <div className="rounded-full bg-primary/10 p-3 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-3xl font-bold text-foreground">{value}</p>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
