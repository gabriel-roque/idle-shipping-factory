import {
  Cable,
  Factory,
  PackagePlus,
  Truck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { UpgradeDefinition, UpgradeId } from "@/features/game/types";

export const QUICK_UPGRADE_IDS: UpgradeId[] = ["worker", "conveyor", "truck"];
export const MAX_LOGS = 8;
export const MAX_OFFLINE_MS = 8 * 60 * 60 * 1000;
export const TICK_MS = 1000;

export const upgradeIconMap: Record<UpgradeId, LucideIcon> = {
  worker: UserRound,
  conveyor: Cable,
  truck: Truck,
  fastPackaging: PackagePlus,
};

export const upgradeDefinitions: Record<UpgradeId, UpgradeDefinition> = {
  worker: {
    id: "worker",
    name: "Operador de Pátio",
    description: "Coordena entregas repetitivas e mantém a linha rodando sem clique manual.",
    baseCost: 25,
    effectType: "perSecond",
    effectValue: 1,
    icon: UserRound,
  },
  conveyor: {
    id: "conveyor",
    name: "Esteira Inteligente",
    description: "Empurra o fluxo do galpão e acelera a saída de pacotes na doca.",
    baseCost: 100,
    effectType: "perSecond",
    effectValue: 3,
    icon: Factory,
  },
  truck: {
    id: "truck",
    name: "Caminhão de Rota",
    description: "Abre uma nova frente logística e aumenta muito a entrega automática.",
    baseCost: 350,
    effectType: "perSecond",
    effectValue: 10,
    icon: Truck,
  },
  fastPackaging: {
    id: "fastPackaging",
    name: "Embalagem Rápida",
    description: "Refina o preparo manual e adiciona mais pedidos por clique.",
    baseCost: 50,
    effectType: "perClick",
    effectValue: 1,
    icon: PackagePlus,
  },
};
