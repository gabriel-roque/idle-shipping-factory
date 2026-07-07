import { Activity, Boxes, PackageCheck, Route, Truck } from "lucide-react";
import { useAppSelector } from "@/app/store";
import { ProductionFlowBoard } from "@/components/game/production-flow-board";
import { KpiCard } from "@/components/game/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  selectGameState,
  selectOrdersPerClick,
  selectOrdersPerSecond,
  selectStatistics,
  selectUpgrades,
} from "@/features/game";
import { formatNumber } from "@/lib/format";

export function FlowPage() {
  const game = useAppSelector(selectGameState);
  const upgrades = useAppSelector(selectUpgrades);
  const ordersPerClick = useAppSelector(selectOrdersPerClick);
  const ordersPerSecond = useAppSelector(selectOrdersPerSecond);
  const statistics = useAppSelector(selectStatistics);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="hero-surface-main overflow-hidden border-primary/25">
          <CardHeader className="pb-3">
            <Badge className="hero-chip w-fit" variant="outline">
              Esteira em tempo real
            </Badge>
            <CardTitle className="max-w-2xl text-[clamp(2rem,4vw,3.2rem)] font-bold leading-tight tracking-[-0.04em]">
              Veja a fábrica reagindo ao seu ritmo, com leitura visual da jornada de cada lote.
            </CardTitle>
            <CardDescription className="hero-copy max-w-2xl">
              Esta tela é uma simulação operacional: ela transforma suas métricas atuais em uma
              linha de produção viva, com preparo, triagem, robótica, carga e expedição.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap gap-3">
              <Badge className="hero-chip px-3 py-1" variant="outline">
                <Boxes className="mr-2 h-3.5 w-3.5" />
                {formatNumber(statistics.queueOrders)} pedidos em fila
              </Badge>
              <Badge className="hero-chip px-3 py-1" variant="outline">
                <Truck className="mr-2 h-3.5 w-3.5" />
                {formatNumber(statistics.logisticsCapacity)} de capacidade
              </Badge>
            </div>
            <p className="hero-copy max-w-md text-sm">
              A visualização atualiza conforme compras, cliques e produção automática avançam, mas
              não altera nenhuma mecânica do MVP.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            description="Vazão atual usada para acelerar a esteira visual."
            icon={Activity}
            title="Pedidos por Segundo"
            value={formatNumber(ordersPerSecond)}
          />
          <KpiCard
            description="Índice usado para o comportamento dos braços e lotes."
            icon={Route}
            title="Eficiência"
            value={`${statistics.operationalEfficiency}%`}
          />
        </div>
      </section>

      <ProductionFlowBoard
        automaticOrders={game.automaticOrders}
        manualOrders={game.manualOrders}
        operationalEfficiency={statistics.operationalEfficiency}
        orders={game.orders}
        ordersPerClick={ordersPerClick}
        ordersPerSecond={ordersPerSecond}
        queueOrders={statistics.queueOrders}
        upgrades={upgrades}
      />

      <section className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Leitura do Preparo</CardTitle>
            <CardDescription>
              O início da linha acompanha a força manual do operador.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-3xl font-bold">{formatNumber(game.totalClicks)}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Cliques totais ajudam a dar volume visual à baia de entrada e ao ritmo de triagem.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Esteira e Automação</CardTitle>
            <CardDescription>
              O miolo do board responde à infraestrutura comprada.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-3xl font-bold">
              {formatNumber(
                upgrades.worker.owned + upgrades.conveyor.owned + upgrades.truck.owned,
              )}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Operadores, esteiras e caminhões aumentam a densidade e a velocidade do fluxo.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dock de Expedição</CardTitle>
            <CardDescription>
              O fim da jornada reflete a capacidade do pátio de saída.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-heading text-3xl font-bold">{formatNumber(game.orders)}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              O saldo atual aparece como estoque pronto para consolidar, carregar e despachar.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
