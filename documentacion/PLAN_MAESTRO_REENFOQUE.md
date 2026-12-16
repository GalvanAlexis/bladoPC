# Plan maestro de reenfoque — BladoPC

> Problemáticas de PyMEs y emprendedores, soluciones desde la Ciencia de Datos e IA, investigación de mercado (Argentina y Sudamérica hispana) y plan de trabajo.

**Fecha:** 16 de diciembre de 2026
**Estado:** documento de investigación y planificación. Todavía no se modificó código.
**Última issue cerrada:** ISS-213. Este plan propone las issues ISS-214 en adelante.
**Aclaración:** las problemáticas y soluciones están enfocadas al trabajo de Alexis Galván como **Técnico Superior en Ciencia de Datos e IA** (ISFDyT N.º 57, Chascomús), con apoyo de desarrollo full-stack cuando la solución lo requiere.

---

## 1. El pedido

Lo que se pidió para esta etapa:

1. **Reenfocar la landing** de BladoPC (hoy "Ciencia de Datos e IA para PyMEs", en `C:\Users\PC Blado\Desktop\BladoPC\Dev\bladoPC`) para que hable de **problemáticas comunes de emprendedores y PyMEs argentinas** y lleve a un **catálogo de servicios con soluciones por caso**.
2. **Investigar el mercado** argentino y sudamericano hispano: qué problemas tienen las PyMEs y emprendedores, qué soluciones ofrecen las agencias y consultoras, y cómo se posiciona un perfil de Ciencia de Datos e IA.
3. **Entregar este archivo `.md`** con el pedido y la investigación antes de tocar código. Las issues y la implementación van después, paso a paso.
4. **Las problemáticas y soluciones deben estar enfocadas al trabajo como Técnico Superior en Ciencia de Datos e IA**, no a una agencia de marketing genérica.
5. **Menú hamburguesa:** debe incluir **"Iniciar sesión"** para acceder a un **dashboard personal vacío** por ahora.
6. **Limpieza definitiva:** eliminar del sitio el código basura u obsoleto y también los archivos de `documentacion/` que no correspondan al proyecto. Nada se guarda en cuarentena: lo obsoleto se borra.
7. **Contenido real y creíble:** el diseño actual es demasiado genérico, con datos falsos, porcentajes inventados y gráficos obsoletos; reemplazarlos por contenido real, sin métricas fabricadas.
8. **Método de trabajo:** este documento primero; luego crear los ISS en `documentacion/issues/ISS-XXX_*.md` y ejecutar el flujo obligatorio del proyecto (rama `feature/ISS-XXX-*` → implementar → `npm test && npm run build` → commit → PR a `master`). Sin deploy a Vercel salvo pedido explícito.

---

## 2. Resumen ejecutivo

- **El mercado PyME argentino es grande y está bajo presión.** Son cerca de 85.000 empresas que explican aproximadamente el 44 % del PBI y el 51 % del empleo (FOP 2025, citado por nadÍA). En 2025-2026, el desafío número uno es la **caída de la demanda** (53 % en la encuesta de Taquion, septiembre 2025), seguido por **costos operativos elevados** (37 %), **baja o nula rentabilidad** (31 %) y **acceso a financiamiento** (30 %). En el relevamiento trimestral de ENAC, entre el 87 % y el 93 % de las PyMEs reportó aumento de costos y alrededor del 30 % operó con rentabilidad negativa.
- **El dolor que un Técnico en Ciencia de Datos e IA resuelve mejor no es "vender más por redes", sino decidir con datos.** Más del 55 % de las PyMEs relevadas por la FOP en 2023 no usaba métricas formales de rentabilidad, productividad ni eficiencia. La información vive partida entre Excel, cuaderno, WhatsApp y el facturador; el stock "miente", las ventas se cargan dos o tres veces y a fin de mes no se sabe qué producto deja margen real.
- **La IA ya entró a las PyMEs, pero de forma informal y sin medición.** El 41,6 % de las PyMEs argentinas de 10 a 249 ocupados ya usa al menos una tecnología de IA (nadÍA, 2026), sobre todo generación de texto y código (77,9 %), en marketing y ventas (54,7 %) y administración (45,1 %). Sin embargo, el 78,3 % no tiene presupuesto específico de IA, el 72,5 % no tiene pautas de uso, el 57 % no mide su impacto y el 56 % de quienes adoptan está en un estadio "experimental".
- **La barrera es conocimiento, no plata.** Las PyMEs argentinas señalan falta de experiencia (46 %), falta de personal capacitado (42 %) y desconocimiento (39 %) por delante del costo (29 %) (Banco Mundial, LAC Update, octubre 2026, sobre datos de nadÍA). Eso valida una oferta de **acompañamiento práctico + solución concreta + capacitación**, no de software a ciegas.
- **Las agencias venden ejecución de marketing y presencia web, no decisiones.** Los tarifarios públicos de 2026 en Argentina muestran gestión de redes entre $150.000 y $450.000 por mes, gestión de Ads entre $120.000 y $400.000 por mes (más pauta aparte), SEO entre $150.000 y $800.000 por mes, diseño web entre $350.000 y $800.000 para PyMEs y automatizaciones desde ~$1.500.000. Es un mercado saturado de "te hacemos vender más"; el espacio de "te ayudo a ordenar tus datos, medir y decidir con evidencia" está poco empaquetado y es exactamente el terreno de un Técnico en Ciencia de Datos e IA.
- **En Sudamérica hispana el patrón se repite.** El 55 % de las empresas de América Latina y el Caribe tiene sitio web frente al 78 % de la OCDE (BID, 2026); el 70 % de las mipymes no tiene presencia en línea (CEPAL); la adopción de IA es cuatro veces mayor en grandes que en pequeñas (ILIA 2026: 27,6 % vs. 6,8 %). Los mismos problemas, el mismo idioma y precios argentinos competitivos habilitan trabajo remoto regional.
- **En lo laboral, el perfil híbrido está bien ubicado.** La industria del Software argentina registró 162.708 empleos en el segundo trimestre de 2026 (OPSSI-CESSI) y el 80 % de las empresas trabaja total o mayormente en remoto. Los perfiles más demandados incluyen datos, IA aplicada y desarrollo; en las 100 vacantes remotas de datos analizadas, Data Engineer/Analytics Engineer (33 %) y ML/AI Engineer (26 %) lideran. El mercado está selectivo con los juniors y premia portfolio, especialización y uso de IA en el trabajo diario.
- **Qué significa para el sitio.** BladoPC debe dejar de hablar de "ciencia de datos e IA" en abstracto y de mostrar porcentajes inventados, y pasar a mostrar **problemas concretos del negocio → solución desde datos e IA → cómo se mide el resultado**, con honestidad: primero línea base con el cliente, después mejora medida, y ningún caso publicado sin dato real.
- **Qué hay que sacar del sitio actual.** El comparador `DataDecisionPreview` (con "+18 %", "-32 %", "-5 h/sem", "+24 %", etc.), los 9 demos de `/ejemplos/*` con negocios ficticios (61 archivos, ~461 KB de fuente), los `examples[].benefit` inventados en `src/lib/services.tsx` ("12 % de conversión y 340 unidades vendidas en el primer mes", "Más de 40 consultas en el primer mes"), el panel `/admin` ficticio con su login JWT y las dependencias asociadas (`recharts`, `embla-carousel-react`, `@hello-pangea/dnd`, `bcryptjs`, `jsonwebtoken`). Todo eso se elimina definitivamente.

---

## 3. Investigación de mercado

### 3.1 Argentina: el contexto en números

