import type { ComponentProps } from "react";
import "./Button.scss";

type ButtonProps = ComponentProps<"button">;

export default function Button({
  children,
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={`button ${className}`} {...rest}>
      {children}
    </button>
  );
}
