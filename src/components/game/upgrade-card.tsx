import { ArrowUpRight, Coins, PackageCheck, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { UpgradeDefinition } from "@/features/game";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

type UpgradeCardData = UpgradeDefinition & {
  currentCost: number;
  effectLabel: string;
  owned: number;
};

interface UpgradeCardProps {
  missingOrders: number;
  canBuy: boolean;
  onBuy: () => void;
  upgrade: UpgradeCardData;
}

export function UpgradeCard({ canBuy, missingOrders, onBuy, upgrade }: UpgradeCardProps) {
  const Icon = upgrade.icon;

  return (
    <Card
      className={cn(
        "h-full border-border/80 transition-all",
        canBuy && "border-primary/30 shadow-[0_20px_48px_-24px_rgba(249,115,22,0.35)]",
      )}
    >
      <CardHeader className="gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="rounded-2xl border border-border/70 bg-secondary/45 p-3 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Badge variant={canBuy ? "success" : "warning"}>
              {canBuy ? "Comprável" : "Saldo insuficiente"}
            </Badge>
            <Badge className="bg-card" variant="outline">
              x{formatNumber(upgrade.owned)}
            </Badge>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-xl">{upgrade.name}</CardTitle>
            <Badge variant="outline">
              {upgrade.effectType === "perClick" ? "Clique" : "Automação"}
            </Badge>
          </div>
          <CardDescription className="min-h-[40px]">{upgrade.description}</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border/70 bg-secondary/30 p-3">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            <PackageCheck className="h-3.5 w-3.5" />
            Quantidade
          </p>
          <p className="mt-2 font-heading text-2xl font-bold">{formatNumber(upgrade.owned)}</p>
        </div>
        <div className="rounded-xl border border-border/70 bg-secondary/30 p-3">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            <Coins className="h-3.5 w-3.5" />
            Custo Atual
          </p>
          <p className="mt-2 font-heading text-2xl font-bold">
            {formatNumber(upgrade.currentCost)}
          </p>
        </div>
        <div className="rounded-xl border border-border/70 bg-secondary/30 p-3">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            <Zap className="h-3.5 w-3.5" />
            Efeito
          </p>
          <p className="mt-2 font-heading text-lg font-bold">{upgrade.effectLabel}</p>
        </div>
      </CardContent>

      <CardFooter className="justify-between gap-3 border-t border-border/60 pt-5">
        <p className="text-sm text-muted-foreground">
          {canBuy
            ? "Pronto para ampliar a linha de despacho."
            : `Faltam ${formatNumber(missingOrders)} pedidos para liberar a compra de ${formatNumber(upgrade.currentCost)}.`}
        </p>
        <Button className="min-w-[160px]" disabled={!canBuy} onClick={onBuy} variant={canBuy ? "action" : "outline"}>
          {canBuy ? `Comprar ${formatNumber(upgrade.currentCost)}` : `Custa ${formatNumber(upgrade.currentCost)}`}
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
