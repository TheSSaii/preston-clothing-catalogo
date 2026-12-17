import { garmentsLabel } from "../lib/format";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";

interface WhatsAppBarProps {
  bagCount: number;
  href: string;
}

export function WhatsAppBar({ bagCount, href }: WhatsAppBarProps) {
  return (
    <div className="wa-bar" role="region" aria-label="Consulta por WhatsApp">
      <div className="wa-bar-fade" aria-hidden="true" />
      <div className="wa-bar-inner">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`wa-cta${bagCount > 0 ? " has-items" : ""}`}
        >
          <span className="wa-icon" aria-hidden="true">
            <WhatsAppIcon className="h-[22px] w-[22px]" />
          </span>
          <span className="wa-label">
            Consultar disponibilidad por WhatsApp{" "}
            <span className="wa-count">({garmentsLabel(bagCount)})</span>
          </span>
          <span className="wa-arrow" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>
      </div>
    </div>
  );
}
