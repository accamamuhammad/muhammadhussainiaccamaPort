import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 border text-[11px] px-2.5 py-1.5 font-mono transition-colors",
  {
    variants: {
      variant: {
        default: "border-line text-ink before:content-[''] before:size-1.5 before:bg-cyan",
        pixel:
          "font-pixel text-[9px] px-2.5 py-2 bg-cyan-dim border-cyan text-cyan tracking-wide",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
