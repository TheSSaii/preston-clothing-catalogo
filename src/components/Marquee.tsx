import { Fragment } from "react";
import { Sparkle } from "./Icons";

const WORDS = [
  "Streetwear sin filtro",
  "Nuevo drop disponible",
  "Consulta por WhatsApp",
  "Sin registro",
  "Preston Clothing",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {WORDS.map((word) => (
              <Fragment key={word}>
                <span>{word}</span>
                <Sparkle className="h-3 w-3 shrink-0" />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
