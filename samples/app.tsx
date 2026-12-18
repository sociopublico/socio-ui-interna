import { useEffect, useState } from "react";
import {
  Button,
  Chip,
  Empty,
  Field,
  Notice,
  PageHeader,
  Pager,
  Tabs,
  TextLink,
  controlClassName,
} from "../src/index";

const neutrals = [
  ["blanco", "--blanco"],
  ["gris claro", "--gris-claro"],
  ["casi negro", "--casi-negro"],
  ["gris oscuro", "--gris-oscuro"],
] as const;

const accents = [
  ["verde frío", "--verde-frio", "--verde-frio-claro"],
  ["azul", "--azul", "--azul-claro"],
  ["amarillo", "--amarillo", "--amarillo-claro"],
  ["naranja", "--naranja", "--naranja-claro"],
  ["rosa", "--rosa", "--rosa-claro"],
  ["violeta", "--violeta", "--violeta-claro"],
  ["verde cálido", "--verde-calido", "--verde-calido-claro"],
] as const;

const functional = [
  ["texto secundario", "--texto-secundario"],
  ["resaltador", "--resaltador"],
  ["info", "--feedback-info"],
  ["ok", "--feedback-ok"],
  ["aviso", "--feedback-aviso"],
  ["error", "--feedback-error"],
] as const;

function hexOf(token: string) {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  document.body.appendChild(probe);
  const rgb = getComputedStyle(probe).color;
  probe.remove();
  const parts = rgb.match(/\d+/g);
  if (!parts) {
    return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  }
  return `#${parts
    .slice(0, 3)
    .map((n) => Number(n).toString(16).padStart(2, "0"))
    .join("")}`;
}

function SwatchCard({ name, token }: { name: string; token: string }) {
  const [hex, setHex] = useState("");
  useEffect(() => {
    setHex(hexOf(token));
  }, [token]);

  return (
    <div className="swatch-card">
      <div className="swatch" style={{ background: `var(${token})` }} />
      <p className="tipo-etiqueta swatch-name">{name}</p>
      <p className="tipo-dato swatch-hex">{hex}</p>
    </div>
  );
}

function SwatchPair({
  name,
  saturated,
  light,
}: {
  name: string;
  saturated: string;
  light: string;
}) {
  const [hex, setHex] = useState("");
  useEffect(() => {
    setHex(`${hexOf(saturated)} · ${hexOf(light)}`);
  }, [saturated, light]);

  return (
    <div className="swatch-card">
      <div className="swatch-pair">
        <div className="swatch" style={{ background: `var(${saturated})` }} />
        <div className="swatch" style={{ background: `var(${light})` }} />
      </div>
      <p className="tipo-etiqueta swatch-name">{name}</p>
      <p className="tipo-dato swatch-hex">{hex}</p>
    </div>
  );
}

