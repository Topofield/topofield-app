# CLAUDE.md

## Project
TopoField — plataforma web para gestión de procesos topográficos (poligonales, nivelación, asentamientos) con validación en tiempo real, cálculo en vivo que se propaga y un informe por proceso (PDF y Excel con fórmulas). Monografía de grado, Universidad Distrital.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Supabase (PostgreSQL + Auth) · Tailwind CSS v4 · Vercel

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Type check: `npm run typecheck` (alias de `tsc --noEmit`)
- Capturas del manual: `npm run manual:capturas [capítulo…]` (recorre la app real; requiere la base local y el dev; ver `docs/manual/README.md`)
- Tests: `npm test` (Vitest, entorno node)
- Tests de la base: `npx supabase test db` (pgTAP en `supabase/tests/`, sobre la base local)
- Supabase local: `npx supabase start` (la CLI 3.x no lee este `config.toml`: usar `npx supabase@2 …`)
- Supabase migrar (dev local): `npx supabase db reset` (recrea el volumen y reaplica todas las migraciones)
- Datos de prueba: `npx supabase db reset && npm run seed` (el seed no es idempotente; el «Proyecto de ejemplo» lo crea la app en el primer inicio de sesión)
- Supabase migrar (cloud, producción): `npx supabase db push` (aplica solo las migraciones nuevas). Va **antes** del merge a `main` —Vercel despliega al instante— y solo con el visto bueno del usuario. Una migración que **borra** columnas va **después** del merge: el código viejo no funciona sin ellas (doc técnica § 13).
- Supabase types: `npx supabase gen types typescript --local 2>/dev/null > src/types/database.ts`. Si el formato generado difiere del commiteado, añadir a mano solo lo nuevo.

## Architecture
- `src/app/(auth)/` → login, registro con código en dos pasos y `solicitar-invitacion/` (Supabase Auth); `src/app/auth/callback/` → confirmación de correo, apagada desde la Fase 46
- `src/app/(app)/admin/invitaciones/` → las solicitudes de invitación, solo para el administrador (Fase 46)
- `src/app/page.tsx` → la página de presentación, pública, solo sin sesión (Fases 45 y 47): el producto en un escritorio y un teléfono dibujados en SVG con lo que calcula el motor, ilustraciones en vez de capturas y la franja del trabajo de grado con el escudo de la universidad; sus piezas en `src/components/landing/` y `src/lib/landing/`
- `src/app/(app)/dashboard/` → dashboard principal con lista de proyectos
- `src/app/(app)/manual/` → el manual de usuario en la app: la portada (`/manual`) y cada capítulo (`/manual/[capitulo]`), leídos de `docs/manual/` con `src/lib/manual/`
- `src/app/(app)/projects/[id]/` → hub del proyecto, tabs de procesos/config
- `src/app/(app)/projects/[id]/polygonal/[pid]/` → poligonal: pasos Datos · Ajuste · Informe, y `export/` (Excel); el alta es un popup del hub
- `src/app/(app)/projects/[id]/leveling/[pid]/` → nivelación: pasos Libreta · Compensación · Informe, y `export/` (Excel); el alta es un popup del hub
- `src/app/(app)/projects/[id]/settlement/[siteId]/` → lugar de asentamientos: pestañas Panel · Puntos · BMs · Informe, y `export/` (Excel); `visits/[visitId]/` con los pasos Libreta · Resultados; el alta del lugar y de la visita son popups
- `src/app/(app)/projects/[id]/sites/` → acciones del lugar y de sus puntos (`[siteId]` redirige a la pestaña Puntos)
- `src/components/design-system/` → sistema de diseño propio (NO usar shadcn/ui)
- `src/components/{polygonal,leveling,settlement}/` → editores y paneles de cada módulo
- `src/components/process/` → la cabecera, los pasos y el borrador comunes de la poligonal, la nivelación y la visita de asentamientos (Fases 36 y 37), y el informe de un proceso
- `src/components/reports/` → las secciones del informe de cada proceso, `print-button.tsx` («Exportar PDF»), la gráfica del lugar y `math.tsx` (fórmulas en MathML)
- `src/components/projects/`, `navigation/` → dashboard, hub, la barra superior fija con su menú de cuenta (Fase 33); los menús de la ruta los arma `src/lib/route-menus.ts` (Fase 44)
- `src/lib/calculations/` → algoritmos topográficos puros (sin dependencias de React)
- `src/lib/calculations/polygonal.ts` → Bowditch, Tránsito, Crandall, Mínimos cuadrados (con `least-squares.ts`)
- `src/lib/calculations/leveling.ts` → corrección proporcional a distancia
- `src/lib/calculations/settlement.ts` → asentamientos, velocidades, alertas
- `src/lib/calculations/angles.ts` → conversiones DMS ↔ decimal, normalización
- `src/lib/calculations/georeference.ts` → transformación rígida desde dos puntos (georreferenciación)
- `src/lib/validators/` → reglas de validación por capa (captura, cierre, estadística)
- `src/lib/import/leveling/` → lectores de libretas de nivel digital (`.L` de Leica, plantilla CSV), puros
- `src/lib/reports/` → carga de secciones, resumen de precisión y portada viva del informe de cada proceso
- `src/lib/export/` → los libros de Excel con fórmulas vivas, con la forma de las carteras (Fase 38): `cells.ts`, las primitivas de celda; `formula-check.ts`, solo para pruebas (evalúa las fórmulas con `fast-formula-parser`, `devDependency`)
- `src/lib/demo/` → el «Proyecto de ejemplo» con carteras de campo reales, que se crea al primer inicio de sesión
- `src/lib/supabase/` → clientes Supabase (browser, server), consultas y helper de sesión para `proxy.ts`
- `supabase/migrations/` → esquema, triggers de vigencia y funciones de guardado (los de inmutabilidad ya se borraron); `supabase/tests/` → pruebas pgTAP
- `scripts/seed.mjs` → datos de prueba locales
- `src/types/` → tipos TypeScript e interfaces, incluye database.ts autogenerado
- `src/proxy.ts` → protección de rutas con Supabase Auth (Next 16 renombró `middleware` → `proxy`)
- `PRD-TopoField.md` → el requisito inicial (v1.0, febrero de 2026), con modelo de datos, algoritmos y reglas; su sección «Estado frente al producto final» dice dónde diverge

