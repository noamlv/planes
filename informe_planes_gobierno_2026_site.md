# Informe técnico comparativo de planes de gobierno 2026–2031
**Enfoque sectorial:** energía, empleabilidad y ejes sociales (salud, economía, seguridad, educación)  
**Documento de trabajo:** material informativo para trabajadores del sector energético en el Perú.  

---

## 0) Estructura del sitio web (IA-ready para Codex)

### Navegación (header)
- Inicio
- Metodología
- Comparador
- Partidos
- Matrices
- Sector energía (implicancias laborales)
- Descargas / Fuentes

### Páginas y rutas sugeridas
- `/` (Inicio + resumen ejecutivo + acceso rápido a comparador)
- `/metodologia`
- `/comparador` (filtros + vista comparativa por ejes)
- `/partidos` (índice)
- `/partidos/ahora-nacion`
- `/partidos/fuerza-popular`
- `/partidos/renovacion-popular`
- `/partidos/pais-para-todos`
- `/matrices` (matriz comparativa + matrices estratégicas)
- `/sector-energia` (conclusiones, perfiles técnicos, viabilidad e implicancias)
- `/descargas` (PDF / datos / versión de impresión)

### Componentes (para front-end)
- `Hero`
- `ResumenEjecutivo`
- `TarjetasPartido`
- `ComparadorEjes` (tabla + cards responsive)
- `FichaEje` (estrategia, propuestas, lectura técnica, concreción, viabilidad)
- `Matrices` (tablas con sticky header)
- `SectorEnergia` (implicancias laborales + perfiles)
- `Callouts` (alertas: nivel de concreción/viabilidad)
- `Footer`

### Sistemas de filtros (comparador)
- Filtro por **Eje**: energía / empleabilidad / salud / economía / seguridad / educación
- Filtro por **Partido**: Ahora Nación / Fuerza Popular / Renovación Popular / País para Todos
- Filtro por **Nivel de concreción**: alto / medio / bajo
- Filtro por **Viabilidad**: media-alta / media / media-baja
- Toggle: **Mostrar solo “medidas concretas”**
- Toggle: **Mostrar “implicancias para sector energía”**

---

## 1) Contexto y propósito (Inicio)

### Título
**Informe técnico comparativo de planes de gobierno 2026–2031**

### Bajada (subtítulo)
Comparativo sectorial para informar a trabajadores del sector energético en el Perú: energía, empleabilidad y ejes sociales (salud, economía, seguridad, educación).

### Objetivo del documento
- Comparar propuestas explícitas de cuatro planes de gobierno por seis ejes temáticos.
- Identificar medidas concretas, metas, instrumentos, reformas institucionales y lineamientos verificables.
- Traducir el contenido hacia implicancias laborales para el sector energético.

### Alcance y limitaciones
- Se analizan únicamente propuestas explícitas; **no se infiere** cuando el plan no desarrolla un eje.
- Existe heterogeneidad en el nivel de detalle entre planes, lo que afecta comparabilidad en profundidad.

---

## 2) Metodología y criterios de análisis (`/metodologia`)

### Metodología de análisis
El comparativo se elaboró mediante revisión documental de cuatro planes de gobierno, identificando propuestas explícitas por partido en seis ejes: energía, empleabilidad, salud, economía, seguridad y educación. Se priorizaron medidas concretas, metas, instrumentos, reformas institucionales y lineamientos programáticos verificables. No se incorporaron inferencias cuando el plan no desarrolló un eje de forma explícita. Como limitación, se reconoce heterogeneidad en el nivel de detalle entre planes, lo que afecta la comparabilidad de profundidad, aunque no impide la comparación temática.

### Fuentes analizadas
- Plan de gobierno de **Ahora Nación**
- Plan de gobierno de **Fuerza Popular**
- Plan de gobierno de **Renovación Popular**
- Plan de gobierno de **País para Todos**

### Unidad de análisis
- Propuestas explícitas por partido en 6 ejes: **energía, empleabilidad, salud, economía, seguridad y educación**.

### Criterios usados en la lectura técnica (estándar)
- Tipo de intervención: gobernanza/regulación, acceso/cobertura, oferta/transición, territorial/productiva, digitalización/interoperabilidad, control/justicia, etc.
- **Nivel de concreción**: alto / medio / bajo
- **Viabilidad de implementación**: media-alta / media / media-baja

---

## 3) Comparador principal (`/comparador`)

