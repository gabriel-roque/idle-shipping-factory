import { Activity, Clock3, Gauge, PackageCheck, PackagePlus, ReceiptText, TimerReset, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppSelector } from "@/app/store";
import { StatCard } from "@/components/game/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { selectOrdersPerSecond, selectStatistics } from "@/features/game";
import { formatDuration, formatNumber } from "@/lib/format";

export function StatisticsPage() {
  const statistics = useAppSelector(selectStatistics);
  const ordersPerSecond = useAppSelector(selectOrdersPerSecond);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  const sessionDuration = formatDuration(now - statistics.sessionStartedAt);

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="hero-surface-statistics overflow-hidden border-primary/25">
          <CardHeader className="pb-4">
            <Badge className="hero-chip w-fit" variant="outline">
              Centro analítico
            </Badge>
            <CardTitle className="max-w-2xl text-[clamp(1.8rem,3vw,2.65rem)] font-bold leading-tight tracking-[-0.04em] text-white">
              Monitore a operação e descubra onde escalar sua logística.
            </CardTitle>
            <CardDescription className="hero-copy max-w-2xl text-white/88">
              O painel reúne o histórico entregue, o peso da operação manual e os indicadores
              simulados que ajudam a ler o próximo gargalo do pátio.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="hero-mini-tile rounded-xl p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="hero-copy text-xs font-semibold uppercase tracking-[0.24em]">
                  Entregas totais
                </p>
                <PackageCheck className="hero-copy h-4 w-4" />
              </div>
              <p className="mt-2 font-heading text-3xl font-bold text-white">
                {formatNumber(statistics.totalDelivered)}
              </p>
              <p className="hero-copy mt-2 text-sm">Pedidos consolidados pela sessão atual.</p>
            </div>
            <div className="hero-mini-tile rounded-xl p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="hero-copy text-xs font-semibold uppercase tracking-[0.24em]">
                  Ritmo automático
                </p>
                <Gauge className="hero-copy h-4 w-4" />
              </div>
              <p className="mt-2 font-heading text-3xl font-bold text-white">
                {formatNumber(ordersPerSecond)}
                <span className="hero-copy ml-2 text-base font-medium">/s</span>
              </p>
              <p className="hero-copy mt-2 text-sm">Capacidade entregue pela automação ativa.</p>
            </div>
            <div className="hero-mini-tile rounded-xl p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="hero-copy text-xs font-semibold uppercase tracking-[0.24em]">
                  Tempo de sessão
                </p>
                <Clock3 className="hero-copy h-4 w-4" />
              </div>
              <p className="mt-2 font-heading text-3xl font-bold text-white">{sessionDuration}</p>
              <p className="hero-copy mt-2 text-sm">Relógio local em atualização contínua.</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/15">
          <CardHeader>
            <Badge className="w-fit bg-secondary/55" variant="outline">
              Diagnóstico rápido
            </Badge>
            <CardTitle className="text-xl">Eficiência operacional</CardTitle>
            <CardDescription>
              Índice simulado a partir da maturidade da sua estrutura e do volume automatizado.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Aproveitamento</p>
                <p className="mt-2 font-heading text-4xl font-bold text-foreground">
                  {statistics.operationalEfficiency}%
                </p>
              </div>
              <div className="rounded-full border border-primary/15 bg-primary/10 p-3 text-primary">
                <Activity className="h-6 w-6" />
              </div>
            </div>
            <Progress
              className="h-4 bg-secondary/70"
              indicatorClassName="progress-industrial"
              value={statistics.operationalEfficiency}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    Fila estimada
                  </p>
                  <PackagePlus className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-2 font-heading text-2xl font-bold">
                  {formatNumber(statistics.queueOrders)}
                </p>
              </div>
              <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    Capacidade
                  </p>
                  <Truck className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-2 font-heading text-2xl font-bold">
                  {formatNumber(statistics.logisticsCapacity)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
        <StatCard
          description="Volume consolidado entre esforço manual e automação."
          icon={PackageCheck}
          title="Pedidos Entregues"
          value={formatNumber(statistics.totalDelivered)}
        />
        <StatCard
          description="Interações manuais já convertidas em produção."
          icon={ReceiptText}
          title="Total de Cliques"
          value={formatNumber(statistics.totalClicks)}
        />
        <StatCard
          description="Pedidos gerados diretamente pelos seus cliques."
          icon={PackagePlus}
          title="Pedidos Manuais"
          value={formatNumber(statistics.manualOrders)}
        />
        <StatCard
          description="Entregas produzidas pelos sistemas automáticos."
          icon={Truck}
          title="Pedidos Automáticos"
          value={formatNumber(statistics.automaticOrders)}
        />
        <StatCard
          description="Tempo corrido desde a inicialização desta sessão."
          icon={Clock3}
          title="Tempo de Sessão"
          value={sessionDuration}
          valueClassName="text-2xl sm:text-3xl"
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <StatCard
          description="Taxa simulada de coordenação entre docas, operadores e fluxo automatizado."
          icon={Gauge}
          title="Eficiência Operacional"
          value={`${statistics.operationalEfficiency}%`}
        >
          <Progress value={statistics.operationalEfficiency} />
        </StatCard>
        <StatCard
          description="Backlog projetado com base no ritmo produtivo e na escala de upgrades."
          icon={PackagePlus}
          title="Pedidos em Fila"
          value={formatNumber(statistics.queueOrders)}
        />
        <StatCard
          description="Tempo médio simulado para fechar um pedido ponta a ponta."
          icon={TimerReset}
          title="Tempo Médio de Entrega"
          value={`${statistics.averageDeliveryTime.toFixed(1)} min`}
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <StatCard
          className="surface-focus border-primary/20"
          description="Capacidade simulada para sustentar novos lotes sem comprometer a cadência."
          icon={Truck}
          title="Capacidade Logística"
          value={formatNumber(statistics.logisticsCapacity)}
        >
          <p className="text-sm text-muted-foreground">
            O índice cresce com a expansão da malha operacional e indica quanto espaço ainda há
            para absorver mais demanda.
          </p>
        </StatCard>

        <Card className="border-primary/15">
          <CardHeader>
            <Badge className="w-fit bg-secondary/55" variant="outline">
              Leitura operacional
            </Badge>
            <CardTitle className="text-xl">Resumo do turno</CardTitle>
            <CardDescription>
              Uma visão rápida para equilibrar clique manual, automação e gargalos simulados.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Participação manual
                </p>
                <ReceiptText className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-2 font-heading text-2xl font-bold">
                {statistics.totalDelivered > 0
                  ? `${Math.round((statistics.manualOrders / statistics.totalDelivered) * 100)}%`
                  : "0%"}
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Participação auto
                </p>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-2 font-heading text-2xl font-bold">
                {statistics.totalDelivered > 0
                  ? `${Math.round((statistics.automaticOrders / statistics.totalDelivered) * 100)}%`
                  : "0%"}
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-secondary/35 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Vazão atual
                </p>
                <Gauge className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-2 font-heading text-2xl font-bold">
                {formatNumber(ordersPerSecond)}
                <span className="ml-1 text-sm font-medium text-muted-foreground">/s</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
