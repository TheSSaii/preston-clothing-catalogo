import { ArrowUp, ShieldIcon, Sparkle } from "./Icons";

const STEPS = [
  {
    number: "01",
    title: "Elige tus prendas",
    text: "Recorre el drop y suma todo lo que te interese. Puedes combinar prendas, tallas y cantidades en una misma bolsa.",
  },
  {
    number: "02",
    title: "Revisa tu consulta",
    text: "Abre la bolsa, ajusta tallas o cantidades y mira el valor estimado. Tu selección queda guardada en este dispositivo.",
  },
  {
    number: "03",
    title: "Envía por WhatsApp",
    text: "Toca el botón flotante: abrimos el chat con tu lista, referencias y links a las fotos. Allí confirmamos disponibilidad y entrega o recogida.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="how" aria-labelledby="how-title">
      <div className="shell">
        <div className="how-head" data-reveal>
          <div>
            <p className="eyebrow eyebrow-dark">
              <span className="eyebrow-num">02</span>
              <span>Cómo funciona</span>
            </p>
            <h2 id="how-title" className="section-title section-title-dark">
              Del catálogo <br />
              <em>a tu chat.</em>
            </h2>
          </div>

          <div className="how-intro">
            <p className="how-lead">
              Tres pasos, cero vueltas. Aquí no llenas formularios ni pagas por adelantado:
              tú armas la lista y nosotros te confirmamos todo por WhatsApp.
            </p>
            <p className="how-note">
              <Sparkle className="h-3 w-3" />
              Así de directo.
            </p>
          </div>
        </div>

        <ol className="how-steps" data-reveal>
          {STEPS.map((step) => (
            <li key={step.number} className="how-step">
              <div className="how-step-top">
                <span className="step-num" aria-hidden="true">
                  {step.number}
                </span>
                <Sparkle className="step-star h-4 w-4" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="how-foot" data-reveal>
          <p>
            <ShieldIcon className="h-[18px] w-[18px] shrink-0" />
            <span>
              Sin cuentas, sin pasarelas de pago y sin datos bancarios. La compra se
              coordina directamente con la tienda.
            </span>
          </p>
          <a href="#catalogo" className="btn btn-dark">
            Ir al catálogo
            <ArrowUp className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </section>
  );
}
