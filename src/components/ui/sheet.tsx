import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SheetProps {
  children: React.ReactNode;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  title: string;
}

export function Sheet({ children, onOpenChange, open, title }: SheetProps) {
  if (!open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end bg-steel/44 backdrop-blur-sm">
      <button
        aria-label="Fechar menu"
        className="absolute inset-0 cursor-default"
        onClick={() => onOpenChange(false)}
        type="button"
      />
      <div
        className={cn(
          "relative flex h-full w-[88vw] max-w-sm flex-col border-l border-border bg-card p-6 shadow-2xl",
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted-foreground">
              Navegação
            </p>
            <h2 className="font-heading text-lg font-semibold">{title}</h2>
          </div>
          <button
            aria-label="Fechar painel"
            className="rounded-full border border-border p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