| Indicador | Valor | Fuente |
|---|---|---|
| Cantidad de PyMEs | ~85.000 empresas; 44 % del PBI y 51 % del empleo | Fundación Observatorio PyME (FOP) 2025, citado en nadÍA (abr. 2026) |
| Principal desafío actual | Caída de la demanda (53 %); costos operativos altos (37 %); baja o nula rentabilidad (31 %); acceso a financiamiento (30 %); problema de gestión (22 %) | Taquion, Informe PyMEs (sep. 2025), 200 PyMEs |
| Ventas | 39,7 % de las PyMEs con caída de ventas en volumen en el T3 2026 (46,7 % en el T2; 49,7 % en el T1) | ENAC, Encuesta de Expectativas Económicas PyME, T1-T2-T3 2026 |
| Costos | 93,0 % registró aumento de costos en el T3 2026 (87,4 % en el T2); 70,5 % con subas de entre 10 % y más de 40 % en el T1 | ENAC T1-T3 2026 |
| Rentabilidad | 29,3 % operó con rentabilidad negativa en el T3 2026 (32,2 % en el T2); solo el 32,6 % tuvo rentabilidad positiva | ENAC T2-T3 2026 |
| Brecha financiera | Las PyMEs cobran a 53,3 días y pagan a 37,0 días: 16,4 días de brecha en el T3 2026 (13,0 días en el T2) | ENAC T2-T3 2026 |
| Financiamiento | 59 % se financia con recursos de sus dueños (28 % familiares y amigos); 73 % capital propio en la encuesta de Taquion | Chubb, Barómetro de Pymes 2025; Taquion 2025 |
| Costo del crédito | 33,7 % accede a tasas de hasta 50 % nominal anual; 37,9 % no responde/no accede | ENAC T1 2026 |
| Programas públicos | 47,8 % desconoce programas de asistencia o financiamiento; 50 % cita requisitos demasiado exigentes como obstáculo | CAME, Encuesta ICAF 2025 |
| Digitación/gestión | >55 % no usa métricas formales de rentabilidad, productividad ni eficiencia | FOP 2023, citado por StorySelling (may. 2025) |
| Mortalidad | >60 % de las PyMEs argentinas no supera los cinco años de vida | CAME, citado por BCNSoft (may. 2026) |
| Expectativas | 76,4 % cree que la situación económica empeorará en 2026; solo 16,5 % planea invertir en los próximos 6 meses | ENAC T3 2026 |
| Adopción de IA | 41,6 % de las PyMEs de 10 a 249 ocupados ya usa al menos una tecnología de IA; 85,4 % en software y TI | nadÍA (CEPE Di Tella y Fundar, abr. 2026) |
| Uso de IA por función | Marketing y ventas 54,7 %; administración y gestión 45,1 %; producción y servicios 40 %; finanzas 23,7 % | nadÍA 2026 |
| Gobierno de IA | 78,3 % incluye el gasto en IA dentro del presupuesto general; 72,5 % opera sin pautas de uso; solo 3,3 % tiene política formal escrita; 57 % no mide el impacto | nadÍA 2026 |
| Madurez de IA | 56 % de las adoptantes está en estadio "experimental/explorador"; solo 2 de cada 10 alcanzó estadios altos | nadÍA 2026 (vía CESBA) |
| Financiamiento de la inversión | 73,7 % planea invertir en el próximo trimestre; 47,3 % en bienes de capital y 40,3 % en materia prima/capital de trabajo | CAME ICAF 2025 |

**Lectura:** el contexto macro es duro y las PyMEs están en modo defensivo (cuidar caja, reducir costos, no endeudarse). Eso tiene dos consecuencias para la oferta:

1. **Nada de proyectos largos y caros sin retorno claro.** La propuesta tiene que arrancar chica, con un entregable acotado (un tablero, una automatización, un diagnóstico) y un resultado que se pueda medir contra una línea base.
2. **El mensaje tiene que nombrar el dolor real del dueño:** "no sé si gano", "no sé qué comprar", "pierdo horas cargando planillas", "tengo todo en WhatsApp", "probé IA pero no sé si sirve". No "transformación digital".

### 3.2 Problemáticas más frecuentes (evidencia y traducción al negocio)

| # | Problemática | Evidencia | Cómo se ve en el día a día del dueño |
|---|---|---|---|
| P1 | **Caída de la demanda y ventas** | 53 % la señala como principal desafío (Taquion 2025); 39,7 %-49,7 % con caída de ventas en volumen durante 2026 (ENAC) | "Vendo menos que el año pasado y no sé si es precio, stock o competencia" |
| P2 | **Costos en alza y márgenes comprimidos** | 87-93 % con aumento de costos; solo 71,5 % pudo subir precios; ~30 % con rentabilidad negativa (ENAC 2026) | "Aumenté los precios y perdí ventas; no sé qué producto me deja plata y cuál solo mueve volumen" |
| P3 | **Financiamiento y brecha de caja** | 59-73 % se financia con capital propio; 16,4 días de brecha entre cobro y pago; 33,7 % accede a tasas de hasta 50 % (Chubb, Taquion, ENAC) | "Cobro a 30 días y pago al contado; no sé cuánto puedo invertir sin quedarme sin caja" |
| P4 | **Gestión sin datos / decisiones a ciegas** | >55 % sin métricas formales (FOP 2023); stack partido entre Excel, cuaderno, WhatsApp y facturador; >60 % no supera los 5 años (CAME) | "Tengo la información en cuatro lados que no se hablan; el stock del Excel siempre está desactualizado" |
| P5 | **Adopción de IA informal y sin medición** | 41,6 % usa IA; 78,3 % sin presupuesto específico; 72,5 % sin pautas; 57 % no mide impacto; 56 % experimental (nadÍA 2026) | "Cada uno usa ChatGPT como quiere; no sé si ahorramos tiempo ni si los datos están protegidos" |
| P6 | **Falta de conocimiento y talento** | 46 % falta de experiencia; 42 % falta de personal capacitado; 39 % desconocimiento; 29 % costo (Banco Mundial 2026 sobre nadÍA) | "Sé que los datos sirven, pero no sé por dónde empezar ni a quién pedirle algo concreto" |
| P7 | **Digitalización básica despareja** | 70 % de mipymes de la región sin presencia en línea (CEPAL); 55 % con sitio web en ALC vs. 78 % OCDE (BID 2026); ~80 % de MiPyMEs de Argentina, Brasil y México vende online vs. 63 % Colombia (ICC 2024) | "Tengo Instagram y WhatsApp, pero no una web ni forma de medir qué me trae clientes" |
| P8 | **Competencia con las importaciones y baja innovación** | 17 % compite con importaciones; 10 % falta de innovación; 10 % logística (Taquion 2025) | "Necesito ser más eficiente con lo que ya tengo, no competir por precio" |

**Cruce con el rol:** un Técnico Superior en Ciencia de Datos e IA no puede resolver la caída de la demanda ni los costos macroeconómicos de un plumazo. Sí puede resolver la **capa de información y decisión** que atraviesa P1 a P8:

- ordenar los datos que ya existen y generar una base confiable;
- medir rentabilidad real por producto, canal, cliente o trabajo;
- proyectar demanda y reposición de stock en lugar de comprar "a ojo";
- automatizar cargas repetitivas y seguimientos para liberar horas;
- incorporar IA de forma ordenada (con pautas, responsables y medición);
- capacitar al equipo para usar planillas, tableros y herramientas de IA sin depender de nadie.

### 3.3 Qué ofrecen las agencias y consultoras en Argentina (y a qué precio)

Relevamiento de tarifarios públicos de 2026 (valores orientativos, no tarifa oficial; cada agencia aclara que el precio final depende del alcance):

