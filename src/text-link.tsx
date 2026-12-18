import type { AnchorHTMLAttributes, ReactNode } from "react";

type TextLinkAsHref = {
  href: string;
  link?: undefined;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

type TextLinkAsNode = {
  link: ReactNode;
  href?: undefined;
  children?: ReactNode;
};

export type TextLinkProps = TextLinkAsHref | TextLinkAsNode;

export function TextLink(props: TextLinkProps) {
  if ("link" in props && props.link) {
    return <span className="ui-text-link">{props.link}</span>;
  }

  const hrefProps = props as TextLinkAsHref;
  const { href, children, className, ...rest } = hrefProps;
  return (
    <a href={href} className={["ui-text-link", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </a>
  );
}
