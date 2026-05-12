/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * EPIC 1 — Story 1.3: Button Component
 * Variants: primary, ghost, outline, danger
 * Renders as <button> or <a> via polymorphic `as` prop
 */
import { forwardRef } from "react";

type ButtonVariant = "primary" | "ghost" | "outline" | "amber";
type ButtonSize    = "xs" | "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?:   ButtonVariant;
  size?:      ButtonSize;
  loading?:   boolean;
  icon?:      React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  children?:  React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: "button";
    href?: never;
  };

type ButtonAsAnchor = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    as: "a";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const BASE =
  "relative inline-flex items-center justify-center gap-2  font-medium rounded-full transition-all select-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-bb-forest overflow-hidden";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-bb-forest text-bb-mint hover:bg-bb-deep-forest active:scale-[0.97] shadow-sm hover:shadow-glow",
  ghost:
    "bg-transparent text-bb-fern border border-bb-dark-border hover:border-bb-fern hover:bg-bb-dark-surface active:scale-[0.97]",
  outline:
    "bg-transparent text-bb-mint border border-bb-mint/30 hover:border-bb-mint hover:bg-bb-mint/5 active:scale-[0.97]",
  amber:
    "bg-bb-amber text-bb-dark-bg hover:opacity-90 active:scale-[0.97]",
};

const SIZES: Record<ButtonSize, string> = {
  xs: "text-[11px] px-3 py-1.5",
  sm: "text-xs px-4 py-2",
  md: "text-sm px-6 py-3",
  lg: "text-base px-8 py-4",
};

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant  = "primary",
      size     = "md",
      loading  = false,
      icon,
      iconRight,
      className,
      children,
      ...rest
    } = props;

    const classes = cn(BASE, VARIANTS[variant], SIZES[size], loading && "opacity-60 pointer-events-none", className);

    const inner = (
      <>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
          </span>
        )}
        <span className={cn("flex items-center gap-2", loading && "opacity-0")}>
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
          {iconRight && <span className="shrink-0">{iconRight}</span>}
        </span>
      </>
    );

    if (props.as === "a") {
      const { as: _as, ...anchorRest } = rest as ButtonAsAnchor;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...anchorRest}
        >
          {inner}
        </a>
      );
    }

    const { as: _as, href: _href, ...buttonRest } = rest as ButtonAsButton & { href?: never };
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={loading || buttonRest.disabled}
        {...buttonRest}
      >
        {inner}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