### Vista recomendada
- Tabla comparativa por eje (fila = eje, columnas = partidos).
- Al hacer click: despliega ficha de cada partido en ese eje (estrategia + propuestas + lectura técnica + concreción + viabilidad).

### Ejes comparados
- Energía
- Empleabilidad
- Salud
- Economía
- Seguridad
- Educación

---

## 4) Partidos (fichas completas)

> En cada ficha: **Síntesis general** + **Propuestas por ejes** + **Lectura técnica** + **Conclusión por partido** + **Conclusión para trabajadores del sector energía**.

---

# 4.1) Ahora Nación (`/partidos/ahora-nacion`)

## Síntesis general del enfoque del plan
- Enfoque de planificación sectorial y territorial con estructura programática por dimensiones y sectores. Se centra en la descentralización productiva ("Todo el poder a las regiones") y la industrialización basada en el valor agregado y la innovación tecnológica.
- Presenta diagnósticos y problemas sectoriales con orientación a metas, actividades e indicadores.
- Integra crecimiento económico, sostenibilidad, descentralización productiva y equidad territorial.

---

## Eje 1: Energía
**Estrategia del eje:** Garantizar el acceso universal a energía moderna, sostenible y asequible, como condición habilitante del desarrollo humano y productivo.

### Propuestas
- Programa Nacional de Energía Rural y Amazónica (solar, eólica, microhidro, biomasa), con participación comunitaria.
- Modernización y ampliación de transmisión y distribución; reducción de pérdidas y mejora de calidad del servicio.
- Uso productivo de energía en zonas rurales (agroindustria, refrigeración, transformación primaria).
- Transición energética: renovables no convencionales, eficiencia; industria de hidrógeno verde; expansión solar/eólica.
- Plataforma Energética del Norte (Piura, Lambayeque, Cajamarca) para proyectos hidroeléctricos, solares e hidrógeno verde.
- Fortalecer BONOGAS.
- Meta: construcción de 10 parques solares.

### Lectura técnica
- Gobernanza/regulación: identifica fragmentación institucional y plantea fortalecimiento de gobernanza sectorial.
- Acceso/cobertura: brechas rural/amazónica.
- Oferta/transición: soluciones descentralizadas como complemento de la red.
- Territorial/productiva: conecta minería/energía con empleo digno y desarrollo regional.
- **Concreción:** Alta  
- **Viabilidad:** Media (alta ambición; requiere coordinación, financiamiento y resolución regulatoria/territorial)

---

## Eje 2: Empleabilidad
**Estrategia del eje:** Empleo decente como norma al 2031; tres problemas: brecha formación–demanda, informalidad/precariedad, empleo precario/subempleo.

### Propuestas (por problema)
**1) Brecha formación–demanda (juventud)**
- Primer empleo juvenil formal con subsidios y beneficios tributarios.
- Emprendimiento juvenil: capital semilla + capacitación + acompañamiento.
- Orientación vocacional y laboral fortalecida en secundaria e IES/UP públicas.

**2) Informalidad y precariedad**
- Seguro Laboral Solidario para informales no afiliados.
- Programa Nacional de “Patrocinio” para trabajadores informales del sector formal.
- Fortalecer SUNAFIL y articular con gobiernos locales y gremios.
- Plataforma nacional de bolsa de trabajo vinculada a oferta educativa.

**3) Empleo precario/subempleo**
- Programa Nacional de Desarrollo Productivo y Formalización para MYPE urbanas y rurales.
- Régimen tributario–laboral–municipal simplificado.
- Reformar FONDOEMPLEO.
- Promover empleos verdes y de alta demanda regional.
- Inversión pública intensiva para empleo temporal.

### Lectura técnica
- Inserción juvenil con incentivos + emprendimiento.
- Intermediación laboral vinculada a sistema educativo.
- Formalización/productividad MYPE con régimen simplificado.
- Fiscalización/cumplimiento: SUNAFIL + inspecciones integradas.
- Protección social/transición: seguro y patrocinio.
- **Concreción:** Alta  
- **Viabilidad:** Media (financiamiento + capacidad institucional + cambios normativos; efectos estructurales a mediano plazo)

---

## Eje 3: Salud
**Estrategia:** atención primaria efectiva y cierre de brechas territoriales; redes integradas, telemedicina, inversión en primer nivel.

