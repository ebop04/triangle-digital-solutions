import type { ReactNode } from "react";

export interface PageLayoutProps {
  children: ReactNode;
}

/**
 * Secondary pages share the header, footer, and language transition from the
 * root layout so those components stay mounted across navigations.
 */
export function PageLayout({ children }: PageLayoutProps) {
  return <>{children}</>;
}