| Servicio | Rango publicado (ARS, 2026) | Modelo | Fuente |
|---|---|---|---|
| Diseño web institucional | $150.000-$350.000 (inicial) / $350.000-$800.000 (PyME) / $1.000.000-$3.000.000+ (empresa) | Proyecto único | Agencia Digital, tarifario 2026 |
| Landing page | $400.000-$900.000; desde $790.000 a 7 días | Proyecto único | Web360 (abr. 2026); Centauri (nov. 2026) |
| Página web (hasta 6 páginas, 14 días) | $1.900.000 (Argentina) / US$ 2.500 (exterior) | Proyecto único | Centauri (nov. 2026) |
| E-commerce | $600.000-$1.000.000 (inicial) / $1.000.000-$2.000.000 (PyME) / $2.000.000-$5.000.000+ (empresa); Tienda Tiendanube $1.150.000 | Proyecto + soporte | Agencia Digital 2026; Centauri 2026 |
| Gestión de redes sociales | $150.000-$450.000 / mes (inicial) / $350.000-$600.000 (PyME) / hasta $1.000.000+ | Mensual | Web360; Agencia Digital; SODI (nov. 2026) |
| Gestión de Google Ads / Meta Ads | $120.000-$400.000 / mes de gestión + pauta aparte | Mensual | Web360 (abr. 2026) |
| SEO | $150.000-$500.000 / mes (inicial) / $200.000-$800.000 (PyME) / hasta $1.500.000+ | Mensual | Web360; Agencia Digital; FINMI (ago. 2026) |
| AEO / GEO / posicionamiento en IA | $200.000-$500.000 / mes (inicial) / hasta $1.200.000-$2.500.000+ (empresa) | Mensual / híbrido | Web360 (abr. 2026); Agencia Digital 2026 |
| Automatizaciones | Desde $1.500.000 (2 a 3 semanas) | Proyecto | Centauri (nov. 2026) |
| Apps y plataformas | US$ 7.500 (Argentina) / US$ 12.000 (exterior) (6 a 9 semanas) | Proyecto | Centauri (nov. 2026) |
| Paquetes integrales | Desde $500.000 / mes (PyME chica) hasta $1.500.000+ / mes | Mensual | Web360 (abr. 2026) |
| Freelancers | $80.000-$200.000 por servicio | Por servicio | Web360 (abr. 2026) |

**Qué está vendiendo el mercado:**

1. **Canales y ejecución:** redes, Ads, SEO. Es el grueso de la oferta y compite por presupuesto mensual.
2. **Presencia:** web, landing, tienda. Proyecto único, cada vez más comoditizado (landers en 7 días, webs en 14).
3. **La capa "IA" nueva:** por un lado AEO/GEO (aparecer en respuestas de ChatGPT, Gemini y Perplexity); por otro automatizaciones y apps con IA (chatbots, agentes). Precios todavía en formación.
4. **Lo que casi no se ve empaquetado:** diagnóstico de datos, ordenamiento de planillas, tableros de rentabilidad, proyección de demanda, seguimiento de clientes con datos propios, gobierno básico de IA. Aparece como "consultoría" difusa, sin producto ni proceso claro, y a precios de proyecto alto.

**Implicancias para BladoPC:**

- No competir de frente con agencias de marketing en redes/Ads/SEO/desarrollo web genérico.
- Posicionarse en la **capa de datos y decisión**, que es el título y la especialidad, y usar el desarrollo web como **vehículo** cuando hace falta (una landing, una PWA, un panel), no como identidad principal.
- Ofrecer un **primer paso acotado y de bajo riesgo** (diagnóstico + primer entregable) frente a proyectos de $1,5M+ que una PyME en modo defensivo no se anima a firmar.
- Ser explícito con lo que **no** se hace (publicidad, community management, diseño de marca), para no confundir el mensaje.

### 3.4 Sudamérica hispana: el patrón regional

| Indicador | Valor | Fuente |
|---|---|---|
| Sitio web propio | 55 % de las empresas de ALC vs. 78 % en países de la OCDE; brecha de ~24 puntos en PyMEs | BID, *Las pymes frente al reto de la digitalización* (ago. 2026) con datos de Portulans 2024 |
| Tecnologías avanzadas | Nube, analítica de datos, ciberseguridad, automatización y sistemas integrados con penetración "incipiente" en ALC | BID 2026 |
| Presencia en línea | 70 % de las mipymes no tiene presencia en línea; de las que están en línea, >60 % tiene presencia pasiva y solo 10 % tiene modelos de negocio basados en Internet | CEPAL, Observatorio de Desarrollo Digital (feb. 2024) |
| Adopción de IA empresarial | Promedio regional 9,1 %; grandes 27,6 % vs. medianas 12,8 % vs. pequeñas 6,8 %; Uruguay 16,5 %, Chile 13,5 %, Brasil 13 %, Colombia 12,7 % | ILIA 2026 (CEPAL y CENIA) |
| Adopción de IA por sector | Información y comunicaciones 36,6 %; manufactura 10,3 %; construcción 4,5 % | ILIA 2026 |
| Conectividad vs. uso | ~90 % de conectividad y 80 % de banca electrónica, pero uso rezagado en cadena de aprovisionamiento, procesamiento y canales; Argentina 2018: 94,9 % conectadas, 79,6 % banca digital, 45,8 % usa Internet para insumos, 63,6 % con sitio web, 18,5 % con canales digitales; ~50 % no invierte en analítica | KAS, *Las pymes en Latinoamérica* (2022), con datos de CAF 2020 |
| Ventas en línea | ~80 % de las MiPyMEs de Argentina, Brasil y México venden online (63 % Colombia); principal barrera: costos; en México también falta de habilidades | ICC, *Exportaciones digitales de las MiPyMEs* (2024) |
| Adopción de IA en PyMEs argentinas | 41,6 % (36,4 % excluyendo software y TI); 43 % compra software comercial; 20 % contrata proveedores especializados; 44 % adopta por áreas o empleados sin coordinación central | Banco Mundial, *LAC Economic Update* (oct. 2026), con datos de nadÍA |

**Lectura:** en toda la región hispana la brecha no es de conectividad sino de **uso y aprovechamiento de los datos**. Las empresas compran herramientas pero no las integran, no miden ni tienen procesos. El mismo discurso funciona en Argentina, Uruguay, Chile, Colombia, México o Perú con matices de vocabulario ("pyme", "mipyme", "emprendimiento") y de moneda.

### 3.5 Mercado laboral para perfiles de datos e IA

Datos relevantes para el posicionamiento profesional (el sitio también es portfolio):

| Hallazgo | Dato | Fuente |
|---|---|---|
| Empleo del sector Software en Argentina | 162.708 empleos registrados en T2 2026 (+0,2 % trimestral; estancado en el primer semestre); exportaciones US$ 2.967 millones en 12 meses (+10,6 %); EE. UU. es el principal destino (49,1 % de los ingresos del exterior) | OPSSI-CESSI, Reporte Industria del Software (nov. 2026) |
| Modalidad | 80 % de las empresas de Software trabaja total o mayormente de forma remota; rotación ~20 % anualizada; 33,8 % señala falta de demanda | OPSSI-CESSI (nov. 2026) |
| Perfiles más demandados en Argentina | Datos, ciberseguridad, cloud/DevOps, desarrollo de software, IA aplicada, producto y QA | Coderhouse, con base en Sysarmy/OpenQube (oct. 2026) |
| Sueldos orientativos (medianas brutas mensuales) | BI/Data Analyst: junior ≈ $1,9M / semi ≈ $2,5M / senior ≈ $3,4M. Data Engineer: semi ≈ $3M / senior ≈ $4M. Data Scientist: semi ≈ $4M / senior ≈ $5M. Developer: junior ≈ $1,5M / semi ≈ $2,5M / senior ≈ $3,5M | Coderhouse / Sysarmy (oct. 2026) |
| Mercado selectivo con juniors | La diferencia la hacen el portfolio, la especialización y saber aplicar IA en el trabajo diario | Coderhouse (oct. 2026) |
| Composición de vacantes remotas de datos (100 avisos) | Data Engineer / Analytics Engineer 33 %; ML/AI Engineer (agentes y GenAI) 26 %; Data Analyst / BI 19 %; Data Scientist 12 %; Leads 9 % | tienequehaberalgomas.com (ago. 2026) |
| Vacantes de datos en LATAM | 962 avisos leídos en 3 meses: 412 remotos; 308 de los remotos están escritos en inglés; 100 son solo para EE. UU.; 19 % son de Data Analyst/BI | Radar (nov. 2026) |
| Expectativas de talento | 44 % de las empresas dice que la IA lidera la demanda de talento para 2026, pero solo 1 de cada 5 contrata gente con formación específica en IA; 46 % del talento se forma en IA por su cuenta; 91 % del talento está buscando trabajo o abierto a un cambio; 48 % dice que el talento junior es el que más rota | IDEA y Seeds, *Descifrando el Mapa Laboral Argentino* (oct. 2026) |

**Lectura:** el perfil de Alexis (Tecnóloga en Ciencia de Datos e IA en formación + desarrollo full-stack + IA aplicada) cae justo en el cruce de los roles más pedidos. El portfolio actual, con métricas inventadas y demos de negocios ficticios, no ayuda a que ese perfil se lea como "sabe resolver problemas reales". El reenfoque en problemáticas y soluciones sirve tanto al cliente PyME como al objetivo de empleabilidad: **los mismos casos reales y medidos son el mejor portfolio**.

