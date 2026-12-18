import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger";

export function buttonClassName(variant: ButtonVariant = "primary", className?: string) {
  return ["ui-button", `ui-button-${variant}`, className].filter(Boolean).join(" ");
}

type Common = {
  children?: ReactNode;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
  className?: string;
};

type ButtonAsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children" | "disabled"> & {
    href?: undefined;
    link?: undefined;
    children: ReactNode;
  };

type ButtonAsHref = Common & {
  href: string;
  link?: undefined;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  type?: never;
};

type ButtonAsNode = Common & {
  link: ReactNode;
  href?: undefined;
  onClick?: never;
  type?: never;
};

export type ButtonProps = ButtonAsButton | ButtonAsHref | ButtonAsNode;

export function Button(props: ButtonProps) {
  const { variant = "primary", disabled, loading, label, className } = props;
  const off = Boolean(disabled || loading);
  const look = buttonClassName(variant, className);

  if ("link" in props && props.link) {
    return (
      <span className="ui-button-host" aria-disabled={off || undefined}>
        {props.link}
      </span>
    );
  }

  if ("href" in props && props.href && !off) {
    return (
      <a href={props.href} className={look} aria-label={label} onClick={props.onClick}>
        {props.children}
      </a>
    );
  }

  if ("href" in props && props.href && off) {
    return (
      <span className={look} aria-disabled="true" aria-label={label}>
        {props.children}
      </span>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      disabled={off}
      aria-busy={loading || undefined}
      aria-label={label}
      onClick={buttonProps.onClick}
      className={look}
      name={buttonProps.name}
      value={buttonProps.value}
      form={buttonProps.form}
    >
      {buttonProps.children}
    </button>
  );
}
