import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightOutline18 } from "./icons";

/* ------------------------------------------------------------------ */
/* Route transitions: links ask the Layout to wipe the curtain first.   */
/* ------------------------------------------------------------------ */

export const TransitionContext = createContext<(to: string) => void>(() => {});
export const useGo = () => useContext(TransitionContext);

type TLinkProps = Omit<ComponentProps<typeof Link>, "to"> & { to: string };

export function TLink({ to, onClick, ...rest }: TLinkProps) {
  const go = useGo();
  return (
    <Link
      to={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        if (to.startsWith("#") || to.startsWith("http") || to.startsWith("tel:") || to.startsWith("mailto:")) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "dark" | "ghost" | "light";

const variants: Record<Variant, { btn: string; circle: string }> = {
  primary: { btn: "bg-lime text-ink", circle: "bg-ink text-lime" },
  dark: { btn: "bg-ink text-white", circle: "bg-lime text-ink" },
  light: { btn: "bg-white text-ink", circle: "bg-lime text-ink" },
  ghost: { btn: "border-2 border-white/40 text-white hover:border-white hover:bg-white/10", circle: "" },
};

function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function ArrowCircle({ className = "", size = 36 }: { className?: string; size?: number }) {
  return (
    <span
      className={`arrow-swap inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <ArrowUpRightOutline18 width={18} height={18} />
      <ArrowUpRightOutline18 width={18} height={18} />
    </span>
  );
}

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function Button({ children, to, href, variant = "primary", arrow = variant !== "ghost", className = "", type = "button", onClick, disabled }: ButtonProps) {
  const v = variants[variant];
  const cls = `group inline-flex h-[52px] shrink-0 items-center gap-4 rounded-full text-base font-semibold whitespace-nowrap transition-[background-color,border-color,opacity] duration-300 disabled:opacity-50 ${
    arrow ? "pr-2 pl-6" : "px-6"
  } ${v.btn} ${className}`;
  const inner = (
    <>
      <Roll>{children}</Roll>
      {arrow && <ArrowCircle className={v.circle} />}
    </>
  );
  if (to)
    return (
      <TLink to={to} className={cls} data-magnetic="0.25">
        {inner}
      </TLink>
    );
  if (href)
    return (
      <a href={href} className={cls} data-magnetic="0.25">
        {inner}
      </a>
    );
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} data-magnetic="0.25">
      {inner}
    </button>
  );
}

type IconBtnTone = "sand" | "ink" | "white" | "lime" | "outline";
const iconTones: Record<IconBtnTone, string> = {
  sand: "bg-sand text-ink hover:bg-line",
  ink: "bg-ink text-lime hover:bg-forest",
  white: "bg-white text-ink",
  lime: "bg-lime text-ink",
  outline: "border-2 border-white/16 text-white hover:border-lime hover:text-lime",
};

export function IconButton({
  children,
  label,
  tone = "sand",
  size = 52,
  onClick,
  href,
  disabled,
  className = "",
}: {
  children: ReactNode;
  label: string;
  tone?: IconBtnTone;
  size?: number;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  className?: string;
}) {
  const cls = `inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,border-color,opacity,scale] duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-35 ${iconTones[tone]} ${className}`;
  if (href)
    return (
      <a href={href} aria-label={label} className={cls} style={{ width: size, height: size }} target="_blank" rel="noreferrer noopener">
        {children}
      </a>
    );
  return (
    <button type="button" aria-label={label} className={cls} style={{ width: size, height: size }} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Text bits                                                           */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, tone = "dark", className = "" }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  const color = tone === "dark" ? "text-forest" : "text-lime";
  return (
    <p className={`t-eyebrow flex items-center gap-2.5 ${color} ${className}`} data-reveal>
      <span className="size-2 rounded-full bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Two-tone display heading: `accent` is rendered in the section's accent colour. */
export function Heading({
  lead,
  accent,
  tail,
  accentClass = "text-forest",
  className = "",
  as: Tag = "h2",
}: {
  lead: string;
  accent?: string;
  tail?: string;
  accentClass?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Tag className={`t-h2 ${className}`} data-split>
      {lead}
      {accent && (
        <>
          {" "}
          <span className={accentClass}>{accent}</span>
        </>
      )}
      {tail && <> {tail}</>}
    </Tag>
  );
}