### 3.6 Oportunidad de posicionamiento

| El mercado pide | Las agencias ofrecen | BladoPC como Técnico Superior en Ciencia de Datos e IA |
|---|---|---|
| Decidir con datos sin contratar un área | Consultoría difusa o BI caro | Diagnóstico y tableros simples, con línea base y medición |
| Entender rentabilidad real | Reportes contables, no de gestión | Margen por producto, canal, cliente o trabajo |
| Comprar y producir mejor | "Inteligencia de mercado" genérica | Proyección de demanda y reposición de stock con modelos sencillos |
| Ahorrar horas administrativas | Automatizaciones desde $1,5M | Flujos acotados (cargas, reportes, seguimientos) con Python, APIs e IA |
| Usar IA sin desorden | Bots y "AI positioning" | Pautas mínimas de uso, casos de uso priorizados y medición del impacto |
| Capacitar al equipo | Cursos genéricos | Capacitación práctica con los datos reales del negocio |

**Declaración de posicionamiento (base del reenfoque):**

> BladoPC ayuda a PyMEs, comercios y emprendedores a ordenar sus datos, automatizar tareas repetitivas y decidir con evidencia. Soluciones simples de Ciencia de Datos e IA, explicadas sin tecnicismos y medidas con los números del propio negocio. Atiende en Chascomús y de forma remota en toda Argentina y Sudamérica hispana.

### 3.7 Matriz problema → solución (catálogo propuesto)

Esta es la base del nuevo catálogo: cada entrada es una solución que Alexis puede entregar como Técnico Superior en Ciencia de Datos e IA, con entregable y medición honesta.

#### S1. Diagnóstico de datos del negocio (primer paso)

- **Problema:** "Sé que los datos sirven, pero no sé por dónde empezar ni qué tengo."
- **Solución:** relevamiento de qué datos existen (planillas, sistema de facturación, WhatsApp, redes, stock), calidad de esos datos, problemas detectados, casos de uso priorizados y una hoja de ruta corta.
- **Entregable:** informe de diagnóstico (2-4 páginas) + matriz de oportunidades + propuesta de primer piloto.
- **Cómo se mide:** cantidad de fuentes relevadas, problemas de calidad documentados, decisiones tomadas a partir del informe. Es el paso previo que ordena todo lo demás y el que mejor encaja con un presupuesto inicial acotado.
- **Herramientas:** entrevistas, SQL, Python/Pandas, planillas.
- **En el catálogo actual:** no existe como servicio; se propone crearlo.

#### S2. Tablero de rentabilidad y ventas

- **Problema:** "No sé cuánto gano de verdad ni qué producto deja plata." (P2, P4)
- **Solución:** ordenar ventas, costos y gastos en una base confiable y armar un tablero simple para ver evolución, ranking de productos, márgenes y canales.
- **Entregable:** base ordenada + tablero (celular y escritorio) + informe de hallazgos con las 3-5 decisiones que habilita.
- **Cómo se mide:** línea base acordada antes de empezar; después se comparan horas de cierre, cantidad de productos analizados y decisiones efectivamente tomadas. El porcentaje de mejora solo se publica si sale de datos reales del cliente.
- **Herramientas:** SQL, Python/Pandas, Power BI, Looker Studio o Metabase.
- **Servicios actuales:** "Tableros de decisión (BI)" (dashboard).

#### S3. Proyección de demanda y reposición de stock

- **Problema:** "Compro de más o me quedo sin stock." (P1, P4)
- **Solución:** analizar el historial de ventas para estimar demanda, detectar estacionalidad y calcular puntos de reposición y alertas de quiebre o sobre-stock.
- **Entregable:** modelo simple de pronóstico + planilla o tablero de reposición + reglas de alerta.
- **Cómo se mide:** error de pronóstico (MAE/MAPE) contra el método actual (promedio o intuición), expresado en unidades y en pesos; reducción de quiebres medida después de un período definido.
- **Herramientas:** Python, Pandas, estadística, scikit-learn, Power BI.
- **Servicios actuales:** "Modelos predictivos aplicados" (prediccion).

#### S4. Automatización de tareas repetitivas (con IA cuando aporta)

- **Problema:** "Cargo los mismos datos en tres lugares y pierdo horas." (P4, P5)
- **Solución:** detectar la tarea más pesada (carga de pedidos, reportes, seguimiento de clientes, respuestas repetitivas, clasificación de mensajes) y armar un flujo que la haga sola, con revisión humana donde corresponde.
- **Entregable:** flujo automatizado funcionando + instructivo + monitoreo básico de errores.
- **Cómo se mide:** horas semanales antes/después, cantidad de tareas automatizadas, errores evitados. Medición acordada antes de implementar.
- **Herramientas:** Python, APIs, n8n/Make/Zapier, Google Apps Script, LLMs para extracción o clasificación con validación humana.
- **Servicios actuales:** "Automatización de procesos e IA" (automations).

#### S5. Clientes y seguimiento ordenado

- **Problema:** "No sé quién me compra, quién dejó de comprar ni a quién tengo que llamar." (P1, P4)
- **Solución:** consolidar clientes y ventas, calcular frecuencia, ticket y recompra, segmentar de forma simple y automatizar recordatorios o seguimientos.
- **Entregable:** base de clientes unificada + tablero de clientes + flujo de seguimiento.
- **Cómo se mide:** clientes inactivos identificados, contactos recuperados, cambios en la frecuencia de recompra (contra línea base, después de 60-90 días).
- **Herramientas:** SQL, Python, planilla compartida, CRM simple.
- **Servicios actuales:** se propone como solución propia dentro de "Tableros de decisión" o "Automatización".

#### S6. Diagnóstico y orden de IA en la PyME

- **Problema:** "Cada uno usa ChatGPT como quiere y no sé si sirve." (P5, P6)
- **Solución:** inventario de herramientas de IA que ya se usan, riesgos (datos sensibles, errores), pautas mínimas de uso, priorización de casos de uso y un piloto medible.
- **Entregable:** informe de diagnóstico de IA + política mínima de uso (1 página) + piloto implementado.
- **Cómo se mide:** impacto del piloto contra línea base; adopción de las pautas por el equipo; tareas o tiempos ahorrados.
- **Herramientas:** entrevistas, análisis de procesos, LLMs con instrucciones y validación humana, métricas simples.
- **Servicios actuales:** se propone como solución propia, combinable con S4.

#### S7. Sistemas web simples para que la solución funcione todos los días

- **Problema:** "Tengo los datos en un lado y el negocio en otro; necesito una herramienta propia." (P4, P7)
- **Solución:** cuando el tablero o la automatización necesitan una interfaz, una landing, una PWA, una tienda o un panel interno, se construye con el stack que Alexis ya domina (Next.js, React, PostgreSQL, Supabase).
- **Entregable:** aplicación web o sitio + panel de métricas conectado a los datos reales.
- **Cómo se mide:** uso real (visitas, consultas, pedidos registrados) medido con analítica propia; nunca con porcentajes prometidos de antemano.
- **Herramientas:** Next.js, React, TypeScript, PostgreSQL, Supabase, Tailwind.
- **Servicios actuales:** landing, corporativa, blog, ecommerce, pwa, portal, webapp, marketplace, elearning, erp, saas. **Se mantienen como capacidades secundarias**, presentadas como "cómo entregamos la solución", no como las estrellas del catálogo.

#### S8. Capacitación práctica para el equipo

- **Problema:** "Compré herramientas pero nadie las usa bien." (P5, P6)
- **Solución:** talleres cortos (2-4 horas) con los datos reales del negocio: planillas ordenadas, tableros, uso responsable de IA, lectura de indicadores.
- **Entregable:** taller + guía de una página + ejercicios con datos propios.
- **Cómo se mide:** tareas adoptadas por el equipo, uso efectivo de las herramientas.
- **Herramientas:** Excel/Google Sheets, Power BI/Looker Studio, asistentes de IA.
- **Servicios actuales:** se propone como servicio complementario.

