import {
  ArrowUpCircle,
  Boxes,
  Gauge,
  MousePointerClick,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { GameLog } from "@/features/game/types";

const iconMap: Record<GameLog["type"], LucideIcon> = {
  manual: MousePointerClick,
  auto: Gauge,
  purchase: ArrowUpCircle,
};

interface LogListProps {
  logs: GameLog[];
}

export function LogList({ logs }: LogListProps) {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Log da Operação</CardTitle>
        <div className="rounded-full bg-accent/10 p-2 text-accent">
          <Boxes className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="max-h-[320px] space-y-3 pr-1">
          <div className="space-y-3">
            {logs.map((log) => {
              const Icon = iconMap[log.type];

              return (
                <div
                  key={log.id}
                  className="flex items-start gap-3 rounded-lg border border-border/70 bg-secondary/35 p-3"
                >
                  <div className="mt-0.5 rounded-full bg-card p-2 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{log.message}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(log.timestamp).toLocaleTimeString("pt-BR")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
