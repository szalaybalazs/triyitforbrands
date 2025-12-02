import type { FC, ReactNode } from "react";
import { tv } from "tailwind-variants";
import { cn } from "@/app/cn";

export type eAppearance =
  | "primary"
  | "secondary"
  | "link"
  | "dark"
  | "ghost"
  | "white";
export type eIntent = "regular" | "danger";
export type eSize = "regular" | "small";

const button = tv({
  base: "rounded-md relative flex items-center justify-center gap-2 text-sm font-medium transition-all ring-offset-color-inherit select-none",
  variants: {
    size: {
      regular: "px-5 h-10",
      small: "px-3 h-8",
    },

    appearance: {
      white:
        "bg-white text-navy-500 px-5 disabled:bg-opacity-40 hover:bg-opacity-90 active:bg-opacity-80 focus:ring-2 focus:ring-white focus:ring-offset-2 outline-none",
      primary:
        "bg-brand-500 text-white px-5 disabled:bg-brand-200 hover:bg-brand-600 active:bg-brand-700 focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 outline-none",
      secondary:
        "bg-white px-5 border border-2 border-gray-200 text-gray-700 disabled:bg-gray-100 disabled:text-gray-500 disabled:border-transparent hover:bg-gray-100 active:bg-gray-200/60 focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 outline-none focus:border-gray-300",
      link: "hover:underline h-fit p-1",
      dark: "bg-navy-500 px-5 text-white disabled:bg-navy-200 disabled:opacity-40 hover:bg-navy-600 active:bg-navy-700 focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 outline-none",
      ghost:
        "bg-transparent px-5 text-gray-700 disabled:text-gray-500 hover:bg-gray-100 active:bg-gray-200/60 focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 outline-none",
    },
    intent: {
      danger: "",
      regular: "",
    },
  },
  compoundVariants: [
    {
      appearance: "primary",
      intent: "danger",
      className:
        "bg-coral-500 hover:bg-coral-600 active:bg-coral-700 focus:ring-coral-500 text-white disabled:bg-coral-200",
    },
    {
      appearance: "link",
      intent: "danger",
      className:
        "text-coral-500 hover:text-coral-600 active:text-coral-700 focus:ring-coral-500 disabled:text-coral-200",
    },
    {
      appearance: "secondary",
      intent: "danger",
      className:
        "text-coral-500 hover:text-coral-600 active:text-coral-700 focus:ring-coral-500 disabled:text-coral-200 border-coral-500/20 hover:bg-coral-500/5 active:bg-coral-500/20 focus:border-coral-500",
    },
    {
      appearance: "ghost",
      intent: "danger",
      className:
        "text-coral-500 hover:text-coral-600 active:text-coral-700 focus:ring-coral-500 disabled:text-coral-200 border-coral-500/20 hover:bg-coral-500/5 active:bg-coral-500/20 focus:border-coral-500",
    },
    {
      appearance: "link",
      size: "small",
      className: "h-fit px-none",
    },
    {
      appearance: "link",
      size: "regular",
      className: "h-fit px-none",
    },
  ],
});

interface iButtonProps {
  children: ReactNode;
  appearance?: eAppearance;
  intent?: eIntent;
  size?: eSize;
  onClick?: (e: any) => void;
  loading?: boolean;
  type?: "submit" | "button";
  disabled?: boolean;
  autoFocus?: boolean;
  mobileIcon?: boolean;
  tabIndex?: number;
  className?: string;
  hideLabelOnMobile?: boolean;
}

const Button: FC<iButtonProps> = ({
  children,
  onClick,
  appearance = "secondary",
  intent,
  size = "regular",
  loading,
  type,
  disabled,
  autoFocus,
  tabIndex,
  className,
  hideLabelOnMobile,
}) => {
  return (
    <button
      type={type}
      // biome-ignore lint/a11y/noAutofocus: <explanation>
      autoFocus={autoFocus}
      tabIndex={tabIndex}
      className={cn(
        button({ appearance, intent, size }),
        "disabled:cursor-not-allowed select-none",
        loading && "cursor-wait",
        hideLabelOnMobile && "px-0 sm:px-3 aspect-square sm:aspect-[unset]",
        className,
      )}
      disabled={disabled}
      onClick={onClick}
    >
      <span
        className={cn(
          "flex-1 whitespace-nowrap",
          hideLabelOnMobile && "hidden sm:block",
        )}
      >
        {children}
      </span>
    </button>
  );
};

export default Button;