## Rules
- IMPORTANT: los archivos en `src/lib/calculations/` son funciones puras de TypeScript. Sin imports de React, sin hooks, sin Supabase. Solo math.
- IMPORTANT: los ángulos se almacenan como 3 campos separados (deg, min, sec) en la DB, NO como decimal. La conversión se hace solo para cálculos internos.
- IMPORTANT: el proyecto corre sobre Next.js 16 + React 19, con breaking changes frente a versiones previas (p. ej. `middleware` → `proxy`). Ver `AGENTS.md` y consultar `node_modules/next/dist/docs/` antes de escribir código de Next.
- Toda la autenticación va por Supabase Auth. No usar Clerk ni ningún otro servicio de auth externo.
- IMPORTANT: **el registro es por invitación** (Fase 46): quien quiere cuenta la solicita en `/solicitar-invitacion`, el administrador la acepta en `/admin/invitaciones` y comparte el código, ligado a ese correo y de un solo uso. Sin confirmación de correo. La regla vive en la base —el disparador `require_invitation` de `auth.users` rechaza toda alta sin una invitación aceptada—: no relajarla ni saltarla, y toda cuenta de pruebas o del seed nace de una invitación. El administrador es una fila de `public.admins`, que nadie escribe desde la aplicación.
- No usar shadcn/ui ni ninguna librería de componentes. El sistema de diseño está en `src/components/design-system/` y se construye sobre Tailwind puro.
- Las coordenadas van a 3 decimales (0.000), las cotas a 4 decimales (0.0000), los ángulos en DMS.
- **Ningún proceso se cierra** (Fases 35, 36 y 37): ni la poligonal, ni la nivelación, ni el lugar, ni la visita. No hay estados `closed`/`rejected`, ni `closed_at`/`closed_by`, ni triggers de inmutabilidad ni reabrir: todo se recalcula en vivo y se propaga.
- **La poligonal no se cierra** (Fase 35): no tiene triggers de cierre, ni `closed_at`/`closed_by`, ni los estados `closed`/`rejected`; su orden de precisión y su tipo de ángulo se detectan al calcular (`computePolygonalDetected`), no se declaran. Su informe la muestra calculada.
- **La nivelación tampoco** (Fase 36): su orden se detecta al compensar (`computeLevelingDetected`) y **se compensa siempre** que haya contra qué cerrar, con aviso si no alcanza ningún orden. Se captura por armada en popups sobre el modelo por punto de `leveling_readings`; la libreta a medias se guarda `in_progress`, sin compensar (`pendingRun`). En la nivelación se dice «cota ajustada», no «adoptada».
- **Los asentamientos tampoco** (Fase 37): una visita es una lista de armadas sobre `settlement_book_readings`; cada tramo sale de un BM del lugar (`site_benchmarks`, copias que no se sincronizan) y **no se compensa**: la cota es AI − lectura, y el cierre solo verifica (`computeBook`, `visitRecordOf`). Cada lectura se guarda al escribirla; la visita a medias queda `in_progress`. El margen de la tendencia es fijo, y el semáforo no juzga la velocidad de un parcial que cabe en él (Fase 44).
- **Cada proceso tiene un solo informe, en su página** (Fase 38): el paso o la pestaña Informe, con «Exportar PDF» (el navegador) y «Exportar Excel»; ningún otro paso exporta. No hay informes consolidados ni tabla `reports`: el informe no se guarda, se compone en vivo.
- El Excel de cada proceso tiene fórmulas vivas que siguen al motor: cada celda calculada lleva su fórmula y el valor del motor; si cambia una regla del cálculo, cambia la fórmula del libro (`formula-check.ts` lo comprueba en las pruebas).
- Los guardados que escriben varias tablas van por una función de Postgres (`supabase.rpc`: `save_polygonal_process`, `save_leveling_process`, `save_visit`, `georeference_polygonal`) para que sean atómicos. Son `SECURITY INVOKER`, con columnas explícitas, y solo escriben: el cálculo sigue en TypeScript, en la Server Action.
- **No hay catálogo de equipos** (Fase 44): cada alta —poligonal, nivelación y visita— pide la marca, el modelo y el n.º de serie escribiendo (`components/process/equipment-identity.tsx`), y se guardan en las columnas `equipment_*` del proceso o de la visita.
- Cada tabla tiene Row Level Security (RLS) en Supabase. El user solo ve sus propios proyectos.
- Las tolerancias están definidas como constantes en `src/lib/calculations/tolerances.ts`, no hardcodeadas en componentes.
- Idioma de la interfaz: español (Colombia). Zona horaria: America/Bogota.
- El comportamiento **actual** está en `docs/tecnica/README.md`. `PRD-TopoField.md` es el requisito inicial: sirve para el porqué de una regla (`§5` reglas de validación, `§5.4` tolerancias por orden, `§6` algoritmos de cálculo), no para lo que hace hoy la app; su cierre y bloqueo (`§4.6`) ya no existen.

