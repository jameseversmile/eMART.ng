import { ButtonHTMLAttributes, memo } from "react";
import clsx from "clsx";

type ButtonMode = "white" | "brown" | "transparent";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  mode: ButtonMode;
  text?: string;
  children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ mode, text, children, className, ...props }) => {
  const baseClasses =
    "w-full h-12 flex items-center justify-center text-center text-xl max-md:text-base font-normal tracking-[0.6px] leading-[72px] transition-colors duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

  const modeClasses = {
    white: "bg-white text-black border border-gray-400",
    brown: "bg-secondaryBrown text-white",
    transparent: "bg-transparent text-white border-2 border-white",
  };

  return (
    <button
      {...props}
      className={clsx(baseClasses, modeClasses[mode], className)}
    >
      {children ?? text}
    </button>
  );
};

export default memo(Button);