### Propuestas
- Integración MINSA–GORE–EsSalud–privados.
- Sistema único de referencia/contrarreferencia.
- Historias clínicas interoperables a nivel nacional.
- Meta: HCE interoperable 100% (público/privado) al 2031.
- Fortalecer primer nivel (capacidad resolutiva, RR.HH., equipamiento).
- Telemedicina para continuidad y acceso.
- Infraestructura primer nivel.
- Prevención y salud pública (vacunación, anemia, nutrición, salud mental).

### Lectura técnica
- Gobernanza: integración operativa + referencia/contrarreferencia.
- Digitalización: HCE interoperable.
- Acceso/calidad: primer nivel + telemedicina.
- **Concreción:** Alta  
- **Viabilidad:** Media (interoperabilidad, conectividad, ciberseguridad, RR.HH., financiamiento sostenido)

---

## Eje 4: Economía
**Estrategia:** estabilidad macro, empleo digno y crecimiento con equidad territorial; Estado promotor y articulación con sector privado.

### Propuestas
- Autonomía BCRP; senda de reducción del déficit vía recaudación/eficiencia.
- Autoridad Nacional de Obras Públicas.
- Ciudades modelo descentralizadas.
- Marco claro para APP; infraestructura logística (puertos, carreteras, ferrocarril).
- Inclusión financiera y rol del Banco de la Nación.

### Lectura técnica
- Macro-fiscal + territorial/infraestructura + competitividad + inclusión financiera.
- **Concreción:** Medio–Alto  
- **Viabilidad:** Media

---

## Eje 5: Seguridad
**Estrategia al 2031:** familias sin extorsión ni violencia; autoridad estatal recuperada; control penitenciario y reinserción. 4 problemas: articulación, desempeño PNP, crimen organizado/corrupción, gestión penitenciaria.

### Propuestas (resumen)
- Nueva ley del Sistema Nacional de Seguridad Ciudadana y Lucha contra la Criminalidad.
- Observatorios fortalecidos e interoperabilidad.
- Sistema interoperable PNP–MP–PJ–INPE.
- Reforma PNP: admisión dirigida por universidad top 5; polígrafo; meritocracia; anticorrupción; “shock” de inversiones; PNP como pliego por resultados.
- Extorsión/minería ilegal: delito de mensajes extorsivos; PNP–UIF; enlaces bancos/telcos; estandarizar denuncias; trazabilidad oro–REINFO; laboratorio INGEMMET; banco de ADN mineral; unidades en DIRMEAMB.
- Penitenciario: concurso meritocrático para presidente INPE; escáneres; inteligencia; profesionalización (incluye polígrafo); retiro progresivo de penales de ciudades.

### Lectura técnica
- Gobernanza + reforma PNP + inteligencia financiera/operativa + control penitenciario.
- **Concreción:** Alta  
- **Viabilidad:** Media (coordinación, inversión y control anticorrupción)

---

## Eje 6: Educación
**Estrategia:** aprendizajes reales e igualdad territorial; escuelas seguras/conectadas; docentes valorados; educación superior pertinente; gestión descentralizada.

### Propuestas (resumen)
- Trayectorias educativas completas + EIB.
- Primera infancia articulada (Cuna Más, visitas, acompañamiento).
- Estándares mínimos de educabilidad (agua, luz, conectividad, alimentación, soporte emocional).
- Tutoría personalizada y recuperación pedagógica.
- Formación docente + acompañamiento en aula + bienestar docente.
- Educación superior: red territorial, técnica/tecnológica, formación dual, movilidad académica, reforma universitaria + SUNEDU.
- Salud mental y orientación en escuelas; autonomía escolar; residencias docentes rurales.

### Lectura técnica
- Acceso/permanencia y equidad; calidad de aprendizajes; capital docente; empleabilidad vía superior.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Conclusión por partido (Ahora Nación)
Ahora Nación plantea una agenda de desarrollo con énfasis territorial y sectorial, donde energía, empleo y servicios sociales se articulan como “condiciones habilitantes” del bienestar y la productividad. En energía, combina acceso universal, modernización de redes, soluciones descentralizadas y transición energética (incluye renovables no convencionales e hidrógeno verde), junto con un bloque explícito de gobernanza sectorial. En empleo, prioriza inserción juvenil, formalización y productividad MYPE. En salud, refuerza integración de servicios y digitalización (HCE interoperable), además de primer nivel y telemedicina.

