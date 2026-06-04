import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { MenuButton } from "./SideMenu";

interface PageHeaderProps {
  title?: string;
  back?: string;
  menu?: boolean;
  right?: ReactNode;
}

export function PageHeader({ title, back, menu, right }: PageHeaderProps) {
  return (
    <header className="flex items-center justify-between px-5 pt-6 pb-3">
      <div className="flex items-center gap-3">
        {back ? (
          <Link
            to={back}
            aria-label="Back"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-card text-navy shadow-soft"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
        ) : menu ? (
          <MenuButton />
        ) : null}
        {title && (
          <h1 className="font-display text-xl font-semibold text-navy">{title}</h1>
        )}
      </div>
      <div className="flex items-center gap-2">{right}</div>
    </header>
  );
}