**Lo que BladoPC no ofrece** (para evitar confusión con agencias): gestión de redes sociales, pauta publicitaria (Google/Meta Ads), diseño de marca o identidad visual, mantenimiento de computadoras, SEO técnico como servicio principal. Si un cliente lo necesita, se deriva o se aclara que no es parte de la propuesta.

**Reordenamiento del catálogo actual (14 servicios) hacia el nuevo enfoque:**

| Bloque | Servicios | Rol en el nuevo catálogo |
|---|---|---|
| Datos e IA (eje principal) | S1 Diagnóstico, S2 Tableros (BI), S3 Proyección de demanda, S4 Automatización con IA, S5 Clientes, S6 Diagnóstico de IA | Centro del sitio: "Soluciones por problema" |
| Capacitación | S8 Capacitación práctica | Complemento |
| Sistemas web (vehículo) | Landing, corporativa, blog, ecommerce, PWA, portal, webapp, marketplace, elearning, ERP, SaaS | Segundo plano: "Si tu solución necesita una web o una app, también la construimos" |

---

## 4. Diagnóstico del sitio actual

### 4.1 Qué funciona y conviene conservar

- Stack moderno y sano: Next.js 16.2.6 (App Router), React 19, TypeScript, Tailwind v4, Prisma 7 + Postgres/Supabase, Jest 30 + Testing Library.
- Baseline verificado: **7 suites y 32 tests pasando** (`npx jest`, ~40 s) y `npm run build` funcionando.
- Identidad visual propia ("cuaderno científico" cálido) y componentes accesibles (popover nativo, foco, `prefers-reduced-motion`, skip link).
- Catálogo con URLs estáticas y metadatos por servicio; sitemap, robots y datos estructurados ya resueltos.
- Analítica de visitas propia (API + Prisma) y política de privacidad ya integradas.
- Textos de FAQ y "Sobre mí" alineados con la honestidad ("Sin porcentajes inventados", trabajo con lo que ya existe).

### 4.2 Problemas detectados

| # | Problema | Archivos | Acción propuesta |
|---|---|---|---|
| D1 | **El relato central es genérico y está centrado en la herramienta**, no en el problema del cliente. El hero rota promesas grandilocuentes ("Aumentá tus ganancias", "Disminuí tus costos", "Dejá el papel y el Excel") que suenan a agencia de marketing. | `src/components/home/HeroSection.tsx`, `src/components/home/HeroHeadlineRotator.tsx` | Reescribir con problemas y resultados honestos desde la Ciencia de Datos e IA |
| D2 | **Métricas y gráficos inventados en el home.** `DataDecisionPreview` muestra "+18 % margen neto", "-32 % quiebre de stock", "-5 h/sem", "+24 % recompra", "+29 % cierre", "+40 % previsibilidad", con series "ejemplo ilustrativo". | `src/components/home/DataDecisionPreview.tsx`, `src/__tests__/components/DataDecisionPreview.test.tsx` | Eliminar ambos y reemplazar por la sección "Problemas frecuentes" |
| D3 | **Resultados inventados presentados como "Ejemplo real".** En `services.tsx`, `examples[].benefit` afirma "12 % de conversión y 340 unidades vendidas en el primer mes", "Más de 40 consultas en el primer mes y posicionamiento para búsquedas locales", etc. La página de detalle los publica bajo el rótulo "Ejemplo real". | `src/lib/services.tsx`, `src/app/servicios/[slug]/page.tsx` | Reescribir el catálogo sin métricas inventadas ni "Ejemplo real"; quitar `ejemploSlug`/`ejemploUrl`; los ejemplos pasan a "Qué incluye / cómo se mide" |
| D4 | **El catálogo está dominado por desarrollo web**, justo lo contrario del rol: 11 de 14 servicios son "sistemas" (landing, corporativa, blog, ecommerce, PWA, portal, webapp, marketplace, elearning, ERP, SaaS) y solo 3 son de datos/IA (BI, automatización, predicción). | `src/lib/services.tsx` | Reordenar: datos e IA primero; sistemas web como vehículo |
| D5 | **Los 9 demos de negocio ficticio desenfocan y pesan.** 61 archivos, ~461 KB de fuente en `src/app/ejemplos/*` (Lumina serum, M&A estudio contable, Sabor Express delivery, Vortex Magazine, etc.), más `pwa-ejemplos.tsx`, `webapp-ejemplos.tsx`, `automations-data.tsx`, `dashboard-data.ts`. Están en el sitemap y son el destino de las tarjetas del catálogo. | `src/app/ejemplos/**`, `src/lib/*-ejemplos.tsx`, `src/lib/*-data.ts(x)`, `src/app/servicios/pwa/page.tsx` (redirect a `/ejemplos/pwa`), `src/app/sitemap.ts` | Eliminar todo y quitar las referencias y URLs `/ejemplos/*` |
| D6 | **Bug de embudo en las tarjetas del catálogo:** si un servicio tiene `ejemploSlug` o `ejemploUrl`, la tarjeta enlaza al demo externo en vez de a la página `/servicios/[slug]`. | `src/components/servicios/ServiciosCatalogo.tsx` (línea 24) | Al retirar los campos de demo, la tarjeta debe llevar siempre al detalle del servicio |
| D7 | **Menú hamburguesa sin "Iniciar sesión":** en `Sidebar.tsx` la sección "Admin" dice "Panel Admin" y lleva a `/login` (login con Supabase que redirige a `/admin`). No hay acceso visible a un dashboard personal. | `src/components/Sidebar.tsx`, `src/components/Navbar.tsx`, `src/app/login/page.tsx` | Reemplazar la sección "Admin" por "Iniciar sesión" → `/login` → `/mi-panel` (dashboard personal vacío) |
| D8 | **Dashboard admin con datos ficticios:** `src/app/admin/page.tsx` muestra "42 clientes", "+12 %", "18 tareas activas", "$1,240" y `admin/layout.tsx` tiene "Administrador / Sesión Activa" fijo. | `src/app/admin/**`, `src/components/admin/**`, `src/app/api/admin/login/route.ts`, `src/lib/auth.ts`, `src/lib/actions/clients.ts`, `src/lib/actions/kanban.ts` | Eliminar definitivamente todo el panel admin ficticio y su login JWT |
| D9 | **Código muerto / sin uso:** `src/components/home/ReadingProgress.tsx` no se importa en ninguna parte; `src/components/home/hooks/useMousePosition.ts` solo existe duplicado en el demo de landing (`src/app/ejemplos/landing/hooks/useMousePosition.ts`). | Ambos archivos (más el hook `useAdmin` y `hooks/useMousePosition` de `src/lib` si no tienen uso) | Eliminar definitivamente |
| D10 | **Dependencias asociadas a piezas a retirar:** `recharts` solo se usa en `src/app/ejemplos/dashboard/page.tsx`; `embla-carousel-react` solo en `src/app/ejemplos/landing/components/Galeria.tsx`; `@hello-pangea/dnd` solo en el kanban admin; `bcryptjs` y `jsonwebtoken` solo en `src/lib/auth.ts` (usado por `src/app/api/admin/login/route.ts`); `@supabase/supabase-js` no se importa directamente (se usa `@supabase/ssr`); `react-is` a verificar. | `package.json` | Quitar del `package.json` lo que quede sin uso tras ISS-215 (verificar con `npm ls`). Mantener Prisma/`pg` para la analítica |
| D11 | **Modelos legacy en Prisma:** `ChatSession` y `Message` siguen en `prisma/schema.prisma` (restos del chat IA eliminado en ISS-202/207). | `prisma/schema.prisma`, `prisma/migration_add_pageview.sql` | Quitar ambos modelos y revisar la migración con el skill `supabase` |
| D12 | **Archivos ajenos al sitio en `documentacion/`:** `clase-01-interactivo.html` y `clase-01-roles-referencia.html` (~112 KB y ~199 KB), `pwa-ejemplos.md`, `webapp-interactiva.md`, `archived/` (ISS-001–095) e issues legacy sueltos (ISS-096, 180–197). | `documentacion/` | Eliminar definitivamente lo que no corresponda al proyecto (decisión del usuario) |

### 4.3 Inventario de eliminación definitiva