### Medidas concretas destacadas
**Energía**
- Programa Nacional Energía Rural y Amazónica (solar/eólica/microhidro/biomasa).
- Modernización transmisión/distribución; reducción de pérdidas; calidad/tarifas justas.
- Uso productivo rural.
- Transición energética + hidrógeno verde.
- BONOGAS.
- Plataforma Energética del Norte.

**Gobernanza Energía y Minas**
- Rectoría y articulación MINEM–GORE–GL.
- Diálogo territorial permanente.
- Transparencia de canon/regalías.
- Planificación territorial vinculante.

**Empleo**
- Primer empleo joven + emprendimiento.
- SUNAFIL e inspecciones integradas.
- Régimen simplificado + formalización/productividad MYPE.
- Bolsa de empleo vinculada a educación.

### Conclusión para trabajadores del sector energía
Activa demanda laboral por:
1) transmisión/distribución (obras, O&M),
2) electrificación rural/amazónica descentralizada (instalación, operación, mantenimiento),
3) transición energética (solar/eólica/hidrógeno verde).
Perfiles relevantes: técnicos de redes/subestaciones, electricistas industriales, mantenimiento electromecánico, operadores, instrumentistas/soldadores, SST y roles asociados a medición/operación.

---

# 4.2) Fuerza Popular (`/partidos/fuerza-popular`)

## Síntesis general del enfoque del plan
Plan “Perú con Orden (2026–2031)”: Orden, Económico y Social. El orden es condición para invertir, emprender y generar empleo formal.
- Enfoque de orden, inversión, crecimiento y empleo formal.
- Bloques sectoriales definidos (incluye Energía e Hidrocarburos).
- Prioriza estabilidad, simplificación y capacidad de gestión.

---

## Eje 1: Energía
**Estrategia:** matriz más limpia y segura; cerrar brechas (rural); destrabe transmisión; seguridad energética; reforma operativa Petroperú; oleoducto; control contrabando.

### Propuestas
- Renovables no convencionales + hidrógeno verde; electrificación rural (selva/aislados).
- Ejecutar USD 3,000 millones pendientes en transmisión; APP en distribuidoras regionales.
- Fondo de Compensación Energética para comunidades en áreas de proyectos.
- Fast track para grandes proyectos energéticos.
- Tarifas sociales y electrificación masiva; soluciones autónomas.
- Petroperú: foco refinamiento/distribución; vender activos no estratégicos.
- Oleoducto Norperuano: separar y gestionar técnicamente con operador especializado.
- Polo Energético del Norte; Gasoducto Sur Andino integrado.
- Exploración/explotación con reglas estables.
- Trazabilidad digital y control contra contrabando; reservas estratégicas.

### Lectura técnica
- Reordenamiento Petroperú/ONP + expansión oferta + infraestructura estratégica + seguridad de mercado (trazabilidad/contrabando).
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 2: Empleabilidad
**Estrategia:** empleo formal por “Orden Económico”: shock desregulatorio, digitalización del Estado, fortalecimiento MYPE.

### Propuestas (resumen)
- Ventanilla Única con IA, “Cero Colas”, silencio positivo, plazos máximos, eliminación de procedimientos.
- PROMPYME (viceministerial PCM) integrando programas + inteligencia de mercados/estadística MYPE.
- “Licencia 0” para MYPE.
- Manual Nacional de Inspección.
- Plan Nacional de Promoción y Formalización MYPE como política de Estado.
- Crédito para mujeres emprendedoras + incubación.
- Crédito tributario 50% por pagos a practicantes.
- Compras MyPerú (presupuesto mínimo anual).
- MYPE Digital, herramientas gerenciales, logística MYPE.

### Lectura técnica
- Demanda: destrabe inversión por shock desregulatorio.
- MYPE: entrada simple + institucionalidad + productividad.
- Financiamiento/mercado: crédito + factoring + compras públicas.
- Empleo joven: incentivo tributario + capital semilla.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 3: Salud
**Estrategia:** prevención/promoción; primer nivel; telemedicina; rectoría MINSA; interoperabilidad HCE ligada a DNI.

### Propuestas
- Centros materno-infantiles rurales; programa anemia/desnutrición; CLAS; padrón nominal interoperable.
- Telemedicina nacional; “citas prontas”.
- Rectoría MINSA; separación financiamiento/prestación.
- Interoperabilidad total HCE ligada al DNI.