export function App() {
  const [tab, setTab] = useState("one");
  const [page, setPage] = useState(0);
  const pageSize = 10;
  const count = 25;
  const from = page * pageSize + 1;
  const to = Math.min(count, (page + 1) * pageSize);

  return (
    <main>
      <header>
        <h1 className="tipo-titulo">Muestras de UI interna</h1>
        <p className="tipo-bajada">Datos fijos. Esta página no abre SMS ni el CRM.</p>
      </header>

      <section>
        <h2 className="tipo-subtitulo">Paleta</h2>
        <p className="tipo-ui">
          Los valores salen de <span className="tipo-dato">tokens.css</span>.
        </p>
        <h3 className="tipo-ui-fuerte">Neutros</h3>
        <div className="palette">
          {neutrals.map(([name, token]) => (
            <SwatchCard key={token} name={name} token={token} />
          ))}
        </div>
        <h3 className="tipo-ui-fuerte section-gap">Acentos</h3>
        <p className="tipo-ui">Saturado a la izquierda, claro a la derecha. El saturado no lleva texto.</p>
        <div className="palette">
          {accents.map(([name, saturated, light]) => (
            <SwatchPair key={saturated} name={name} saturated={saturated} light={light} />
          ))}
        </div>
        <h3 className="tipo-ui-fuerte section-gap">Uso funcional</h3>
        <div className="palette">
          {functional.map(([name, token]) => (
            <SwatchCard key={token} name={name} token={token} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="tipo-subtitulo">Tipo</h2>
        <p className="tipo-titulo">Título</p>
        <p className="tipo-subtitulo">Subtítulo</p>
        <p className="tipo-bajada">Bajada</p>
        <p className="tipo-ui">Interfaz</p>
        <p className="tipo-ui-fuerte">Interfaz fuerte</p>
        <p className="tipo-parrafo">Párrafo en STIX Two Text para lectura sostenida de una descripción de muestra.</p>
        <p className="tipo-dato">dato 14</p>
        <p className="tipo-etiqueta">etiqueta</p>
      </section>

      <section>
        <h2 className="tipo-subtitulo">Button</h2>
        <div className="row">
          <Button>Primario</Button>
          <Button variant="secondary">Secundario</Button>
          <Button variant="danger">Peligro</Button>
          <Button href="#button">Como enlace</Button>
          <Button disabled>Deshabilitado</Button>
          <Button loading>Cargando</Button>
        </div>
        <p className="tipo-ui">Hover, foco y active se prueban con el puntero y el teclado. El radio es recto y no hay sombra.</p>
      </section>

      <section>
        <h2 className="tipo-subtitulo">TextLink</h2>
        <p className="tipo-ui">
          <TextLink href="#textlink">Enlace de texto</TextLink>
        </p>
      </section>

      <section>
        <h2 className="tipo-subtitulo">Field</h2>
        <div className="stack">
          <Field label="Nombre">
            <input className={controlClassName} placeholder="Placeholder" />
          </Field>
          <Field label="Con valor" hint="La ayuda queda en texto secundario.">
            <input className={controlClassName} defaultValue="Alpha" />
          </Field>
          <Field label="Con error" error="Este valor es obligatorio.">
            <input className={controlClassName} defaultValue="Mal" />
          </Field>
          <Field label="Deshabilitado">
            <input className={controlClassName} defaultValue="Apagado" disabled />
          </Field>
        </div>
      </section>

      <section>
        <h2 className="tipo-subtitulo">Notice</h2>
        <div className="stack">
          <Notice tone="info" label="Info">
            Dato de contexto.
          </Notice>
          <Notice tone="ok" label="Ok">
            Guardado.
          </Notice>
          <Notice tone="aviso" label="Aviso">
            Revisar este dato.
          </Notice>
          <Notice tone="error" label="Error">
            No se pudo guardar.
          </Notice>
        </div>
      </section>

      <section>
        <h2 className="tipo-subtitulo">Empty y carga</h2>
        <Empty title="No hay filas" detail="Cuando existan, aparecen acá." />
        <div className="ui-carga section-gap" aria-hidden="true" />
      </section>

      <section>
        <h2 className="tipo-subtitulo">Chip</h2>
        <div className="row">
          <Chip>Neutral</Chip>
          <Chip tone="muted">Gris</Chip>
          <Chip tone="info">Info</Chip>
          <Chip tone="ok">Ok</Chip>
          <Chip tone="aviso">Aviso</Chip>
          <Chip tone="error">Error</Chip>
          <Chip tone="violet" node>
            Violeta
          </Chip>
        </div>
        <p className="tipo-ui">El violeta saturado no lleva texto. El amarillo entra como relleno de aviso.</p>
      </section>

      <section>
        <h2 className="tipo-subtitulo">Tabs</h2>
        <Tabs
          label="Muestra de pestañas"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "one", label: "Uno" },
            { id: "two", label: "Dos" },
            { id: "off", label: "Apagada", disabled: true },
          ]}
        />
        <p className="tipo-ui">{tab === "two" ? "Panel dos." : "Panel uno."}</p>
      </section>

      <section>
        <h2 className="tipo-subtitulo">PageHeader</h2>
        <PageHeader
          title="Título de página"
          description="Bajada de muestra, sin ruta de aplicación."
          action={<Button href="#pageheader">Nueva</Button>}
        />
      </section>

      <section>
        <h2 className="tipo-subtitulo">Pager</h2>
        <Pager
          page={page}
          count={count}
          pageSize={pageSize}
          onPage={setPage}
          previousLabel="Anterior"
          nextLabel="Siguiente"
          status={`${from}–${to} de ${count}`}
        />
      </section>
    </main>
  );
}
