import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo, ThemeSelect, buttonClasses } from "@/components/design-system";
import { CurvasDeNivel } from "@/components/landing/curvas-de-nivel";
import {
  IlusAsentamientos,
  IlusCalculo,
  IlusCaptura,
  IlusExcel,
  IlusInforme,
  IlusNivelacion,
  IlusPoligonal,
  IlusValidacion,
} from "@/components/landing/ilustraciones";
import { PantallaPoligonal } from "@/components/landing/pantalla-poligonal";
import { TelefonoAsentamientos } from "@/components/landing/telefono-asentamientos";
import { asentamientosEjemplo } from "@/lib/landing/asentamientos-ejemplo";
import { poligonalEjemplo } from "@/lib/landing/poligonal-ejemplo";
import { readThemeChoice } from "@/lib/theme-server";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = {
  title: "TopoField — poligonales, nivelación y control de asentamientos",
  description:
    "Capture en campo, calcule en vivo y entregue un informe por proceso en PDF y en Excel con fórmulas. Poligonales, nivelaciones y control de asentamientos en un solo lugar.",
};

const ANCHO = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const ENLACE =
  "font-medium text-ink underline decoration-mira-strong underline-offset-2";

/** La etiqueta técnica de cada sección: su número y su tema, con una regla. */
function Etiqueta({ n, children }: { n: number; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs text-ink-2">
      <span>[{String(n).padStart(2, "0")}/04]</span>
      <span aria-hidden="true" className="text-ink-3">—</span>
      <span>{children}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-rule" />
    </p>
  );
}

/** Una función de un módulo, con el cuadro «mira» de la marca. */
function Item({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-mira-strong" />
      <span>{children}</span>
    </li>
  );
}

const PASOS = [
  {
    n: "001",
    titulo: "Captura como en la libreta",
    texto:
      "Ángulos por estación y armadas de nivel en ventanas cortas, pensadas para el teléfono. Cada lectura se revisa al escribirla y se guarda sola.",
    ilustracion: <IlusCaptura />,
  },
  {
    n: "002",
    titulo: "Ajuste y compensación en vivo",
    texto:
      "Cada cambio recalcula el cierre, el ajuste y el orden de precisión alcanzado, y se propaga a todo lo que depende de él. Nada queda desactualizado.",
    ilustracion: <IlusCalculo />,
  },
  {
    n: "003",
    titulo: "Un informe por proceso",
    texto:
      "Un PDF listo para entregar y un Excel en el que cada celda calculada lleva su fórmula. Sin copiar resultados a mano.",
    ilustracion: <IlusInforme />,
  },
];

const MODULOS = [
  {
    titulo: "Poligonales",
    texto: "Cerradas y abiertas, amarradas a sus puntos de control.",
    ilustracion: <IlusPoligonal />,
    funciones: [
      "Brújula, Tránsito, Crandall y mínimos cuadrados",
      "El orden de precisión se detecta al calcular",
      "Elipse de error al 95 % en cada punto",
      "Georreferenciación desde dos puntos conocidos",
    ],
  },
  {
    titulo: "Nivelación",
    texto: "Ida y vuelta, armada por armada, con el perfil a la vista.",
    ilustracion: <IlusNivelacion />,
    funciones: [
      "Libreta por armadas o importada de un nivel digital",
      "Control ida y vuelta por puntos homólogos",
      "Compensación proporcional a la distancia",
      "Visuales equilibradas según el orden",
    ],
  },
  {
    titulo: "Control de asentamientos",
    texto: "Visitas sucesivas sobre los puntos de control de una estructura.",
    ilustracion: <IlusAsentamientos />,
    funciones: [
      "Cada visita sale de los BM del lugar",
      "Acumulado, parcial y velocidad por punto",
      "Semáforo con umbrales por tipo de estructura",
      "Aviso de lecturas fuera de tendencia",
    ],
  },
];

const CAPAS = [
  {
    titulo: "Al capturar",
    texto:
      "Rangos de ángulos y lecturas, dispersión entre lecturas repetidas y visuales equilibradas en cada armada.",
  },
  {
    titulo: "Al cerrar",
    texto:
      "Los errores angular y lineal frente a las tolerancias de cada orden. El orden alcanzado se detecta: no hay que declararlo.",
  },
  {
    titulo: "En el seguimiento",
    texto:
      "Velocidades frente a los umbrales del lugar y lecturas que se salen de la tendencia, como aviso y sin bloquear el trabajo.",
  },
];

/**
 * La página de presentación (Fases 45 y 47). Solo la ve quien no tiene
 * sesión: con sesión, `proxy.ts` lleva `/` al dashboard antes de llegar aquí.
 *
 * Los dos dispositivos del hero no son capturas: son las pantallas de la
 * aplicación dibujadas en SVG con lo que calcula el motor, y las secciones
 * llevan ilustraciones con los tokens de la app.
 */