### Lectura técnica
- Prevención + acceso (telemedicina) + gobernanza y digitalización.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 4: Economía
**Estrategia:** disciplina fiscal, independencia BCRP, shock desregulatorio y digitalización para competitividad.

### Lectura técnica
- Meta déficit 1% al 2031; digitalización; destrabe con metas de reducción de tiempos y procedimientos.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 5: Seguridad
**Estrategia:** Orden Ciudadano: prevención temprana + tecnología + capacidades policiales + crimen organizado + flagrancia + control penitenciario.

### Propuestas (resumen)
- Prevención temprana; Consejo Presidencial; empleo joven; BAPES; recuperación de espacios.
- Drones, reconocimiento facial, botón de pánico, “Perú con Orden”.
- C5i interconectados; comando unificado; comandos mixtos; unidades inteligencia contra extorsión MYPE.
- Flagrancia express y ampliación a delitos complejos.
- Sistema integrado de información criminal; comisión reforma judicial.
- Cárceles productivas (APP); bloqueo señales; trabajo comunitario penitenciario.
- Primeros 100 días: 1,000 patrulleros inteligentes; 10,000 cámaras; 200 comisarías.

### Lectura técnica
- Prevención + tecnología-operativa + crimen organizado + justicia/cárceles + metas corto plazo.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Conclusión por partido (Fuerza Popular)
Estructura su plan alrededor de “Orden” como condición para inversión y empleo formal. Eje transversal: shock desregulatorio y digitalización con metas explícitas. En energía: transición renovable + ejecución de transmisión/distribución + seguridad energética (Petroperú/ONP, reservas, control contrabando). En seguridad: paquete operativo y metas de corto plazo (“primeros 100 días”).

### Conclusión para trabajadores del sector energía
Demanda laboral por:
- Transmisión/distribución (obras, mantenimiento y operación; proveedores).
- Transición energética (instalación y O&M solar/eólica; SST).
- Hidrocarburos y seguridad energética (operación/mantenimiento/seguridad industrial; cumplimiento; trazabilidad).

---

# 4.3) Renovación Popular (`/partidos/renovacion-popular`)

## Síntesis general del enfoque del plan
Partido humanista y cristiano; énfasis en bien común, libertades y seguridad jurídica. Buen Gobierno eficiente/trasparente; reactivación por sectores; prioridad alimentación, educación, salud y seguridad; medidas drásticas anticorrupción.

---

## Eje 1: Energía
**Estrategia:** Plan Energético Nacional; energía limpia (hidro + eólica/solar); concesiones; electrificación rural; masificación gas y gaseoductos regionales.

### Propuestas
- Priorizar hidroeléctrica; impulsar eólica/solar.
- Concesiones generación/transmisión/distribución.
- Electrificación rural con incentivos a inversión privada.
- Gas de Camisea para demanda interna; gaseoductos regionales; distribución “hasta la puerta”.
- Usar gas natural para proyectos de agua/desagüe e irrigación en costa.

### Lectura técnica
- **Concreción:** Medio  
- **Viabilidad:** Media-baja a media (falta “cómo”: cartera, cronograma, instrumentos y metas parametrizadas)

---

## Eje 2: Empleabilidad
**Estrategia:** productividad/industrialización + PYMEs (formalización, asociatividad, clusters) + ingresos directos (retribución por horas).

### Propuestas
- Incentivos tributarios (TLC) para instalación industrial.
- Instituto de Promoción y Desarrollo de PYMEs; CERTIPYME.
- Banco Pyme (capital privado).
- Retribución por horas en zonas rurales y trabajos comunales urbanos.
- Artesanía y trabajo familiar con insumos regionales.

### Lectura técnica
- **Concreción:** Bajo–Medio  
- **Viabilidad:** Media (depende de formalización efectiva e inversión)

---

## Eje 3: Salud
**Estrategia:** priorizar pobres; medicamentos esenciales; fortalecer primer nivel; salud familiar; trato humanizado; mejora capacidades; salud ocupacional.

### Propuestas
- Genéricos obligatorios/stock de básicos.
- Reforzar postas y atención primaria.
- Salud familiar; trato humanizado.
- Sistema de calificación/mejora continua del personal.
- Oficina Nacional de Salud Ocupacional.

### Lectura técnica
- **Concreción:** Media  
- **Viabilidad:** Media (riesgo: quedarse en enunciados por falta de diseño operativo)

---

## Eje 4: Economía
**Estrategia:** orden macro y reactivación; formalización; reforma tributaria; infraestructura/logística; modernización del Estado.