Regla confirmada por el usuario: **todo lo obsoleto se borra definitivamente**, sin carpeta `REVISAR/` ni cuarentena. Lo que no corresponde al proyecto se elimina del repositorio.

**Código y datos a eliminar:**

```
src/
  app/
    ejemplos/                          <- 9 demos de negocio ficticio (61 archivos, ~461 KB)
    servicios/pwa/page.tsx             <- redirect a /ejemplos/pwa
    admin/                             <- dashboard ficticio (layout, page, clientes, kanban)
    api/admin/login/route.ts           <- login JWT admin
  components/
    admin/                             <- AdminSidebar, ClientsTable, KanbanBoard, KanbanCard, KanbanColumn
    home/
      DataDecisionPreview.tsx          <- comparador con métricas inventadas
      ReadingProgress.tsx              <- sin uso
      hooks/useMousePosition.ts        <- sin uso
  lib/
    dashboard-data.ts                  <- datos del demo dashboard (recharts)
    automations-data.tsx               <- datos del demo automations
    pwa-ejemplos.tsx                   <- datos del demo pwa
    webapp-ejemplos.tsx                <- datos del demo webapp
    auth.ts                            <- JWT admin (solo login admin)
    actions/clients.ts                 <- server action del admin ficticio
    actions/kanban.ts                  <- server action del admin ficticio
    hooks/useAdmin.ts                  <- verificar uso; eliminar si depende del admin
  __tests__/
    components/DataDecisionPreview.test.tsx  <- test del componente retirado
```

**Documentación obsoleta a eliminar de `documentacion/`:**

- `clase-01-interactivo.html` y `clase-01-roles-referencia.html` (no pertenecen al sitio).
- `pwa-ejemplos.md` y `webapp-interactiva.md` (datos de demos retirados).
- `archived/` completo (ISS-001–095).
- Issues legacy sueltos: `ISS-096`, `ISS-180` a `ISS-197`.

**Referencias a limpiar en el mismo paso:**

- `src/app/sitemap.ts`: quitar las 7 URLs `/ejemplos/*`.
- `src/lib/services.tsx`: quitar `ejemploSlug`, `ejemploUrl` y `examples[].benefit` inventados.
- `src/components/servicios/ServiciosCatalogo.tsx`: la tarjeta enlaza siempre a `/servicios/[slug]`.
- `src/app/servicios/[slug]/page.tsx`: quitar el bloque "Ejemplo real".
- `src/lib/supabase/middleware.ts`: dejar de proteger `/admin` (y evaluar protección de `/mi-panel`).
- `src/app/login/page.tsx`: redirigir a `/mi-panel` en lugar de `/admin`.
- Tests `HomeEditorialSections.test.tsx`, `HeroSection.test.tsx` y `Sidebar.test.tsx`: actualizar aserciones.

**Dependencias a revisar después de eliminar (ISS-216):**

| Paquete | Uso actual | Acción |
|---|---|---|
| `recharts` | Solo `src/app/ejemplos/dashboard/page.tsx` | Quitar |
| `embla-carousel-react` | Solo `src/app/ejemplos/landing/components/Galeria.tsx` | Quitar |
| `@hello-pangea/dnd` | 3 componentes del kanban admin | Quitar |
| `bcryptjs`, `@types/bcryptjs` | Solo `src/lib/auth.ts` | Quitar |
| `jsonwebtoken`, `@types/jsonwebtoken` | Solo `src/lib/auth.ts` | Quitar |
| `@supabase/supabase-js` | Sin import directo (se usa `@supabase/ssr`) | Confirmar con `npm ls` y quitar si no lo exige `@supabase/ssr` como peer |
| `react-is` | Verificar si lo pide alguna dependencia (p. ej. recharts) | Revisar con `npm ls react-is` |
| `@prisma/adapter-pg`, `pg`, `@prisma/client`, `prisma` | `src/lib/prisma.ts` + analytics | Se mantienen mientras exista la analítica de visitas |

**Impacto de eliminar `src/app/ejemplos/*` y `DataDecisionPreview`:**

- Dejan de existir rutas `/ejemplos/*`; hay que quitarlas de `src/app/sitemap.ts`.
- El test `src/__tests__/components/DataDecisionPreview.test.tsx` y las aserciones de `HomeEditorialSections.test.tsx` que esperan el comparador se eliminan o actualizan en la misma ISS.
- `src/lib/services.tsx` deja de usar `ejemploSlug`/`ejemploUrl` (incluidos los dos enlaces externos actuales, que no se publican como ejemplos).
- `src/app/servicios/[slug]/page.tsx` deja de mostrar el bloque "Ejemplo real" con resultados inventados.
- `src/components/servicios/ServiciosCatalogo.tsx` pasa a enlazar siempre a `/servicios/[slug]`.

---

## 5. Propuesta de reenfoque

### 5.1 Nuevo relato central

- **Antes:** "Ciencia de Datos e IA para PyMEs" + hero con promesas ("Aumentá tus ganancias") + gráfico con porcentajes inventados + catálogo de 14 servicios tecnológicos.
- **Después:** "Problemas reales de tu PyME, resueltos con datos e IA" + secciones que muestran situaciones concretas del dueño (ventas, stock, horas, clientes, IA sin orden) y las soluciones que un Técnico Superior en Ciencia de Datos e IA puede entregar, con el nivel de evidencia y medición explicado.

Tono: claro, rioplatense, sin tecnicismos, sin promesas de porcentajes. La autoridad se demuestra con el método (diagnóstico → línea base → solución → medición) y con casos reales cuando existan. Mientras no haya casos reales publicables, no se inventan: se describe el proceso y qué se mide.

### 5.2 Arquitectura de información de la nueva landing

| Orden | Sección | Contenido | Reemplaza a |
|---|---|---|---|
| 1 | Hero | Titular con foco en el problema ("Ordená los datos de tu negocio y decidí con evidencia, sin planillas imposibles") + subtítulo con el rol (Técnico Superior en Ciencia de Datos e IA, Chascomús y remoto) + 2 CTA (WhatsApp y "Ver soluciones") | HeroSection + HeroHeadlineRotator actuales (ajustar textos) |
| 2 | Problemas frecuentes | 4-6 tarjetas o lista editorial con las problemáticas investigadas (P1-P8 traducidas) y una frase que conecta con la solución. Cifras de contexto con fuente citada o, si no van fuentes, sin cifras. | DataDecisionPreview (se elimina) |
| 3 | Soluciones por caso | S1 a S7 en formato editorial: problema → solución → entregable → cómo se mide. Cada una enlaza a su página en `/servicios/[slug]`. | ServicesSection (reescribir BENEFITS) + SkillsSection (fusionar o simplificar) |
| 4 | Cómo trabajo | 4 pasos honestos: charla inicial → diagnóstico con línea base → implementación → medición y ajuste. | Bloque de pasos de ServicesSection |
| 5 | Sobre mí | Perfil real: Tecnicatura Superior en Ciencia de Datos e IA (ISFDyT N.º 57), desarrollo full-stack, experiencia real. Mantener el manifiesto. | AboutSection (ajustes menores) |
| 6 | Preguntas frecuentes | Actualizar con dudas del nuevo enfoque: "¿Qué necesito tener?", "¿Cuánto tarda?", "¿Cómo se mide el resultado?", "¿Trabajás fuera de Chascomús?" | FAQSection + faq-data |
| 7 | Contacto | WhatsApp con mensaje precargado orientado a problema | ContactSection |
| 8 | Menú hamburguesa | Secciones + "Explorar" (Soluciones / Catálogo) + **"Iniciar sesión"** (→ `/mi-panel`) + Preferencias | Sidebar (ajustar sección Admin) |

### 5.3 Catálogo de servicios

- Nueva lista de soluciones (S1-S8) como eje; los 11 servicios de sistemas pasan a una sección secundaria "Sistemas web y aplicaciones" o se agrupan bajo una única página "Desarrollo web a medida" con sus variantes.
- Cada servicio responde: **qué problema resuelve**, **qué incluye**, **cómo se mide**, **para quién es**, **qué se necesita del lado del negocio** y **siguiente paso (WhatsApp)**.
- Sin `examples[].benefit` inventados. Se elimina la palabra "Ejemplo real" mientras no haya casos reales.
- Los complejidad/plazos ("Complejidad Baja/Media/Alta") se mantienen solo si reflejan rangos realistas; plasmar tiempos orientativos sin compromiso.
- Se puede sumar una sección "Casos" (vacía o con proyectos reales del usuario cuando los autorice) sin inventar nada.