## Método de planificación
- El desarrollo se hace **fase por fase**. Las 6 primeras siguen el orden de implementación del PRD principal (§ 9); desde la 7, cada fase nace de una petición del usuario o del contraste con carteras de campo reales, anotada antes en `docs/pendientes.md`. Van 47, todas cerradas.
- Antes de implementar una fase se redacta su PRD detallado en `docs/prds/NN-<slug>.md`. JIT, no por adelantado.
- El proceso completo (apertura, ejecución, cierre, anti-patrones) está en `docs/method.md`. Consultarlo antes de iniciar trabajo de cualquier fase.
- El índice de fases y su estado (pendiente / en curso / cerrada) está en `docs/prds/README.md`.
- No saltar a código de una fase sin su PRD-de-fase aprobado y commiteado.

## Documentación de handoff
- `docs/tecnica/README.md` → arquitectura, modelo de datos, seguridad, motor de cálculo, sistema de diseño, cómo añadir un módulo y deuda técnica. Es la referencia para desarrollar.
- `docs/auditoria-calculo.md` → auditoría del motor de cálculo (Fase 26): qué se verificó contra las carteras, los errores corregidos y los criterios por decidir.
- `docs/math/` → los fundamentos matemáticos de la poligonal y de la nivelación, con ejemplos resueltos, para la monografía. Al cambiar una fórmula, actualizarlos (el ejemplo de nivelación está fijado por un test).
- `docs/manual/` → el manual de usuario, **una sola fuente** (Fase 42): `README.md` es la portada y el índice, y cada capítulo, uno por flujo, es `NN-<slug>.md`. La ruta `/manual` los lee y los pinta; no hay otra copia del texto. Su guía de estilo está al final del README.
- `docs/manual/recorridos/` → un script de Playwright por capítulo que hace el flujo real en la app y captura cada paso en `public/manual/<capitulo>/`, con su tamaño en `docs/manual/capturas.json`: `npm run manual:capturas [capítulo…]`.
- IMPORTANT: ambos se actualizan **al cerrar cada fase**, no al final del proyecto. Al cambiar algo visible: actualizar su capítulo del manual y su recorrido, regenerar con `npm run manual:capturas <capítulo>` —y commitear solo las capturas que cambian por la fase—, y actualizar en la doc técnica el estado de fases, la tabla de pruebas y la deuda técnica (§ 11, entrada por entrada).

## Workflow
- Antes de tareas complejas, leer las secciones relevantes de `docs/tecnica/README.md` y el PRD de la fase actual en `docs/prds/`.
- Cambios mínimos: no refactorizar código que no esté relacionado con la tarea.
- Ejecutar `npm run typecheck` después de cada cambio de código.
- Cuando se modifique el schema de Supabase, regenerar tipos con el comando de gen types.
- Commits en español con prefijo: `feat:`, `fix:`, `refactor:`, `docs:`.
- Un commit por cambio lógico, no commits gigantes.
- Si hay dos enfoques posibles para una decisión arquitectónica, explicar ambos y dejar elegir.

## Out of scope
- Modo offline / PWA
- Importación directa desde estación total
- Firma digital criptográfica
- Múltiples roles de usuario (solo hay 1 rol, más el administrador que decide las invitaciones)
- Visualización geoespacial en mapa
- Posición de los puntos de control de asentamientos: ni coordenadas, ni distancias entre puntos, ni distorsión angular (Fase 29)
- `supabase/` migrations se editan manualmente, no autogenerar