### Propuestas (resumen)
- Unificar regímenes IR; reducir IGV; reducir exoneraciones; Ley del Contribuyente.
- Zonas francas (selva/sur andino); parques logísticos; combate contrabando.
- Grandes obras: BRT, Metro, trenes, red vial, puertos, aeropuertos.
- Servicio civil meritocrático; incentivos a gestión regional/local.

### Lectura técnica
- **Concreción:** Media  
- **Viabilidad:** Media–baja

---

## Eje 5: Seguridad
**Estrategia:** mano firme + prevención; intervención territorial rápida; inteligencia; videovigilancia; articulación PNP–serenazgo–justicia; bienestar policial.

### Propuestas
- Unidades Itinerantes de Pacificación Ciudadana.
- Agentes encubiertos/infiltración (con marco operativo).
- Integración/ampliación videovigilancia.
- Cooperación internacional.
- Instituto de I+D en innovación de seguridad.
- Policía Municipal; ingreso de licenciados FFAA a PNP.
- Medidas vinculadas a justicia para reducir impunidad.

### Lectura técnica
- **Concreción:** Media  
- **Viabilidad:** Media (requiere regulación y controles en medidas sensibles)

---

## Conclusión por partido (Renovación Popular)
Enfoque “orden y reactivación” con énfasis en infraestructura/energía (electricidad y gas), PYMEs e industrialización, y seguridad con presencia operativa e inteligencia/tecnología. Sin embargo, varios componentes requieren diseño operativo, metas, financiamiento y coordinación para ser ejecutables.

### Conclusión para trabajadores del sector energía
Oportunidades por expansión de redes y masificación del gas (gaseoductos y conexiones domiciliarias). Punto crítico: exigir metas por región, cronograma, financiamiento, permisos y compromisos de empleo/formación local y SST.

---

# 4.4) País para Todos (`/partidos/pais-para-todos`)

## Síntesis general del enfoque del plan
Gestión por resultados con problemas, indicadores y metas al 2031.
- Seguridad/control estatal como condición habilitante.
- Modernización del Estado (digitalización, interoperabilidad, trazabilidad del gasto).
- Transformación productiva territorial (“Crecer Productivo”), formalización gradual, redes integradas en salud y recuperación de aprendizajes en educación.

---

## Eje 1: Energía
**Estrategia:** transición y eficiencia energética como palanca de competitividad (economía verde y minería sostenible) más que expansión clásica de cobertura.

### Propuestas
- Acelerar transición energética como “sector motor” del salto productivo.
- Eficiencia energética y estándares en sectores estratégicos (minería sostenible).
- Mesas ejecutivas sector/región y carteras territoriales de inversión.

### Lectura técnica
- Enfoque productivo-ambiental (menos foco en electrificación/transmisión/gas).
- **Concreción:** Medio–Bajo  
- **Viabilidad:** Media (depende de convertir estrategia en instrumentos y cartera)

---

## Eje 2: Empleabilidad
**Estrategia:** formalización simple y gradual (“sin saltos”) + servicios digitales + beneficios tangibles + Sistema Nacional de Cuidados.

### Propuestas
- Régimen MYPE gradual con reducción progresiva de aportes.
- Formalización paso a paso: simplificación + crédito + compras públicas.
- Plataforma laboral digital (contratar/afiliar/pagar en minutos).
- Sistema Nacional de Cuidados (empleo femenino formal).
- Incentivos para jóvenes/mujeres; formación dual; certificación de competencias.
- Inclusión laboral de PCD mediante accesibilidad digital.

### Lectura técnica
- Concreción alta, pero riesgo de “enanos tributarios” si diseño es débil.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 3: Salud
**Estrategia:** redes integradas; abastecimiento; referencia efectiva; reducción de esperas; telemedicina; descentralización de especialidades; gestión con datos/IA.

### Lectura técnica
- Acceso efectivo + eficiencia logística; fuerte dependencia de conectividad y RR.HH.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 4: Economía
**Estrategia:** estabilidad macro; reglas fiscales vinculantes; reforma tributaria sin subir tasas (ampliar base); destrabe; inversión con trazabilidad; transformación productiva territorial.