### 5.4 "Iniciar sesión" y dashboard personal vacío

Decisiones tomadas:

- **Menú hamburguesa (`Sidebar.tsx`):** reemplazar la sección "Admin / Panel Admin" por "**Iniciar sesión**" que navegue a `/login`. También agregar el acceso en el menú de escritorio (`Navbar.tsx`) como enlace discreto.
- **Ruta del panel:** `/mi-panel`, con verificación de sesión Supabase (reutiliza el login existente de `/login`).
- **Login (`src/app/login/page.tsx`):** tras iniciar sesión redirige a `/mi-panel` en lugar de `/admin`.
- **Estado vacío honesto en `/mi-panel`:** saludo, explicación de que el panel personal está en construcción y qué va a mostrar (mis datos, mis tableros, mis solicitudes), CTA para volver a las soluciones o escribir por WhatsApp, y botón de cerrar sesión. Sin métricas ficticias.
- **`/admin`:** se elimina definitivamente junto con su API JWT (`src/app/api/admin/login/route.ts`), server actions (`clients.ts`, `kanban.ts`), `src/lib/auth.ts`, componentes y rutas. El middleware deja de proteger `/admin` y protege `/mi-panel` si corresponde.

### 5.5 Qué NO se va a hacer en este reenfoque

- No se rediseña la identidad visual completa ni la paleta: se mantiene la estética "cuaderno científico" actual (decisión confirmada).
- No se guarda nada en cuarentena: lo obsoleto se elimina definitivamente (decisión confirmada).
- No se toca el esquema de base de datos ni la analítica sin ISS y sin skill `supabase`; los modelos `ChatSession`/`Message` se quitan en ISS-221 con esa revisión.
- No se hace deploy a Vercel hasta que el usuario lo pida.

---

## 6. Plan de issues propuesto

Todas siguen el workflow obligatorio (`documentacion/README.md`): ISS doc → rama `feature/ISS-XXX-*` → `modern-web-guidance` para frontend → implementar → `npm test && npm run build` → commit → PR → merge. La numeración arranca en ISS-214.

| ISS | Título | Qué hace | Archivos principales | Depende de |
|---|---|---|---|---|
| **ISS-214** | Investigación de mercado y plan maestro de reenfoque | Crear este documento y actualizar `ISSUES.md` con la hoja de ruta. Solo documentación, sin código. | `documentacion/PLAN_MAESTRO_REENFOQUE.md`, `documentacion/ISSUES.md` | — |
| **ISS-215** | Eliminación definitiva de código y contenido obsoleto | Borrar `src/app/ejemplos/**` (61 archivos), `src/app/servicios/pwa/page.tsx`, `DataDecisionPreview.tsx` y su test, `ReadingProgress.tsx`, `useMousePosition.ts`, `useAdmin.ts`, `lib/dashboard-data.ts`, `automations-data.tsx`, `pwa-ejemplos.tsx`, `webapp-ejemplos.tsx`, `src/components/admin/**`, `src/app/admin/**`, `src/app/api/admin/login/route.ts`, `src/lib/actions/clients.ts`, `kanban.ts`, `src/lib/auth.ts`. Quitar referencias en `sitemap.ts`, `services.tsx`, `ServiciosCatalogo.tsx`, `servicios/[slug]/page.tsx`, `HomeLayout.tsx`, `middleware.ts` y `login/page.tsx` (redirigir a `/mi-panel`). Actualizar tests. | `src/**` | ISS-214 |
| **ISS-216** | Limpieza de dependencias sin uso | Quitar del `package.json` `recharts`, `embla-carousel-react`, `@hello-pangea/dnd`, `bcryptjs`, `jsonwebtoken`, `@types/bcryptjs`, `@types/jsonwebtoken`, `@supabase/supabase-js` (verificar con `npm ls`) y `react-is` si queda sin uso. Mantener Prisma/`pg` para analítica. `npm ls` + build. | `package.json`, `package-lock.json` | ISS-215 |
| **ISS-217** | Nueva landing por problemas y soluciones | Reescribir Hero, HeroHeadlineRotator, sección "Problemas frecuentes" (P1-P8 traducidas), "Soluciones por caso" (S1-S8), "Cómo trabajo" (4 pasos), AboutSection con "Técnico Superior en Ciencia de Datos e IA", FAQSection/`faq-data.ts` y ContactSection. Sin métricas inventadas. Tests actualizados. | `src/components/home/**`, `src/data/faq-data.ts`, `src/__tests__/components/**` | ISS-215 |
| **ISS-218** | Catálogo de servicios por solución | Reordenar `services.tsx`: S1-S8 como eje principal, sistemas web como vehículo secundario; sin `examples[].benefit` inventados ni bloque "Ejemplo real"; tarjetas siempre a `/servicios/[slug]`. Actualizar `ServiciosCatalogo.tsx`, `servicios/page.tsx`, `servicios/[slug]/page.tsx`, `structured-data.ts`. | `src/lib/services.tsx`, `src/components/servicios/**`, `src/app/servicios/**`, `src/lib/structured-data.ts` | ISS-215, ISS-217 |
| **ISS-219** | Menú hamburguesa: "Iniciar sesión" | Reemplazar la sección "Admin" de `Sidebar.tsx` por "Iniciar sesión" (→ `/login`); agregar acceso discreto en `Navbar.tsx` de escritorio y revisar `popoverTarget`/`aria-controls`. Actualizar tests de `Sidebar`. | `Sidebar.tsx`, `Navbar.tsx`, `Sidebar.test.tsx` | ISS-215 |
| **ISS-220** | Dashboard personal vacío (`/mi-panel`) | Crear ruta protegida `/mi-panel` con estado vacío honesto, verificación de sesión Supabase, botón de cerrar sesión, `/login` redirigido a `/mi-panel`. Sin métricas ficticias. Tests de render del estado vacío. | `src/app/mi-panel/page.tsx` (nuevo), `src/app/login/page.tsx`, `middleware.ts`, tests | ISS-219 |
| **ISS-221** | Prisma legacy y limpieza de documentación | Quitar `ChatSession` y `Message` de `prisma/schema.prisma`, revisar `prisma/migration_add_pageview.sql` con skill `supabase`. Eliminar de `documentacion/`: `clase-01-*.html`, `pwa-ejemplos.md`, `webapp-interactiva.md`, `archived/**` (ISS-001–095), issues legacy sueltos (ISS-096, 180–197). Actualizar `README.md`, `arquitectura.md` e `ISSUES.md` con el stack real y sin enlaces muertos. | `prisma/schema.prisma`, `documentacion/**` | ISS-218 |
| **ISS-222** | SEO y datos estructurados del reenfoque | Actualizar metadatos (`layout.tsx`, `page.tsx`), `sitemap.ts`, `structured-data.ts` y Open Graph al nuevo posicionamiento, sin URLs muertas. Verificar robots. | `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`, `src/lib/structured-data.ts` | ISS-217, ISS-218 |
| **ISS-223** | QA visual y accesibilidad | Revisión en 320/375/768/1280/1920, teclado, contraste, `prefers-reduced-motion`, revisión de todos los textos sin porcentajes inventados, prueba de menú y login. | — | ISS-217 a ISS-222 |

Notas de orden:

- **ISS-214 y ISS-215 son el primer paso real.** Eliminar primero evita construir sobre contenido que se va a retirar.
- ISS-217 y ISS-218 pueden ir separadas para que cada PR sea revisable y testeable.
- Si el usuario prefiere un solo PR grande, se puede fusionar ISS-217+218+219+220, pero no se recomienda: el workflow exige tests y build en cada paso.

---

## 7. Decisiones tomadas y supuestos vigentes

### 7.1 Decisiones confirmadas por el usuario

