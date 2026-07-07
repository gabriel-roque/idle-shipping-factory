import { Gauge, PackageCheck, PackageOpen, Pickaxe, Warehouse } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { KpiCard } from "@/components/game/kpi-card";
import { LogList } from "@/components/game/log-list";
import { QuickUpgrades } from "@/components/game/quick-upgrades";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prepareOrder, selectGameState, selectLogs, selectOrdersPerClick, selectOrdersPerSecond } from "@/features/game";
import { formatNumber } from "@/lib/format";

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const game = useAppSelector(selectGameState);
  const logs = useAppSelector(selectLogs);
  const ordersPerClick = useAppSelector(selectOrdersPerClick);
  const ordersPerSecond = useAppSelector(selectOrdersPerSecond);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="hero-surface-main overflow-hidden border-primary/25">
          <CardHeader className="pb-3">
            <Badge className="hero-chip w-fit" variant="outline">
              Linha principal
            </Badge>
            <CardTitle className="max-w-xl text-[clamp(1.8rem,3vw,2.7rem)] font-bold leading-tight tracking-[-0.04em] text-white">
              Acelere o pátio logístico e escale sua fábrica de entregas.
            </CardTitle>
            <CardDescription className="hero-copy max-w-2xl text-white/88">
              Cada clique prepara novos pedidos, enquanto os upgrades transformam sua operação
              manual em uma máquina automática de despacho.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-3">
                <Badge className="hero-chip px-3 py-1" variant="outline">
                  <Warehouse className="mr-2 h-3.5 w-3.5" />
                  {formatNumber(game.orders)} pedidos em caixa
                </Badge>
                <Badge className="hero-chip px-3 py-1" variant="outline">
                  <Gauge className="mr-2 h-3.5 w-3.5" />
                  {formatNumber(ordersPerSecond)} por segundo
                </Badge>
              </div>
              <p className="hero-copy max-w-xl text-sm text-white/88">
                O motor automático roda em segundo plano e também recupera produção depois do refresh,
                respeitando o limite do MVP.
              </p>
            </div>
            <Button
              className="min-w-[240px] self-start border border-white/10 shadow-lg shadow-black/10 lg:self-auto"
              onClick={() => dispatch(prepareOrder())}
              size="lg"
              variant="action"
            >
              <Pickaxe className="h-5 w-5" />
              Preparar Pedido
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Ritmo da Doca</CardTitle>
            <CardDescription>Feedback imediato para orientar sua próxima compra.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Manual
              </p>
              <p className="mt-2 font-heading text-2xl font-bold">
                {formatNumber(game.manualOrders)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Total despachado por clique do jogador.
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Automático
              </p>
              <p className="mt-2 font-heading text-2xl font-bold">
                {formatNumber(game.automaticOrders)}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Entregas produzidas pela estrutura logística.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <KpiCard
          description="Estoque convertido em entregas concluídas."
          icon={PackageCheck}
          title="Pedidos Entregues"
          value={formatNumber(game.orders)}
        />
        <KpiCard
          description="Quanto cada clique manual rende agora."
          icon={PackageOpen}
          title="Pedidos por Clique"
          value={formatNumber(ordersPerClick)}
        />
        <KpiCard
          description="Volume automático produzido a cada segundo."
          icon={Gauge}
          title="Pedidos por Segundo"
          value={formatNumber(ordersPerSecond)}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <QuickUpgrades />
        <LogList logs={logs} />
      </section>
    </div>
  );
}