### Propuestas (resumen)
- Reglas macrofiscales multianuales; fortalecer Consejo Fiscal; freno al gasto sin financiamiento.
- Empresas públicas: directorios profesionales, auditorías, apoyo condicionado.
- Ampliación de base: boleta/factura electrónica masiva, cruces con pagos.
- Reducir gasto tributario/exoneraciones con evaluación y caducidad.
- Ventanilla única territorial; reforma inversión pública por retorno; contratación transparente.
- Mesas ejecutivas; CITEs; portafolios regionales.

### Lectura técnica
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 5: Seguridad
**Estrategia:** control territorial; reducir extorsión/violencia; coordinación PNP–MP–PJ–INPE; inteligencia financiera; tecnología de investigación; control penitenciario.

### Propuestas (resumen)
- Intervenciones focalizadas; estrategia anti-extorsión con inteligencia financiera.
- Reforma PNP: carrera, especialización, evaluación periódica.
- Modernización tecnológica de investigación.
- Reformar CONASEC para seguimiento operativo.
- Penitenciario: aislamiento de líderes; eliminación comunicaciones ilícitas; reforma INPE.
- Prevención comunitaria obligatoria en territorios priorizados.

### Lectura técnica
- Enfoque integral con coordinación e interoperabilidad.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Eje 6: Educación
**Estrategia:** recuperación de aprendizajes (lectura/matemática), infraestructura priorizada, permanencia escolar, escuelas seguras/conectadas.

### Lectura técnica
- Metas explícitas y foco territorial.
- **Concreción:** Alta  
- **Viabilidad:** Media

---

## Conclusión por partido (País para Todos)
Alta orientación a resultados verificables. Seguridad y reforma institucional como “piso” para economía y empleo; concreción alta en economía (reglas fiscales, reforma tributaria sin subir tasas, destrabe e inversión) y seguridad (reforma PNP, control penitenciario, extorsión con inteligencia financiera). Desafío central: viabilidad política e institucional y control anticorrupción.

### Conclusión para trabajadores del sector energía
Demanda laboral por transición/eficiencia energética en sectores productivos (minería sostenible, servicios). Para traducir a empleo real: exigir cartera concreta, formación/certificación técnica, y reglas claras de inversión y estándares.

---

## 5) Matrices comparativas (`/matrices`)

# 5.1) Matriz comparativa de planes (2026–2031)

| Eje | Ahora Nación | Fuerza Popular | País para Todos | Renovación Popular |
|---|---|---|---|---|
| **Energía** | Transición técnica y descentralizada; Plataforma Energética del Norte; meta 10 parques solares, 5 eólicos y 5 pilotos H₂; 30% renovables; hoja de ruta H₂ | Meta 20% renovables no convencionales; US$ 3,000M transmisión; Petroperú refinación/distribución; ONP operador especializado; trazabilidad/contrabando; reservas | Transición como ventaja competitiva; eficiencia energética en minería sostenible; cartera territorial | Prioridad hidro/solar/eólica; masificación gas Camisea para demanda interna; gaseoductos regionales; distribución a domicilio; gas para agua/desagüe costa |
| **Empleabilidad** | Meta 60% formalización; certificación 2M; primer empleo joven con incentivos; seguro laboral solidario | 500,000 empleos formales; Licencia 0; crédito tributario 50% practicantes; Compras MyPerú S/ 1,000M; MYPE Digital | Formalización gradual “sin saltos”; formación dual; -10pp informalidad; plataforma digital laboral; cuidados para empleo femenino | 2M empleos por industrialización; Banco PYME (capital privado); salud ocupacional |
| **Salud** | HCE 100% interoperable; 500 establecimientos primer nivel; metas anemia/desnutrición | Telemedicina 100% primer nivel; -30% espera; CLAS; HCE ligada al DNI | Redes integradas; telemedicina; descentralizar especialidades; reducir gasto de bolsillo | Genéricos obligatorios; salud familiar; priorizar pobres |
| **Economía** | PBI 6% anual; Fondo soberano; Autoridad de Obras; ciudades modelo | Déficit 1% al 2031; shock desregulatorio; -40% tiempo; -500 procedimientos | Presión tributaria 17% sin subir tasas; cero rescates automáticos; inversión por retorno | PBI 7%; zonas francas selva/sur; régimen tributario único |
| **Seguridad** | Nueva ley; interoperabilidad PNP–MP–PJ–INPE; reforma admisión PNP; enfoque economías ilícitas | C5i en 24 regiones; mega penales; bloqueo señal; metas “100 días” | Neutralizar mando criminal desde cárceles; reforma PNP; inteligencia financiera (UIF) contra extorsión | Central anticorrupción con captura; unidades itinerantes; cooperación con EE.UU. |
| **Educación** | Secundaria técnica (“Rumbo Técnico Joven”); becas técnicas; formación dual | 3,000 colegios; 6M laptops/tablets; internet satelital rural | Recuperación lectura/matemática; portafolios productivos regionales | Valores y deporte; CAR; deporte obligatorio |

