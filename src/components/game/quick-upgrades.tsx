import { ShoppingCart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buyUpgrade, selectOrders, selectQuickUpgrades } from "@/features/game";
import { formatNumber } from "@/lib/format";

export function QuickUpgrades() {
  const dispatch = useAppDispatch();
  const upgrades = useAppSelector(selectQuickUpgrades);
  const orders = useAppSelector(selectOrders);

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">Compras Rápidas</CardTitle>
        <div className="rounded-full bg-primary/10 p-2 text-primary">
          <ShoppingCart className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {upgrades.map((upgrade) => {
          const Icon = upgrade.icon;
          const canBuy = orders >= upgrade.currentCost;

          return (
            <div
              key={upgrade.id}
              className="flex flex-col gap-3 rounded-xl border border-border/70 bg-secondary/35 p-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-card p-3 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-base font-semibold">{upgrade.name}</p>
                    <Badge variant={canBuy ? "success" : "warning"}>
                      x{formatNumber(upgrade.owned)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{upgrade.effectLabel}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 lg:min-w-[220px]">
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Custo</p>
                  <p className="font-heading text-lg font-bold">{formatNumber(upgrade.currentCost)}</p>
                </div>
                <Button
                  disabled={!canBuy}
                  onClick={() => dispatch(buyUpgrade(upgrade.id))}
                  variant={canBuy ? "action" : "outline"}
                >
                  Comprar
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
