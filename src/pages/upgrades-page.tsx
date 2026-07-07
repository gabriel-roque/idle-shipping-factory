import { Gauge, PackageCheck, PackageOpen, Sparkles } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { KpiCard } from "@/components/game/kpi-card";
import { UpgradeCard } from "@/components/game/upgrade-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  buyUpgrade,
  selectAllUpgrades,
  selectOrders,
  selectOrdersPerClick,
  selectOrdersPerSecond,
} from "@/features/game";
import { formatNumber } from "@/lib/format";

export function UpgradesPage() {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectOrders);
  const upgrades = useAppSelector(selectAllUpgrades);
  const ordersPerClick = useAppSelector(selectOrdersPerClick);
  const ordersPerSecond = useAppSelector(selectOrdersPerSecond);

  const availableUpgrades = upgrades.filter((upgrade) => orders >= upgrade.currentCost).length;

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="hero-surface-upgrades overflow-hidden border-primary/25">
          <CardHeader className="pb-3">
            <Badge className="hero-chip w-fit" variant="outline">
              Arsenal logístico
            </Badge>
            <CardTitle className="max-w-2xl text-[clamp(1.8rem,3vw,2.65rem)] font-bold leading-tight tracking-[-0.04em] text-white">
              Troque esforço manual por uma operação de alta cadência.
            </CardTitle>
            <CardDescription className="hero-copy max-w-2xl text-white/88">
              Cada compra fortalece um elo do pátio: equipe, esteiras, frota e preparo. O
              objetivo é sustentar mais pedidos sem duplicar trabalho manual.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-3">
              <Badge className="hero-chip px-3 py-1" variant="outline">
                <PackageCheck className="mr-2 h-3.5 w-3.5" />
                Saldo: {formatNumber(orders)} pedidos
              </Badge>
              <Badge className="hero-chip px-3 py-1" variant="outline">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                {formatNumber(availableUpgrades)} upgrade(s) liberado(s)
              </Badge>
            </div>
            <p className="hero-copy max-w-md text-sm text-white/88">
              Custo, posse e progressão continuam centralizados no fluxo oficial de compra do
              store, sem regra duplicada na tela.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            description="Rendimento atual de cada ação manual no galpão."
            icon={PackageOpen}
            title="Pedidos por Clique"
            value={formatNumber(ordersPerClick)}
          />
          <KpiCard
            description="Produção automática sustentada pela sua infraestrutura."
            icon={Gauge}
            title="Pedidos por Segundo"
            value={formatNumber(ordersPerSecond)}
          />
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold">Deck de Upgrades</h2>
            <p className="text-sm text-muted-foreground">
              Quatro alavancas para escalar o hub sem sair do clima industrial do MVP.
            </p>
          </div>
          <Badge className="w-fit rounded-full px-3 py-1" variant="secondary">
            4 upgrades disponíveis no MVP
          </Badge>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          {upgrades.map((upgrade) => (
            <UpgradeCard
              key={upgrade.id}
              canBuy={orders >= upgrade.currentCost}
              missingOrders={Math.max(0, upgrade.currentCost - orders)}
              onBuy={() => dispatch(buyUpgrade(upgrade.id))}
              upgrade={upgrade}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
