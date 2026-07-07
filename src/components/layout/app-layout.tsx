import { useState } from "react";
import {
  BarChart3,
  Factory,
  Home,
  Menu,
  PackageSearch,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAppSelector } from "@/app/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet } from "@/components/ui/sheet";
import { selectOrders } from "@/features/game";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

const navItems: Array<{ href: string; icon: LucideIcon; label: string }> = [
  { href: "/", icon: Home, label: "Dashboard" },
  { href: "/flow", icon: Workflow, label: "Fluxo" },
  { href: "/upgrades", icon: PackageSearch, label: "Upgrades" },
  { href: "/statistics", icon: BarChart3, label: "Estatísticas" },
];

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-2 md:flex-row md:items-center">
      {navItems.map((item) => (
        <NavLink
          key={item.href}
          className={({ isActive }) =>
            cn(
              "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-primary/12 hover:text-foreground",
              isActive && "bg-steel text-background shadow-sm hover:bg-steel hover:text-background",
            )
          }
          onClick={onNavigate}
          to={item.href}
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const orders = useAppSelector(selectOrders);

  return (
    <div className="min-h-screen">
      <div className="sticky top-4 z-30 px-4 md:px-6">
        <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-border/80 bg-background/88 px-4 py-4 shadow-[0_18px_42px_-30px_rgba(48,56,65,0.3)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-primary/30 bg-primary/18 p-3 text-steel">
              <Factory className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-primary">
                Idle Shipping Factory
              </p>
              <h1 className="font-heading text-lg font-bold">Centro de Operações</h1>
            </div>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <Navigation />
            <Separator className="mx-1 h-10" orientation="vertical" />
            <Badge className="rounded-full px-4 py-2 text-sm" variant="secondary">
              Saldo: {formatNumber(orders)} pedidos
            </Badge>
          </div>
          <Button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            size="icon"
            variant="outline"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </header>
      </div>
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>
      <Sheet onOpenChange={setMobileOpen} open={mobileOpen} title="Painel do jogo">
        <div className="space-y-4">
          <Badge className="rounded-full px-4 py-2 text-sm" variant="secondary">
            Saldo: {formatNumber(orders)} pedidos
          </Badge>
          <Navigation onNavigate={() => setMobileOpen(false)} />
        </div>
      </Sheet>
    </div>
  );
}
