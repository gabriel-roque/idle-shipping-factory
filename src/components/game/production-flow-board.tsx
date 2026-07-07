import {
  Bot,
  Boxes,
  CircleGauge,
  PackageCheck,
  PackageOpen,
  ScanSearch,
  Truck,
  UserRound,
  Warehouse,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { UpgradeState } from "@/features/game";
import { formatNumber } from "@/lib/format";

interface ProductionFlowBoardProps {
  automaticOrders: number;
  manualOrders: number;
  operationalEfficiency: number;
  orders: number;
  ordersPerClick: number;
  ordersPerSecond: number;
  queueOrders: number;
  upgrades: Record<"worker" | "conveyor" | "truck" | "fastPackaging", UpgradeState>;
}

const stages = [
  {
    title: "Preparo",
    description: "Pedidos entram pela baia manual.",
    icon: UserRound,
    metricLabel: "Clique",
    tone: "secondary" as const,
  },
  {
    title: "Leitura",
    description: "Scanner organiza lotes e etiquetas.",
    icon: ScanSearch,
    metricLabel: "Fila",
    tone: "outline" as const,
  },
  {
    title: "Esteira",
    description: "A linha move tudo sem parar.",
    icon: Boxes,
    metricLabel: "Fluxo",
    tone: "success" as const,
  },
  {
    title: "Robótica",
    description: "Braços simulam picking e embalagem.",
    icon: Bot,
    metricLabel: "Eficiência",
    tone: "warning" as const,
  },
  {
    title: "Expedição",
    description: "Carga sai pronta para despacho.",
    icon: Truck,
    metricLabel: "Saldo",
    tone: "secondary" as const,
  },
];

export function ProductionFlowBoard({
  automaticOrders,
  manualOrders,
  operationalEfficiency,
  orders,
  ordersPerClick,
  ordersPerSecond,
  queueOrders,
  upgrades,
}: ProductionFlowBoardProps) {
  const totalAutomationUnits =
    upgrades.worker.owned + upgrades.conveyor.owned + upgrades.truck.owned;
  const packageCount = Math.min(8, Math.max(4, Math.ceil(ordersPerSecond / 2) + 3));
  const robotCount = Math.min(3, Math.max(1, Math.ceil(upgrades.conveyor.owned / 2) + 1));
  const activeTruckLoads = Math.max(1, Math.ceil(upgrades.truck.owned / 2));
  const manualShare =
    manualOrders + automaticOrders > 0
      ? Math.round((manualOrders / (manualOrders + automaticOrders)) * 100)
      : 100;
  const speedSeconds = Math.max(6, 16 - ordersPerSecond * 0.35);

  const stageMetrics = [
    `${formatNumber(ordersPerClick)} por clique`,
    `${formatNumber(queueOrders)} em fila`,
    `${formatNumber(ordersPerSecond)} por segundo`,
    `${operationalEfficiency}% pronto`,
    `${formatNumber(orders)} no pátio`,
  ];

  return (
    <Card className="overflow-hidden border-primary/20">
      <CardHeader className="flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <Badge className="w-fit" variant="outline">
            Visualização ilustrativa
          </Badge>
          <CardTitle className="text-2xl">Linha Viva da Operação</CardTitle>
          <CardDescription className="max-w-2xl">
            A esteira abaixo reage ao seu estado atual: ritmo automático, carga em fila,
            upgrades comprados e saldo no centro logístico.
          </CardDescription>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-auto lg:min-w-[420px]">
          <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Automação ativa
            </p>
            <p className="mt-2 font-heading text-2xl font-bold">
              {formatNumber(totalAutomationUnits)}
            </p>
          </div>
          <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Participação manual
            </p>
            <p className="mt-2 font-heading text-2xl font-bold">{manualShare}%</p>
          </div>
          <div className="rounded-xl border border-border/70 bg-secondary/40 p-3">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Despacho automático
            </p>
            <p className="mt-2 font-heading text-2xl font-bold">
              {formatNumber(automaticOrders)}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="overflow-x-auto pb-3">
          <div className="relative min-w-[1120px] px-4 py-8">
            <div className="absolute left-[110px] right-[150px] top-[224px] h-7 rounded-full bg-steel shadow-[inset_0_2px_6px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-1 rounded-full border border-white/8 bg-white/5" />
              <div className="absolute inset-y-[9px] left-5 right-5 bg-[repeating-linear-gradient(90deg,rgba(245,245,245,0.08)_0,rgba(245,245,245,0.08)_28px,transparent_28px,transparent_58px)]" />
              {Array.from({ length: packageCount }).map((_, index) => (
                <div
                  key={`package-${index}`}
                  className="flow-package absolute top-1/2 z-10 h-9 w-12 -translate-y-1/2 rounded-md border border-accent/25 bg-accent/95 shadow-[0_8px_20px_-12px_rgba(255,87,34,0.9)]"
                  style={{
                    animationDelay: `${index * 1.25}s`,
                    animationDuration: `${speedSeconds}s`,
                  }}
                >
                  <div className="absolute inset-x-2 top-1.5 h-1 rounded-full bg-accent-foreground/60" />
                  <div className="absolute bottom-1 left-2 right-2 h-2 rounded-sm bg-black/14" />
                </div>
              ))}
            </div>

            <div className="absolute left-[520px] top-[148px] z-20 flex items-end gap-10">
              {Array.from({ length: robotCount }).map((_, index) => (
                <div
                  key={`arm-${index}`}
                  className="flow-arm relative flex h-28 w-10 origin-bottom items-end justify-center"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <div className="absolute bottom-0 h-16 w-4 rounded-full bg-primary" />
                  <div className="absolute bottom-10 h-12 w-3 rounded-full bg-steel" />
                  <div className="absolute bottom-[70px] h-10 w-10 rounded-full border border-primary/20 bg-card shadow-sm">
                    <Bot className="m-2 h-6 w-6 text-accent" />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-6">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
                const offsetClass =
                  index % 2 === 0 ? "self-start" : "mt-28 self-end";

                return (
                  <div key={stage.title} className={offsetClass}>
                    <div className="rounded-[28px] border border-border/80 bg-card/96 p-5 shadow-[0_22px_50px_-34px_rgba(48,56,65,0.34)]">
                      <div className="flex items-start justify-between gap-4">
                        <div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-steel">
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge variant={stage.tone}>{stage.metricLabel}</Badge>
                      </div>
                      <h3 className="mt-5 font-heading text-lg font-bold">{stage.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{stage.description}</p>
                      <div className="mt-5 rounded-xl border border-border/70 bg-secondary/35 p-3">
                        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                          Sinal em tempo real
                        </p>
                        <p className="mt-2 font-heading text-lg font-bold">{stageMetrics[index]}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="absolute left-[85px] top-[188px] z-10 flex items-center gap-3 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-sm">
              <div className="rounded-full bg-secondary p-3 text-steel">
                <PackageOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Entrada manual
                </p>
                <p className="font-heading text-lg font-bold">{formatNumber(manualOrders)}</p>
              </div>
            </div>

            <div className="absolute right-[30px] top-[186px] z-10 flex items-center gap-4 rounded-[28px] border border-border/80 bg-card px-5 py-4 shadow-[0_16px_36px_-26px_rgba(48,56,65,0.34)]">
              <div className="rounded-full bg-accent/12 p-3 text-accent">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Docas ativas
                </p>
                <p className="font-heading text-lg font-bold">{activeTruckLoads}</p>
              </div>
              <div className="flow-signal flex h-12 w-12 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                <Warehouse className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-border/70 bg-secondary/35 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/12 p-2 text-primary">
                <CircleGauge className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Ritmo ilustrado
                </p>
                <p className="font-heading text-lg font-bold">
                  {speedSeconds.toFixed(1)}s por ciclo visual
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/70 bg-secondary/35 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/12 p-2 text-primary">
                <Boxes className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Pacotes visíveis
                </p>
                <p className="font-heading text-lg font-bold">{packageCount} blocos em trânsito</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/70 bg-secondary/35 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/12 p-2 text-primary">
                <PackageCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Leitura do board
                </p>
                <p className="font-heading text-lg font-bold">
                  Sem impacto em economia ou produção
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