export default async function Home() {
  const theme = await readThemeChoice();
  const poligonal = poligonalEjemplo();
  const asentamientos = asentamientosEjemplo();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md">
        <div className={`${ANCHO} flex h-14 items-center gap-6`}>
          <Logo />
          <nav aria-label="Secciones" className="hidden flex-1 items-center gap-6 text-sm text-ink-2 md:flex">
            <a href="#flujo" className="hover:text-ink">Cómo funciona</a>
            <a href="#modulos" className="hover:text-ink">Módulos</a>
            <a href="#validacion" className="hover:text-ink">Validación</a>
            <a href="#informes" className="hover:text-ink">Informes</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeSelect initial={theme} />
            <Link href="/sign-in" className={buttonClasses({ variant: "ghost", size: "sm" })}>
              Iniciar sesión
            </Link>
            <Link
              href="/solicitar-invitacion"
              className={buttonClasses({ size: "sm", className: "hidden sm:inline-flex" })}
            >
              Solicitar invitación
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* --- El hero ------------------------------------------------------ */}
        <section className="relative overflow-hidden">
          <CurvasDeNivel className="opacity-50" />
          <div className={`${ANCHO} relative pt-14 sm:pt-20`}>
            <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end">
              <h1 className="text-[2.6rem] leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-[4.25rem]">
                La cartera de campo,
                <span className="my-2 block font-mono text-[0.5em] leading-tight font-medium tracking-normal whitespace-nowrap text-mira-strong">
                  [ calculada al escribirla ]
                </span>
                y el informe, listo.
              </h1>
              <div className="max-w-md">
                <p className="text-lg text-ink-2">
                  Poligonales, nivelaciones y control de asentamientos en un
                  solo lugar. TopoField valida cada lectura mientras la
                  captura, ajusta y compensa en vivo, y entrega un informe por
                  proceso en PDF y en Excel con fórmulas.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/solicitar-invitacion" className={buttonClasses({ size: "lg" })}>
                    Solicitar invitación
                  </Link>
                  <Link href="/sign-in" className={buttonClasses({ variant: "secondary", size: "lg" })}>
                    Iniciar sesión
                  </Link>
                </div>
                <p className="mt-3 text-sm text-ink-2">
                  ¿Ya tiene un código?{" "}
                  <Link href="/sign-up" className={ENLACE}>
                    Crear cuenta
                  </Link>
                </p>
              </div>
            </div>

            {/* Los dispositivos: el escritorio y, sobre su esquina, el teléfono. */}
            <div className="relative mt-14 pb-16 sm:mt-16 sm:pb-24">
              {poligonal && (
                <figure className="m-0 w-[88%] overflow-hidden rounded-xl border border-rule-strong bg-card shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] sm:w-[84%]">
                  <div className="flex h-8 items-center gap-2 border-b border-rule bg-sel px-3 sm:h-10 sm:px-4">
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="size-2.5 rounded-full bg-rule-strong" />
                      <span className="size-2.5 rounded-full bg-rule-strong" />
                      <span className="size-2.5 rounded-full bg-rule-strong" />
                    </span>
                    <span className="mx-auto hidden truncate rounded-md bg-card px-3 py-0.5 font-mono text-[11px] text-ink-2 sm:block">
                      topofield-app.vercel.app/projects/…/polygonal
                    </span>
                  </div>
                  <PantallaPoligonal poligonal={poligonal} />
                </figure>
              )}
              {asentamientos && (
                <figure className="absolute right-0 bottom-6 m-0 w-[34%] drop-shadow-[0_24px_40px_rgb(0_0_0/0.3)] sm:bottom-10 sm:w-[25%]">
                  <TelefonoAsentamientos datos={asentamientos} />
                </figure>
              )}
            </div>
          </div>
        </section>

        {/* --- La franja de la universidad ----------------------------------- */}
        <section aria-label="Universidad Distrital" className="border-y border-rule bg-card">
          <div className={`${ANCHO} flex items-center gap-4 py-6 sm:gap-6`}>
            <span
              role="img"
              aria-label="Escudo de la Universidad Distrital Francisco José de Caldas"
              className="escudo-ud h-14 shrink-0 sm:h-16"
            />
            <span aria-hidden="true" className="h-12 w-px shrink-0 bg-rule" />
            <p className="text-sm text-ink-2">
              Desarrollado como trabajo de grado en Ingeniería Topográfica
              <span className="block font-display text-lg font-semibold text-ink">
                Universidad Distrital Francisco José de Caldas
              </span>
              Facultad del Medio Ambiente y Recursos Naturales
            </p>
          </div>
        </section>

        {/* --- 01 · Del campo al informe ------------------------------------- */}
        <section id="flujo" className="scroll-mt-16">
          <div className={`${ANCHO} py-20 sm:py-24`}>
            <Etiqueta n={1}>Del campo al informe</Etiqueta>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-4xl leading-[1.08] font-semibold sm:text-5xl">
                <span className="text-ink-3">/ </span>Menos hojas de cálculo.
                <br />
                Más control en campo.<span className="text-ink-3"> /</span>
              </h2>
              <Link href="/solicitar-invitacion" className={buttonClasses({ className: "shrink-0" })}>
                Solicitar invitación
              </Link>
            </div>
            <ol className="mt-12 grid border-t border-l border-rule md:grid-cols-3">
              {PASOS.map((p) => (
                <li key={p.n} className="flex flex-col border-r border-b border-rule bg-card p-6">
                  <span className="self-end font-mono text-xs text-ink-3">{`// ${p.n}`}</span>
                  <div className="my-4 rounded-md bg-paper p-2">{p.ilustracion}</div>
                  <h3 className="text-xl font-semibold">{p.titulo}</h3>
                  <p className="mt-2 text-ink-2">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* --- 02 · Módulos -------------------------------------------------- */}
        <section id="modulos" className="scroll-mt-16 border-t border-rule bg-card">
          <div className={`${ANCHO} py-20 sm:py-24`}>
            <Etiqueta n={2}>Módulos</Etiqueta>
            <h2 className="mt-8 max-w-2xl text-4xl leading-[1.08] font-semibold sm:text-5xl">
              Tres trabajos de campo, un mismo flujo
            </h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {MODULOS.map((m) => (
                <article key={m.titulo} className="flex flex-col">
                  <div className="rounded-lg border border-rule bg-paper p-4">{m.ilustracion}</div>
                  <h3 className="mt-6 text-2xl font-semibold">{m.titulo}</h3>
                  <p className="mt-1 text-ink-2">{m.texto}</p>
                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-rule pt-5 text-[0.95rem]">
                    {m.funciones.map((f) => (
                      <Item key={f}>{f}</Item>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- 03 · Validación ----------------------------------------------- */}
        <section id="validacion" className="scroll-mt-16 border-t border-rule">
          <div className={`${ANCHO} py-20 sm:py-24`}>
            <Etiqueta n={3}>Validación en tiempo real</Etiqueta>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="text-4xl leading-[1.08] font-semibold sm:text-5xl">
                  Los errores se ven al escribirlos, no al entregar
                </h2>
                <dl className="mt-10 flex flex-col gap-6">
                  {CAPAS.map((c) => (
                    <div key={c.titulo} className="grid gap-1 border-l-2 border-mira-strong pl-5">
                      <dt className="font-display text-lg font-semibold">{c.titulo}</dt>
                      <dd className="text-ink-2">{c.texto}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="rounded-xl border border-rule bg-card p-3 sm:p-5">
                <IlusValidacion />
              </div>
            </div>
          </div>
        </section>

        {/* --- 04 · Informes ------------------------------------------------- */}
        <section id="informes" className="scroll-mt-16 border-t border-rule bg-card">
          <div className={`${ANCHO} py-20 sm:py-24`}>
            <Etiqueta n={4}>Informes</Etiqueta>
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
              <div className="order-2 rounded-xl border border-rule bg-paper p-3 sm:p-5 lg:order-1">
                <IlusExcel />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl leading-[1.08] font-semibold sm:text-5xl">
                  Informes que se pueden auditar
                </h2>
                <p className="mt-5 text-lg text-ink-2">
                  Cada proceso tiene su informe, compuesto con los datos del
                  momento. Quien lo recibe puede seguir el cálculo celda por
                  celda, sin pedirle a usted la hoja de trabajo.
                </p>
                <ul className="mt-8 flex flex-col gap-3">
                  <Item>PDF desde el navegador, con portada, datos y resultados</Item>
                  <Item>Excel con fórmulas vivas que siguen al motor de cálculo</Item>
                  <Item>Las fórmulas del ajuste escritas en notación matemática</Item>
                  <Item>Ángulos en grados, minutos y segundos; coordenadas a 3 decimales y cotas a 4</Item>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- El cierre ----------------------------------------------------- */}
        <section className="relative overflow-hidden bg-ink text-paper">
          <CurvasDeNivel className="opacity-25" />
          <div className={`${ANCHO} relative flex flex-col gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between`}>
            <div className="max-w-2xl">
              <h2 className="text-4xl leading-[1.08] font-semibold text-paper sm:text-5xl">
                Lleve su próxima cartera a TopoField.
              </h2>
              <p className="mt-4 text-lg text-paper/75">
                El acceso es por invitación: cuéntenos quién es y le
                enviaremos un código para crear su cuenta.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/solicitar-invitacion" className={buttonClasses({ size: "lg" })}>
                Solicitar invitación
              </Link>
              <Link
                href="/sign-in"
                className={cn(
                  buttonClasses({ variant: "ghost", size: "lg" }),
                  "border border-paper/40 text-paper hover:bg-paper/10",
                )}
              >
                Iniciar sesión
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule bg-card">
        <div className={`${ANCHO} flex flex-col gap-6 py-10 text-sm text-ink-2 md:flex-row md:items-start md:justify-between`}>
          <div className="flex flex-col gap-3">
            <Logo className="text-base" />
            <p>Poligonales, nivelación y control de asentamientos.</p>
          </div>
          <nav aria-label="Acceso" className="flex gap-6">
            <Link href="/sign-in" className="hover:text-ink">Iniciar sesión</Link>
            <Link href="/solicitar-invitacion" className="hover:text-ink">Solicitar invitación</Link>
          </nav>
          <p className="md:text-right">
            Trabajo de grado de Sebastián Alejandro Ruiz Franco
            <span className="block">Universidad Distrital Francisco José de Caldas, Bogotá, 2026</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