---

# 5.2) Matriz estratégica: enfoque y conclusiones para sector energía

| Partido | Síntesis del enfoque | Conclusión por partido | Conclusión específica para trabajadores del sector energía |
|---|---|---|---|
| Ahora Nación | Planificación territorial; descentralización productiva e industrialización con innovación | Energía/empleo/servicios como habilitantes; transición + gobernanza sectorial | Empleo en transmisión, soluciones descentralizadas y H₂; revalora perfiles técnicos y SST |
| Fuerza Popular | “Orden” como condición para inversión y empleo formal | Shock desregulatorio + digitalización; energía ligada a infraestructura crítica y seguridad energética | Empleo por transmisión, reestructuración Petroperú y operador especializado ONP |
| País para Todos | Gestión por resultados; modernización estatal e interoperabilidad | Reformas sistémicas; transición energética como competitividad economía verde | Empleo por eficiencia energética; exigir cartera + certificación técnica |
| Renovación Popular | Reactivación por sectores; reestructuración estatal para eficiencia | Orientación pro-inversión; requiere aterrizaje operativo | Oportunidades en redes y masificación gas; exigir metas por región y empleo local |

---

# 5.3) Matriz técnica complementaria: viabilidad e implicancias laborales sectoriales

| Partido | Viabilidad energía | Viabilidad empleo | Implicancias laborales predominantes | Observación técnica |
|---|---:|---:|---|---|
| Ahora Nación | Media | Media–Alta | Electrificación descentralizada, mantenimiento, operaciones formales, supervisión | Requiere coordinación institucional y capacidades territoriales |
| Fuerza Popular | Media–Alta | Media | Modernización, digitalización, SCADA/medición, mantenimiento industrial | Depende de inversión efectiva y cierre de brechas de talento |
| Renovación Popular | Media–Baja a Media | Media | Redes de gas, instalaciones domiciliarias, electrificación local, mantenimiento de campo | Riesgo por falta de detalle de financiamiento/operador |
| País para Todos | Media–Alta (condiciones generales) | Media–Alta | Empleo por destrabe de proyectos y cadena de proveedores | Menor especificidad sectorial dificulta estimar perfiles y plazos |

---

## 6) Sector energía: implicancias laborales (`/sector-energia`)

### Qué mirar como trabajadores/gremios (checklist)
- ¿Existe cartera de proyectos concreta (con cronograma)?
- ¿Hay metas verificables de cobertura/transmisión/transición?
- ¿Se menciona empleo local, SST y certificación técnica?
- ¿Cómo se aborda el destrabe (permisos, conflictos, regulación)?
- ¿Qué rol se asigna a APP/Estado/empresas públicas?

### Perfiles técnicos recurrentes (comunes a varios planes)
- Redes / subestaciones / transmisión y distribución (obra, O&M)
- Electricistas industriales y técnicos electromecánicos
- Operación, instrumentación, soldadura, montaje
- SST / seguridad industrial
- Medición/SCADA/telemetría (cuando hay modernización y digitalización)
- Técnicos de renovables (instalación y O&M solar/eólica)
- Operación/seguridad/cumplimiento en hidrocarburos (cuando corresponde)

---

## 7) Descargas y versión de impresión (`/descargas`)
- Descargar PDF (versión imprimible)
- Descargar datos (JSON/CSV de propuestas por eje y partido)
- Descargar tablas (matrices en CSV)
- Nota metodológica y alcance (para citas)

---

## 8) Contenido en formato “data-first” (para Codex)
> Recomendación: convertir cada partido a un objeto (JSON/YAML) con:
- `party_id`, `party_name`
- `summary`
- `axes[]`: `{ axis_id, strategy, proposals[], technical_reading[], concreteness, feasibility }`
- `energy_workers_conclusion`
- `key_measures[]`
- `matrix_tags[]` (renovables, transmisión, gas, HCE, interoperabilidad, etc.)

<!-- Si quieres, en el siguiente paso te lo convierto a YAML/JSON listo para alimentar el sitio. -->