1. **Eliminación definitiva**, sin carpeta `REVISAR/` ni cuarentena: todo lo obsoleto se borra.
2. **`/admin` ficticio:** se elimina definitivamente (rutas, componentes, server actions y login JWT).
3. **Dashboard personal:** ruta `/mi-panel`, reutilizando el login Supabase de `/login`; `/login` redirige a `/mi-panel` tras autenticar.
4. **Identidad visual:** se mantiene la estética "cuaderno científico" actual; solo cambia contenido y estructura.
5. **Título profesional:** presentar a Alexis Galván como **Técnico Superior en Ciencia de Datos e IA**.
6. **Sin datos inventados:** no se publican métricas, porcentajes ni casos ficticios; se retiran también los dos `ejemploUrl` externos del catálogo.
7. **Deploy:** no se hace deploy a Vercel salvo pedido explícito.

### 7.2 Supuestos asumidos (pendientes de confirmación explícita)

1. **Alcance:** Argentina (Chascomús presencial + remoto) con mención a Sudamérica hispana.
2. **Precios:** no se publican precios orientativos por ahora.
3. **Limpieza de `documentacion/`:** se borran `clase-01-interactivo.html`, `clase-01-roles-referencia.html`, `pwa-ejemplos.md`, `webapp-interactiva.md`, `archived/` (ISS-001–095) e issues legacy sueltos (`ISS-096`, `ISS-180`–`ISS-197`).
4. **Proyectos externos:** los enlaces a `https://bts-arg.vercel.app/` y `https://profesional-a-domicilio.vercel.app/` no se publican como ejemplos en el catálogo.

---

## 8. Fuentes consultadas

**Argentina — PyMEs y coyuntura**

- Chubb, *Barómetro de Pymes 2025* — https://www.chubb.com/content/dam/chubb-sites/chubb-com/ar-es/empresas/recursos/estudio-barometro-pymes-arg-v2.pdf
- Taquion, *Informe PyMEs*, septiembre 2025 — https://la5pata.com.ar/wp-content/uploads/2025/09/Taquion-InformePyMEs-Diseno-Septiembre2025.pdf
- ENAC, *Encuesta de Expectativas Económicas PyME*, T1 2026 — http://enac.org.ar/download/multimedia.archivo.b8e975fc405a4594.YXJjaGl2by5wZGY%3D.pdf
- ENAC, *Encuesta de Expectativas Económicas PyME*, T2 2026 — http://enac.org.ar/download/multimedia.archivo.afcae5e2a1e5ce1f.YXJjaGl2by5wZGY%3D.pdf
- ENAC, *Encuesta de Expectativas Económicas PyME*, T3 2026 — https://enac.org.ar/download/multimedia.archivo.9ed5a0b3cca99c45.YXJjaGl2by5wZGY%3D.pdf
- CAME, *Encuesta ICAF 2025* — https://www.redcame.org.ar/novedades/14227/encuesta-icaf-2025-financame-informe-de-resultados
- nadÍA (CEPE Di Tella y Fundar), *Encuesta nacional sobre adopción de IA en PyMEs de la Argentina*, abril 2026 — http://nadia.ar/extras/nadia_encuesta_pymesARG2026.pdf
- Banco Mundial, *Latin America & Caribbean Economic Update*, octubre 2026 — https://documents1.worldbank.org/curated/en/099100526213586183/pdf/P516409-efd581da-b8cd-4b2c-a393-00b61ed67105.pdf
- CESBA, *Índice de Exposición Ocupacional a la IA Generativa*, 2026 — https://www.cesba.gob.ar/wp-content/uploads/2026/08/Informe-completo-CESBA-Indice-de-Exposicion-Ocupacional-a-la-Inteligencia-Artificial-Generativa.pdf
- Territorio Empresas MAPFRE, *IA en la PyME latinoamericana*, junio 2026 — https://territorioempresas.mapfre.com/ia-en-la-pyme-latinoamericana-productividad-sin-gobierno-nueva-superficie-de-riesgo
- StorySelling, *Gestionar una PyME: desafíos reales y soluciones posibles*, mayo 2025 — https://www.storyselling.la/blog/gestionar-una-pyme-desaf%C3%ADos-reales-y-soluciones-posibles
- BCNSoft, *Problemas de gestión en PyMEs*, mayo 2026 — https://bcnsoft.com.ar/blog/observatorio-bcnsoft-problemas-gestion-pymes/
- AWAM, *Dejar Excel para gestionar una PyME*, mayo 2026 — https://www.awam.lat/blog/dejar-excel-gestionar-pyme-whatsapp

**Agencias y precios en Argentina**

- Agencia Digital, *Tarifario Marketing Digital Argentina 2026* — https://agenciadigital.com.ar/tarifario-marketing-digital-argentina
- Web360, *Precios reales: agencia de marketing digital Argentina 2026* — https://web360.com/blog/marketing-digital/cuanto-cuesta-contratar-una-agencia-de-marketing-digital-en-argentina-guia-2026
- SODI, *Cuánto cobra una agencia de marketing digital en Argentina* — https://sodi.com.ar/blog/cuanto-cuesta-agencia-de-marketing-digital-argentina
- Centauri Agency, *Precios* (noviembre 2026) — https://centauriagency.com/es/precios
- BacchisWork, *¿Cuánto cuesta una página web en Argentina?* — https://bacchiswork.com.ar/cuanto-sale-una-pagina-web-en-argentina/

**Sudamérica hispana**

- BID, *Las pymes frente al reto de la digitalización*, agosto 2026 — https://publications.iadb.org/publications/spanish/document/Las-pymes-frente-al-reto-de-la-digitalizacion-El-esfuerzo-de-America-Latina-por-acelerar-la-digitalizacion-de-sus-empresas-pequenas-y-medianas.pdf
- CEPAL, Observatorio de Desarrollo Digital, *Economía de Internet: crecimiento con poca presencia de pymes*, 2024 — http://desarrollodigital.cepal.org/es/datos-y-hechos/economia-de-internet-crecimiento-con-poca-presencia-de-pymes
- CEPAL y CENIA, *Índice Latinoamericano de Inteligencia Artificial (ILIA) 2026* — https://repositorio.cepal.org/server/api/core/bitstreams/7fa5f56a-cc23-4468-ad32-089c7c5ccbdc/content
- El Economista (México), *La adopción de IA en América Latina deja atrás a las pequeñas empresas*, octubre 2026 — http://www.eleconomista.com.mx/tecnologia/adopcion-inteligencia-artificial-america-latina-deja-pequenas-empresas-20261020-839538.html
- KAS y Diálogo Político, *Las pymes en Latinoamérica*, 2022 — https://www.kas.de/documents/273967/34002953/LAS+PYMES+EN+LATINOAMERICA.pdf
- ICC, *Exportaciones digitales de las MiPyMEs de Argentina, Brasil, Colombia y México*, 2024 — https://iccwbo.org/wp-content/uploads/sites/3/2024/03/2024-ICC-MSME-Digital-Trade-in-Latin-America-SPA.pdf

**Mercado laboral**

- OPSSI-CESSI, *Reporte Industria del Software*, noviembre 2026 — https://cessi.org.ar/wp-content/uploads/2026/11/Reporte-Industria-Software-OPSSI-octubre-2026.pdf
- Coderhouse, *Perfiles tecnológicos más demandados en Argentina*, octubre 2026 — https://www.coderhouse.com/ar/coderlibrary/perfiles-tecnologicos-mas-demandados-argentina
- tienequehaberalgomas.com, *El estado del trabajo remoto en data (2026)* — https://tienequehaberalgomas.com/trabajo-remoto-en-data
- tienequehaberalgomas.com, *Mercado laboral de Datos en Latinoamérica*, noviembre 2026 — https://tienequehaberalgomas.com/trabajos/mercado-datos
- IDEA y Seeds, *Descifrando el Mapa Laboral Argentino 2026* — https://www.idea.org.ar/wp-content/uploads/2026/09/Descifrando-el-Mapa-Laboral-Argentino-2026-IDEA-y-Seeds.pdf

**Documentación interna del proyecto**

- `documentacion/README.md` — workflow obligatorio.
- `documentacion/arquitectura.md` — arquitectura, deuda técnica y variables de entorno.
- `documentacion/ISSUES.md` — historial de issues cerradas (última: ISS-213).
- `AGENTS.md` — reglas del agente para este repositorio.
