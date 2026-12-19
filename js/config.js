/* WebPocket cv_start — config */

      const EDGE =
        "https://rrubzwdrsuyjntoejmew.supabase.co/functions/v1/webpocket-api";
      const REGISTRO_URL =
        "https://cartasinteractivas-jpg.github.io/cv_admin/?registro=1";
      const IMAGES = [
        "webpocket-picarones.png",
        "webpocket-pizza.jpg",
        "webpocket-mecanica.jpg",
        "webpocket-polos.jpg",
      ];
      /* Rutas relativas al repo cv_start (mismo directorio que index.html) */
      const VIDEOS = [
        "video_cvoficina.mp4",
        "video_cvlimpieza.mp4",
        "video_cvdoctor.mp4",
        "video_cvcontruccion.mp4",
        "video_negocio1.mp4",
        "video_negocio2.mp4",
        "video_negocio3.mp4",
        "video_negocio4.mp4",
      ];
      const FALLBACK = [
        { id: "a1000001-0000-4000-8000-000000000001", nombre: "Horizonte Profesional", posicion_navegacion: "superior", estilo_tarjetas: "tarjetas_limpias", color_principal: "#38BDF8", color_secundario: "#818CF8" },
        { id: "a1000001-0000-4000-8000-000000000002", nombre: "Neon Pocket", posicion_navegacion: "flotante_derecha", estilo_tarjetas: "tarjetas_translucidas", color_principal: "#22D3EE", color_secundario: "#E879F9" },
        { id: "a1000001-0000-4000-8000-000000000003", nombre: "Tienda Lateral", posicion_navegacion: "lateral_izquierda", estilo_tarjetas: "tarjetas_producto", color_principal: "#F97316", color_secundario: "#FBBF24" },
        { id: "a1000001-0000-4000-8000-000000000004", nombre: "Tik Pocket", posicion_navegacion: "lateral_derecha", estilo_tarjetas: "pantalla_completa", color_principal: "#F43F5E", color_secundario: "#2DD4BF" },
        { id: "a1000001-0000-4000-8000-000000000005", nombre: "Carrusel Horizontal", posicion_navegacion: "inferior", estilo_tarjetas: "tarjetas_deslizables", color_principal: "#A855F7", color_secundario: "#F472B6" },
        { id: "a1000001-0000-4000-8000-000000000006", nombre: "Tarjetas Apiladas", posicion_navegacion: "superior", estilo_tarjetas: "tarjetas_grandes", color_principal: "#10B981", color_secundario: "#34D399" },
        { id: "a1000001-0000-4000-8000-000000000007", nombre: "Minimal Blanco", posicion_navegacion: "superior", estilo_tarjetas: "sin_tarjeta", color_principal: "#94A3B8", color_secundario: "#CBD5E1" },
        { id: "a1000001-0000-4000-8000-000000000008", nombre: "Retro Cálido", posicion_navegacion: "inferior_fijo", estilo_tarjetas: "tarjetas_colores", color_principal: "#EAB308", color_secundario: "#EA580C" },
        { id: "a1000001-0000-4000-8000-000000000009", nombre: "Lima Urbana", posicion_navegacion: "flotante_izquierda", estilo_tarjetas: "tarjetas_bloque", color_principal: "#0EA5E9", color_secundario: "#6366F1" },
        { id: "a1000001-0000-4000-8000-000000000010", nombre: "Salud Serena", posicion_navegacion: "superior", estilo_tarjetas: "tarjetas_serenas", color_principal: "#14B8A6", color_secundario: "#2DD4BF" },
        { id: "a1000001-0000-4000-8000-000000000011", nombre: "Glow Magenta", posicion_navegacion: "flotante_derecha", estilo_tarjetas: "tarjetas_mosaico", color_principal: "#DB2777", color_secundario: "#C084FC" },
        { id: "a1000001-0000-4000-8000-000000000012", nombre: "Pocket Ejecutivo", posicion_navegacion: "superior", estilo_tarjetas: "tarjetas_elegantes", color_principal: "#6366F1", color_secundario: "#A78BFA" },
        { id: "a1000001-0000-4000-8000-000000000013", nombre: "Carrito Swipe", posicion_navegacion: "inferior", estilo_tarjetas: "carrito_swipe", color_principal: "#F59E0B", color_secundario: "#EF4444" },
        { id: "a1000001-0000-4000-8000-000000000014", nombre: "Carrito Grilla", posicion_navegacion: "superior", estilo_tarjetas: "carrito_grilla", color_principal: "#22C55E", color_secundario: "#86EFAC" },
        { id: "a1000001-0000-4000-8000-000000000015", nombre: "Carrito Lista", posicion_navegacion: "lateral_izquierda", estilo_tarjetas: "carrito_lista", color_principal: "#0EA5E9", color_secundario: "#38BDF8" },
        { id: "a1000001-0000-4000-8000-000000000016", nombre: "Carrito Vitrina", posicion_navegacion: "flotante_derecha", estilo_tarjetas: "carrito_vitrina", color_principal: "#A855F7", color_secundario: "#F472B6" },
        { id: "a1000001-0000-4000-8000-000000000017", nombre: "Carrito Market", posicion_navegacion: "inferior_fijo", estilo_tarjetas: "carrito_market", color_principal: "#E11D48", color_secundario: "#FB7185" },
        { id: "a1000001-0000-4000-8000-000000000018", nombre: "Carrito Dark Pro", posicion_navegacion: "superior", estilo_tarjetas: "carrito_grilla", color_principal: "#FBBF24", color_secundario: "#F59E0B" },
        { id: "a1000001-0000-4000-8000-000000000019", nombre: "Comida Casera", posicion_navegacion: "superior", estilo_tarjetas: "tarjetas_comida", color_principal: "#DC2626", color_secundario: "#FCA5A5" },
        { id: "a1000001-0000-4000-8000-000000000020", nombre: "Taller Industrial", posicion_navegacion: "lateral_izquierda", estilo_tarjetas: "tarjetas_tecnicas", color_principal: "#FACC15", color_secundario: "#1D4ED8" },
      ];
      const DEMOS = [
        {
          numero_perfil: 1,
          nombre: "Alejandro Salazar",
          categoria: "Asistente administrativo",
          perfil: "Orden, comunicación clara y soluciones prácticas para oficinas que avanzan.",
          tipo_perfil: "CV",
          telefono: "987654321",
          dni: "45678912",
          video: VIDEOS[0],
          formatIndex: 0,
          formato_id: "a1000001-0000-4000-8000-000000000001",
          color_principal: "#38BDF8",
          color_secundario: "#818CF8",
          experiencia: [
            { cargo: "Asistente administrativo", empresa: "Oficinas Andinas SAC", periodo: "2022 – Actual", detalle: "Gestión de agenda, clientes y documentos." },
            { cargo: "Recepcionista", empresa: "Clínica Surco", periodo: "2020 – 2022", detalle: "Citas y archivo digital." },
            { cargo: "Auxiliar de oficina", empresa: "Estudio Contable Lima", periodo: "2018 – 2020", detalle: "Archivo y facturación básica." },
            { cargo: "Practicante", empresa: "Municipalidad Pueblo Libre", periodo: "2017 – 2018", detalle: "Trámite documentario." },
            { cargo: "Asistente de ventas", empresa: "Retail Express", periodo: "2016 – 2017", detalle: "Atención al público." },
          ],
          preguntas: [
            ["¿Cuál es tu especialidad?", "Asistencia administrativa y organización de procesos."],
            ["¿Qué herramientas manejas?", "Excel, Google Workspace y CRM básicos."],
            ["¿Experiencia con clientes?", "Sí, presencial y telefónica."],
            ["¿Manejas agenda?", "Sí, citas, recordatorios y actas."],
            ["¿Disponibilidad?", "Tiempo completo y horarios extendidos."],
            ["¿Trabajas bajo presión?", "Sí, priorizo sin perder orden."],
            ["¿Redactas documentos?", "Cartas, informes y correos formales."],
            ["¿Trámites municipales?", "Experiencia básica en mesas de partes."],
            ["¿Puedes empezar ya?", "Sí, inicio inmediato."],
            ["¿Referencias?", "Sí, de mis dos últimos empleos."],
          ],
        },
        {
          numero_perfil: 2,
          nombre: "Marco Huamán",
          categoria: "Operario de limpieza",
          perfil: "Responsable, puntual y enfocado en espacios seguros y ordenados.",
          tipo_perfil: "CV",
          telefono: "912345678",
          dni: "12345678",
          video: VIDEOS[1],
          formatIndex: 1,
          formato_id: "a1000001-0000-4000-8000-000000000002",
          color_principal: "#22D3EE",
          color_secundario: "#E879F9",
          experiencia: [
            { cargo: "Operario de limpieza", empresa: "CleanPro Lima", periodo: "2021 – Actual", detalle: "Oficinas y áreas comunes." },
            { cargo: "Mantenimiento", empresa: "Condominio Los Álamos", periodo: "2019 – 2021", detalle: "Limpieza diaria." },
            { cargo: "Ayudante", empresa: "Colegio San Martín", periodo: "2017 – 2019", detalle: "Aulas y patios." },
            { cargo: "Limpieza residencial", empresa: "Independiente", periodo: "2016 – 2017", detalle: "Casas por horas." },
            { cargo: "Auxiliar almacén", empresa: "Distribuidora Norte", periodo: "2015 – 2016", detalle: "Orden y limpieza." },
          ],
          preguntas: [
            ["¿Qué experiencia tienes?", "Residencial, oficinas y áreas comunes."],
            ["¿Disponibilidad?", "Mañana, tarde o fines de semana."],
            ["¿Productos profesionales?", "Sí, desinfectantes y protocolos."],
            ["¿Condominios?", "Sí, lobby y estacionamientos."],
            ["¿Horario flexible?", "Sí."],
            ["¿Referencias?", "Sí, de clientes anteriores."],
            ["¿Cobertura?", "SJL, Ate y alrededores."],
            ["¿Cómo cotizas?", "Según metros y frecuencia."],
            ["¿Implementos propios?", "Básicos; el resto se coordina."],
            ["¿Inicio?", "Según agenda, a menudo la misma semana."],
          ],
        },
        {
          numero_perfil: 3,
          nombre: "Dr. Mateo Valdivia",
          categoria: "Médico general",
          perfil: "Orientación clara y atención respetuosa enfocada en la prevención.",
          tipo_perfil: "CV",
          telefono: "998877665",
          dni: "11223344",
          video: VIDEOS[2],
          formatIndex: 9,
          formato_id: "a1000001-0000-4000-8000-000000000010",
          color_principal: "#14B8A6",
          color_secundario: "#2DD4BF",
          experiencia: [
            { cargo: "Médico general", empresa: "Clínica Surco Salud", periodo: "2020 – Actual", detalle: "Consulta ambulatoria." },
            { cargo: "Médico de turno", empresa: "Centro de Salud", periodo: "2017 – 2020", detalle: "Atención primaria." },
            { cargo: "Internado", empresa: "Hospital Nacional", periodo: "2016 – 2017", detalle: "Medicina interna." },
            { cargo: "Voluntariado", empresa: "Campañas", periodo: "2015 – 2016", detalle: "Prevención comunitaria." },
            { cargo: "Asistente investigación", empresa: "Universidad", periodo: "2014 – 2015", detalle: "Salud pública." },
          ],
          preguntas: [
            ["¿Qué servicio brinda?", "Orientación general y prevención."],
            ["¿Emergencias aquí?", "No. Ante urgencias acude a un centro de salud."],
            ["¿Prescribe aquí?", "No. Solo orientación."],
            ["¿Prevención?", "Controles, vacunas y hábitos."],
            ["¿Síntomas?", "Orientación general; si hay gravedad, presencial."],
            ["¿Niños?", "Orientación general; pediatría con especialista."],
            ["¿Certificados?", "Solo en consulta presencial."],
            ["¿Telemedicina?", "Este canal es orientación, no teleconsulta."],
            ["¿Fiebre alta?", "Hidratación; si persiste, centro de salud."],
            ["¿Horarios?", "Coordina por el contacto del perfil."],
          ],
        },
        {
          numero_perfil: 4,
          nombre: "Carlos Quispe",
          categoria: "Maestro de obra",
          perfil: "Construcción, acabados y remodelaciones con coordinación directa.",
          tipo_perfil: "CV",
          telefono: "955443322",
          dni: "55667788",
          video: VIDEOS[3],
          formatIndex: 8,
          formato_id: "a1000001-0000-4000-8000-000000000009",
          color_principal: "#0EA5E9",
          color_secundario: "#6366F1",
          experiencia: [
            { cargo: "Maestro de obra", empresa: "Constructora del Sur", periodo: "2019 – Actual", detalle: "Acabados y cuadrillas." },
            { cargo: "Oficial albañil", empresa: "Remodelaciones Lima", periodo: "2015 – 2019", detalle: "Muros y enchapes." },
            { cargo: "Ayudante de obra", empresa: "Proyectos VES", periodo: "2012 – 2015", detalle: "Estructuras." },
            { cargo: "Pintor", empresa: "Independiente", periodo: "2011 – 2012", detalle: "Interior y exterior." },
            { cargo: "Enchapador", empresa: "Acabados Pro", periodo: "2010 – 2011", detalle: "Baños y cocinas." },
          ],
          preguntas: [
            ["¿Qué trabajos realizas?", "Construcción, acabados, enchapes y pintura."],
            ["¿Cómo cotizas?", "Visita o medidas para cotización clara."],
            ["¿Cuadrilla?", "Sí, según el tamaño del trabajo."],
            ["¿Baños?", "Sí, demolición controlada y enchape."],
            ["¿Pintura?", "Sí, preparación y acabado."],
            ["¿Plazos?", "Se acuerdan al inicio."],
            ["¿Zonas?", "VES, Villa María y alrededores."],
            ["¿Garantía?", "Por mano de obra según lo pactado."],
            ["¿Materiales?", "Del cliente o cotizo suministro."],
            ["¿Inicio?", "Frecuentemente en la misma semana."],
          ],
        },
        {
          numero_perfil: 5,
          nombre: "Dulce Antojo Limeño",
          negocio: "Dulce Antojo Limeño",
          categoria: "Picarones peruanos",
          perfil: "Picarones artesanales recién hechos para reuniones y antojos.",
          direccion: "Breña, Lima",
          maps: "https://maps.google.com/?q=Breña,+Lima",
          tipo_perfil: "NEGOCIO",
          telefono: "999111222",
          video: VIDEOS[4],
          formatIndex: 12,
          formato_id: "a1000001-0000-4000-8000-000000000013",
          estilo_tarjetas: "carrito_swipe",
          color_principal: "#F59E0B",
          color_secundario: "#EF4444",
          products: [
            { descripcion: "Picarones clásicos", precio: 12, stock: 40, foto: "webpocket-picarones.png" },
            { descripcion: "Picarones con miel extra", precio: 15, stock: 25, foto: "webpocket-picarones.png" },
            { descripcion: "Combo familiar", precio: 28, stock: 15, foto: "webpocket-picarones.png" },
            { descripcion: "Caja para evento", precio: 55, stock: 8, foto: "webpocket-picarones.png" },
            { descripcion: "Miel casera", precio: 9, stock: 30, foto: "webpocket-picarones.png" },
          ],
          gallery: [
            "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "https://www.youtube.com/watch?v=3JZ_D3ELwOQ",
            "https://www.youtube.com/watch?v=kXYiU_JCYtU",
            "https://www.youtube.com/watch?v=fJ9rUzIMcZQ",
            "https://www.youtube.com/watch?v=9bZkp7q19f0",
          ],
          preguntas: [
            ["¿Delivery?", "Sí, Breña y cercanos."],
            ["¿Eventos?", "Sí, con 24 h de anticipación."],
            ["¿Recién hechos?", "Sí, al momento."],
            ["¿Yape?", "Sí, Yape y efectivo."],
            ["¿Horario?", "Mar–Dom 3 pm – 10 pm."],
            ["¿Sin azúcar?", "Consultar del día."],
            ["¿Combo familiar?", "S/ 28 aprox."],
            ["¿Recojo?", "Sí, en Breña."],
            ["¿Factura?", "Sí, a pedido."],
            ["¿Tiempo delivery?", "30–50 min."],
          ],
        },
        {
          numero_perfil: 6,
          nombre: "Forno Notte",
          negocio: "Forno Notte",
          categoria: "Pizzería artesanal",
          perfil: "Pizzas de masa artesanal preparadas al momento.",
          direccion: "Jesús María, Lima",
          maps: "https://maps.google.com/?q=Jesús+María,+Lima",
          tipo_perfil: "NEGOCIO",
          telefono: "999333444",
          video: VIDEOS[5],
          formatIndex: 16,
          formato_id: "a1000001-0000-4000-8000-000000000017",
          estilo_tarjetas: "carrito_market",
          color_principal: "#E11D48",
          color_secundario: "#FB7185",
          products: [
            { descripcion: "Pizza margarita", precio: 28, stock: 20, foto: "webpocket-pizza.jpg" },
            { descripcion: "Pizza pepperoni", precio: 32, stock: 18, foto: "webpocket-pizza.jpg" },
            { descripcion: "Pizza vegetariana", precio: 30, stock: 12, foto: "webpocket-pizza.jpg" },
            { descripcion: "Combo familiar", precio: 65, stock: 10, foto: "webpocket-pizza.jpg" },
            { descripcion: "Gaseosa personal", precio: 5, stock: 50, foto: "webpocket-pizza.jpg" },
          ],
          gallery: [
            "https://www.youtube.com/watch?v=0QRO3gKj3qw",
            "https://www.youtube.com/watch?v=1s58rW0_jdc",
            "https://www.youtube.com/watch?v=Zi_XLOBDo_Y",
            "https://www.youtube.com/watch?v=hTWKbfoikeg",
            "https://www.youtube.com/watch?v=fLexgOxsZu0",
          ],
          preguntas: [
            ["¿Masa artesanal?", "Sí, fermentación lenta."],
            ["¿Delivery?", "Jesús María y vecinos."],
            ["¿Vegetariana?", "Sí."],
            ["¿Tiempo?", "15–25 min."],
            ["¿Pagos?", "Yape, plin y efectivo."],
            ["¿Mesas?", "Sí, reserva recomendada."],
            ["¿Tamaños?", "Mediana y familiar."],
            ["¿Horario?", "12 pm – 11 pm."],
            ["¿Promos?", "Combo familiar."],
            ["¿Gluten free?", "No por ahora."],
          ],
        },
        {
          numero_perfil: 7,
          nombre: "Torque Andino",
          negocio: "Torque Andino",
          categoria: "Taller automotriz",
          perfil: "Mantenimiento automotriz explicado sin complicaciones.",
          direccion: "Ate, Lima",
          maps: "https://maps.google.com/?q=Ate,+Lima",
          tipo_perfil: "NEGOCIO",
          telefono: "999555666",
          video: VIDEOS[6],
          formatIndex: 14,
          formato_id: "a1000001-0000-4000-8000-000000000015",
          estilo_tarjetas: "carrito_lista",
          color_principal: "#0EA5E9",
          color_secundario: "#38BDF8",
          products: [
            { descripcion: "Cambio de aceite", precio: 80, stock: 30, foto: "webpocket-mecanica.jpg" },
            { descripcion: "Revisión de frenos", precio: 120, stock: 15, foto: "webpocket-mecanica.jpg" },
            { descripcion: "Alineamiento", precio: 70, stock: 20, foto: "webpocket-mecanica.jpg" },
            { descripcion: "Diagnóstico general", precio: 50, stock: 25, foto: "webpocket-mecanica.jpg" },
            { descripcion: "Cambio de batería", precio: 200, stock: 8, foto: "webpocket-mecanica.jpg" },
          ],
          gallery: [
            "https://www.youtube.com/watch?v=5J7qA7vSxjs",
            "https://www.youtube.com/watch?v=0M89zxnZ3c8",
            "https://www.youtube.com/watch?v=2vjPBrBU-TM",
            "https://www.youtube.com/watch?v=e-ORhEE9VVg",
            "https://www.youtube.com/watch?v=YQHsXMglC9A",
          ],
          preguntas: [
            ["¿Todas las marcas?", "Vehículos livianos de la mayoría."],
            ["¿Cita previa?", "Recomendada."],
            ["¿Garantía?", "Sí, según servicio."],
            ["¿Repuestos?", "De calidad a pedido."],
            ["¿Diagnóstico?", "Sí, computarizado."],
            ["¿Horario?", "Lun–Sáb 8 am – 6 pm."],
            ["¿Estacionamiento?", "Sí, limitado."],
            ["¿Factura?", "Sí."],
            ["¿Domicilio?", "Solo grúa; trabajo en taller."],
            ["¿Cambio de aceite?", "30–45 min."],
          ],
        },
        {
          numero_perfil: 8,
          nombre: "Tinta Urbana",
          negocio: "Tinta Urbana",
          categoria: "Polos personalizados",
          perfil: "Diseños personalizados para equipos, emprendimientos y celebraciones.",
          direccion: "Los Olivos, Lima",
          maps: "https://maps.google.com/?q=Los+Olivos,+Lima",
          tipo_perfil: "NEGOCIO",
          telefono: "999777888",
          video: VIDEOS[7],
          formatIndex: 13,
          formato_id: "a1000001-0000-4000-8000-000000000014",
          estilo_tarjetas: "carrito_grilla",
          color_principal: "#22C55E",
          color_secundario: "#86EFAC",
          products: [
            { descripcion: "Polo personalizado básico", precio: 35, stock: 50, foto: "webpocket-polos.jpg" },
            { descripcion: "Polo full color", precio: 48, stock: 30, foto: "webpocket-polos.jpg" },
            { descripcion: "Polo para equipo", precio: 42, stock: 40, foto: "webpocket-polos.jpg" },
            { descripcion: "Polo infantil", precio: 28, stock: 25, foto: "webpocket-polos.jpg" },
            { descripcion: "Diseño adicional", precio: 15, stock: 100, foto: "webpocket-polos.jpg" },
          ],
          gallery: [
            "https://www.youtube.com/watch?v=QChut41O2rY",
            "https://www.youtube.com/watch?v=RgKAFK5djSk",
            "https://www.youtube.com/watch?v=OPf0YbXqDm0",
            "https://www.youtube.com/watch?v=hT_nvWreIhg",
            "https://www.youtube.com/watch?v=CevxZvSJLk8",
          ],
          preguntas: [
            ["¿Mínimo de pedido?", "Desde 1; mejor precio desde 6."],
            ["¿Plazo?", "3–5 días hábiles."],
            ["¿Logo?", "Sí, PNG o vector."],
            ["¿Tallas?", "S, M, L, XL e infantil."],
            ["¿Colores?", "Negro, blanco, azul, rojo y más."],
            ["¿Estampado?", "DTF y serigrafía."],
            ["¿Provincia?", "Sí, por agencia."],
            ["¿Diseño incluido?", "Uno base; extras con costo."],
            ["¿Pagos?", "50% adelanto."],
            ["¿Muestra?", "Mockup antes de producir."],
          ],
        },
      ];
      const qs = new URLSearchParams(location.search),
        qrCode = qs.get("perfil");
      
      if (!window._wpSwipeProdBound) {
        window._wpSwipeProdBound = true;
        document.addEventListener("click", (ev) => {
          const img = ev.target && ev.target.closest && ev.target.closest(".prod-swipe-img, .prod-swipe-card img");
          if (!img) return;
          const card = img.closest("[data-prod-id]");
          if (!card) return;
          const id = card.getAttribute("data-prod-id");
          const pedir = card.querySelector("[data-pedir]");
          const precio = pedir ? pedir.getAttribute("data-precio") : "0";
          const moneda = pedir ? pedir.getAttribute("data-moneda") : "PEN";
          const foto = img.getAttribute("src") || "";
          let ov = document.getElementById("prod-detail-overlay");
          if (ov) ov.remove();
          ov = document.createElement("div");
          ov.id = "prod-detail-overlay";
          ov.className = "prod-detail-overlay";
          ov.innerHTML =
            '<div class="prod-detail-card">' +
            (foto ? '<img src="'+foto+'" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px"/>' : '') +
            '<div style="font-weight:900;font-size:18px;margin:10px 0 4px;color:#fff">'+id+'</div>' +
            '<div style="color:#fbbf24;font-weight:800;margin-bottom:12px">S/ '+Number(precio||0).toFixed(2)+'</div>' +
            '<div style="display:flex;gap:8px">' +
            '<button type="button" class="pd-pedir" style="flex:1;padding:12px;border:0;border-radius:12px;background:#22c55e;color:#052e16;font-weight:900">Pedir</button>' +
            '<button type="button" class="pd-cancel" style="flex:1;padding:12px;border:0;border-radius:12px;background:#334155;color:#fff;font-weight:800">Cancelar</button>' +
            '</div></div>';
          ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
          ov.querySelector(".pd-cancel").onclick = () => ov.remove();
          ov.querySelector(".pd-pedir").onclick = () => {
            if (pedir) pedir.click();
            ov.remove();
            try {
              void appAlert("✓ Agregado al carrito");
            } catch (_) {
              try {
                alert("Agregado al carrito");
              } catch (_) {}
            }
          };
          document.body.appendChild(ov);
        }, true);
      }


/* WebPocket · Un pase de avisos por visita a la sección. */
;(() => {
  "use strict";
  function start(){
    const nativeDraw=typeof wpShowAds==="function" ? wpShowAds : null;
    const dismissed=typeof wpDismissed!=="undefined" ? wpDismissed : new Set();
    const sequences=new Map();
    let context="",timer=0,previousTick=0,paused=false;
    const getKey=(business,item)=>JSON.stringify([business,item.id||item.titulo,item.media_url,item.fecha_inicio]);
    function advance(){
      clearTimeout(timer);
      const now=performance.now();
      const elapsed=paused?0:Math.max(0,now-previousTick);
      paused=document.hidden;
      previousTick=now;
      for(const seq of sequences.values())if(seq.current)seq.left-=elapsed;
      if(paused)return;
      const p=state.profiles[state.index];
      if(!p){
        sequences.clear();
        context="";
        document.getElementById("wp-ad-layer")?.replaceChildren();
        if(typeof wpAdSignature!=="undefined")wpAdSignature="";
        return;
      }
      const business=code(p),panel=String(state.panel||"portada");
      const area=panel.startsWith("presentacion_")?"presentacion":panel==="services"?"products":panel;
      let extra={};
      try{extra=(typeof p.estilo_marco==="string"?JSON.parse(p.estilo_marco):p.estilo_marco)||{};}catch{}
      const here=JSON.stringify([business,panel]);
      if(context!==here){context=here;sequences.clear();}
      const fromApi=state._publicNoticesCode===business;
      const notices=(fromApi?state._publicNotices:p.avisos)||[];
      const groups=new Map(),wall=Date.now();
      let wait=Infinity;
      if(!(p.pausa_activa===true||p.pausa_activa==="true"||extra.pausa_activa)){
        for(const row of notices){
          if(!["aviso","programado","publicidad"].includes(row.tipo))continue;
          const item={...row,...extra.avisos_diseno?.[row.id]};
          const pos=item.posicion||"portada";
          if(pos!==area && !["todas","barra_superior","pie","modal"].includes(pos) &&
             !(pos==="espacio_publicitario"&&["portada","subastas"].includes(area)) &&
             !(pos==="subasta_publicidad"&&area==="subastas") && !(pos==="services"&&panel==="services"))continue;
          const id=getKey(business,item);
          if(item.activo===false||dismissed.has(id))continue;
          const from=Date.parse(item.fecha_inicio),end=Date.parse(item.fecha_fin);
          if(end<=wall)continue;
          if(from>wall){wait=Math.min(wait,from-wall);continue;}
          if(end>wall)wait=Math.min(wait,end-wall);
          if(!groups.has(pos))groups.set(pos,new Map());
          groups.get(pos).set(id,item);
        }
      }
      const visible=[];
      for(const [pos,seq] of sequences)if(!groups.has(pos))seq.current=null;
      for(const [pos,list] of groups){
        if(!sequences.has(pos))sequences.set(pos,{current:null,left:0,done:new Map()});
        const seq=sequences.get(pos);
        if(!list.has(seq.current))seq.current=null;
        if(seq.current && seq.left<=0){
          const gap=Math.max(0,Number(list.get(seq.current).intervalo_minutos)||0);
          seq.done.set(seq.current,gap?wall+60000*gap:Infinity);
          seq.current=null;
        }
        if(!seq.current){
          for(const [id,item] of list){
            const next=seq.done.get(id)||0;
            if(next>wall){wait=Math.min(wait,next-wall);continue;}
            seq.current=id;
            seq.left=Math.max(1,Number(item.duracion_segundos)||8)*1000;
            break;
          }
        }
        if(seq.current){
          wait=Math.min(wait,seq.left);
          visible.push({...list.get(seq.current),intervalo_minutos:0});
        }
      }
      if(nativeDraw){
        // El dibujado original es síncrono. Guarda intacta la lista recibida del servidor.
        const original=state._publicNotices,originalCode=state._publicNoticesCode;
        try {
          state._publicNotices=visible;
          state._publicNoticesCode=business;
          nativeDraw();
        } finally {
          state._publicNotices=original;
          state._publicNoticesCode=originalCode;
        }
      }else legacyDraw(visible,business);
      if(Number.isFinite(wait))timer=setTimeout(advance,Math.max(1,Math.ceil(Math.min(wait,2147483600))));
    }
    let layer,signature;
    if(nativeDraw)wpShowAds=advance;
    else installLegacy();
    document.addEventListener("visibilitychange",advance);
    window.addEventListener("pageshow",advance);
    advance();

    // Compatibilidad con la versión anterior a la capa flotante.
    function installLegacy(){
      const style=document.createElement("style");
      style.textContent=".wp-public-ad,.wp-public-ad-modal,.auction-ad-slot{display:none!important}";
      document.head.append(style);
      const pocket=document.getElementById("pocket");
      layer=document.createElement("div");
      layer.id="wp-ad-layer";
      layer.style.cssText="position:fixed;overflow:hidden;pointer-events:none;z-index:2147483647;border-radius:24px";
      document.body.append(layer);
      function fit(){
        const box=pocket.getBoundingClientRect();
        Object.assign(layer.style,{left:box.left+"px",top:box.top+"px",width:box.width+"px",height:box.height+"px"});
      }
      fit();
      window.addEventListener("resize",fit);
      window.addEventListener("scroll",fit,{passive:true});
      if(window.ResizeObserver)new ResizeObserver(fit).observe(pocket);
      new MutationObserver(advance).observe(document.getElementById("app")||pocket,{childList:true});
    }
    function legacyDraw(items,business){
      const next=JSON.stringify(items);
      if(next===signature)return;
      signature=next;
      layer.replaceChildren();
      for(const ad of items){
        const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
        const w=clamp(+ad.ancho_px||+ad.width_px||212,100,340),h=clamp(+ad.alto_px||+ad.height_px||86,56,570);
        const x=clamp(Number(ad.pos_x??50),w/7.2+1,99-w/7.2),y=clamp(Number(ad.pos_y??75),h/12+1,99-h/12);
        const block=document.createElement("aside");
        block.className="wp-float-ad";
        block.style.cssText="position:absolute;overflow:hidden;pointer-events:auto;transform:translate(-50%,-50%);border-radius:12px";
        Object.assign(block.style,{width:w/3.6+"%",height:h/6+"%",left:x+"%",top:y+"%"});
        const dest=String(ad.enlace_url||ad.enlace_destino||ad.enlace_whatsapp||"").trim();
        const digits=dest.replace(/\D/g,"");
        const href=/^https?:\/\//i.test(dest)?dest:/^[+\d ()-]+$/.test(dest)&&digits.length>=9?"https://wa.me/"+(digits.length===9?"51":"")+digits:"";
        const body=document.createElement(href?"a":"div");
        body.className="wp-ad-body";
        if(href){body.href=href;body.rel="noopener noreferrer";body.target="_blank";}
        body.style.cssText="position:absolute;inset:0;display:grid;place-items:center;text-decoration:none;overflow:hidden";
        body.style.backgroundColor=ad.fondo_color||"#111827";
        body.style.color=ad.texto_color||"#fff";
        body.style.opacity=clamp(+ad.opacidad||95,10,100)/100;
        const title=ad.titulo||ad.contenido||"";
        body.setAttribute("aria-label",title||"Aviso");
        if(/^https?:\/\//i.test(ad.media_url||"")){
          const media=document.createElement(ad.tipo_media==="video"?"video":"img");
          if(ad.tipo_media==="video")media.muted=media.autoplay=media.loop=media.playsInline=true;
          else media.alt=title;
          media.src=ad.media_url;
          media.style.cssText="display:block;width:100%;height:100%;position:absolute;inset:0;object-fit:fill";
          body.append(media);
        }
        if(title){
          const label=document.createElement("span");
          label.textContent=title;
          label.style.cssText="text-align:center;padding:4px 6px;overflow:hidden;max-width:100%;text-overflow:ellipsis;white-space:nowrap;font-weight:700";
          if(body.childElementCount)label.style.cssText+=";position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#000b)";
          label.style.fontSize=clamp(+ad.tamano_texto||16,11,32)+"px";
          body.append(label);
        }
        const close=document.createElement("button");
        close.type="button";close.className="wp-ad-x";close.textContent="×";close.setAttribute("aria-label","Cerrar aviso");
        close.style.cssText="position:absolute;top:3px;right:3px;color:white;background:#020617dd;border:1px solid #ffffff80;border-radius:50%;width:30px;height:30px;line-height:1;font-size:20px;padding:0;cursor:pointer";
        close.onclick=()=>{dismissed.add(getKey(business,ad));advance();};
        block.append(body,close);
        layer.append(block);
      }
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();

/* WebPocket · Selección de opciones y fecha solicitada */
;(()=>{
  "use strict";

  const marker="@@WP_OPCIONES_1@@";
  const clean=value=>String(value??"").trim().replace(/\s+/g," ");
  const key=value=>clean(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  // La API existente conserva notas_servicio en las fichas de ambos tipos.
  function unpack(value) {
    const text=String(value||"");
    const at=text.lastIndexOf(marker);
    if(at>=0){
      try{
        const data=JSON.parse(text.slice(at+marker.length));
        if(Array.isArray(data.options)&&data.options.every(x=>typeof x==="string")){
          return {note:text.slice(0,at).trimEnd(),ignoreDate:data.ignoreDate===true,multi:data.multi===true,options:data.options.map(clean).filter(Boolean).slice(0,10),encoded:true};
        }
      }catch{}
    }
    return {note:text,multi:false,options:[],encoded:false};
  }
  function node(tag,cls,text){
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text!=null)el.textContent=text;
    return el;
  }
  function button(cls,label){
    const b=node("button",cls,label);
    b.type="button";
    return b;
  }
  function css(text){
    const style=node("style","",text);
    document.head.append(style);
  }

  const current=()=>state.profiles[state.index];
  const service=row=>["servicio","servicios","service"].includes(key(row?.tipo||row?.modo||row?.tipo_item||row?.categoria));
  const nameOf=row=>String(typeof row==="string"?row:row?.descripcion||row?.nombre||"").split("@@MOCKUP@@")[0].trim();
  const stock=row=>row?.stock==null||String(row.stock).trim()===""?Infinity:Number(row.stock);
  const today=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Lima"}).format(new Date());
  function validDate(text){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(text)||text<today())return false;
    const date=new Date(text+"T00:00:00Z");
    return Number.isFinite(+date)&&date.toISOString().slice(0,10)===text;
  }
  const rules=row=>unpack(row?.notas_servicio);
  const needsChoice=row=>!!row&&(service(row)||rules(row).options.length>0);
  const allRows=()=>{
    const p=current();
    if(!p)return [];
    if(typeof catalogRows==="function")return catalogRows(p);
    return products(p)||[];
  };
  function lookup(id,rows=allRows()){
    const meta=state.cartMeta?.[id];
    if(meta?.wpChoice?.productId){
      const found=rows.find(r=>String(r.id)===meta.wpChoice.productId);
      if(found)return found;
    }
    const name=meta?.name||id;
    return rows.find(r=>nameOf(r)===name)||rows.find(r=>key(nameOf(r))===key(name));
  }
  const lines=()=>Object.keys(state.cart||{}).filter(id=>state.cart[id]>0);
  const related=row=>lines().filter(id=>key(state.cartMeta?.[id]?.name||id)===key(nameOf(row)));
  const quantity=(row,day)=>related(row).filter(id=>!day||state.cartMeta?.[id]?.wpChoice?.date===day).reduce((sum,id)=>sum+Number(state.cart[id]),0);
  const errorFor=(row,selection)=>{
    if(!row||stock(row)<=0)return "Ya no está disponible.";
    if(service(row)&&!validDate(selection?.date||""))return "Elige una fecha a partir de hoy.";
    const cfg=rules(row),values=selection?.options||[];
    if(cfg.options.length&&!values.length)return "Elige al menos una opción.";
    if(!cfg.multi&&values.length>1)return "Elige una sola opción.";
    if(values.some(v=>!cfg.options.includes(v)))return "Revisa las opciones disponibles.";
    if(!service(row)&&selection?.date)return "La ficha ha cambiado. Revisa el pedido.";
    return "";
  };
  function describe(row,selection){
    const label=[nameOf(row)];
    if(selection.options.length)label.push(selection.options.join(", "));
    if(selection.date)label.push("Fecha solicitada "+selection.date.split("-").reverse().join("/"));
    return label.join(" · ").replace(/</g,"‹").replace(/>/g,"›");
  }
  function redraw(){
    state.cartSnapTop=document.getElementById("cart-scroll")?.scrollTop||0;
    window.__wpSessionCart=state.cart;
    window.__wpSessionCartMeta=state.cartMeta;
    render();
  }
  function removeLine(id){
    delete state.cart[id];delete state.cartMeta[id];
  }
  function minus(id){
    if(Number(state.cart[id])<=1)removeLine(id);
    else state.cart[id]--;
    redraw();
  }
  function put(row,selection,amount=1,replace=""){
    const error=errorFor(row,selection);
    if(error)return error;
    const cart=state.cart||(state.cart={}),metas=state.cartMeta||(state.cartMeta={});
    const n=Number(amount);
    if(!Number.isInteger(n)||n<1)return "Revisa la cantidad.";
    if(quantity(row,selection.date)+n-(replace&&(!selection.date||metas[replace]?.wpChoice?.date===selection.date)?Number(cart[replace]||0):0)>stock(row))
      return service(row)?"No hay más cupos disponibles.":"No quedan más unidades disponibles.";
    const id=describe(row,selection);
    if(Object.hasOwn(cart,id)&&id!==replace&&!metas[id]?.wpChoice)return "Ya existe otra ficha con ese nombre. Revisa tu carrito.";
    const previous=replace?metas[replace]:null;
    const price=Number(row.precio??previous?.precio??0);
    const cost=Number(row.precio_compra??row.costo??previous?.costo??0);
    if(replace&&replace!==id)removeLine(replace);
    cart[id]=(replace===id?0:Number(cart[id]||0))+n;
    metas[id]={...previous,name:nameOf(row),precio:price,moneda:row.moneda||"PEN",costo:cost,precio_compra:cost,
      stock:Number.isFinite(stock(row))?stock(row):null,foto:row.foto||"",wpChoice:{...selection,productId:String(row.id||"")}};
    return "";
  }
  css(
    "#wp-pick{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(410px,calc(100vw - 28px));max-width:none;max-height:90vh;max-height:90dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #36506b;border-radius:22px;background:#091321;color:#f6f8ff;box-shadow:0 20px 70px #0008;font:16px/1.4 system-ui;color-scheme:dark}"+
    "#wp-pick::backdrop{background:#020815bb;backdrop-filter:blur(5px)}"+
    "#wp-pick form{display:grid;gap:16px;padding:18px;min-width:0;margin:0}"+
    "#wp-pick header{display:flex;align-items:center;gap:12px}"+
    "#wp-pick h2{margin:0;font-size:20px;overflow-wrap:anywhere;line-height:1.2}"+
    "#wp-pick button{cursor:pointer;color:white;border-radius:12px;font:700 15px system-ui;padding:12px;border:1px solid #40516b;background:#122135}"+
    "#wp-pick .wp-x{width:38px;height:38px;border-radius:50%;font-size:22px;padding:0;flex:none}"+
    "#wp-pick .wp-day{font-weight:700;display:grid;gap:7px;min-width:0}"+
    "#wp-pick input[type=date]{box-sizing:border-box;min-width:0;width:100%;font:500 16px system-ui;padding:12px;background:#111e31;color:#fff;border-radius:12px;border:1px solid #455d78}"+
    "#wp-pick small{display:block;color:#b4c6da;font-size:13px;font-weight:400}"+
    "#wp-pick fieldset{display:grid;gap:8px;min-width:0;padding:0;margin:0;border:0}"+
    "#wp-pick legend{font-weight:700;padding:0 0 10px}"+
    "#wp-pick .wp-alt{display:flex;align-items:center;gap:12px;min-height:44px;overflow-wrap:anywhere;padding:8px 12px;box-sizing:border-box;background:#111f32;border:1px solid #33465e;border-radius:12px;cursor:pointer}"+
    "#wp-pick .wp-alt:has(:checked){border-color:#63ceff;background:#0a334e}"+
    "#wp-pick .wp-alt input{width:19px;height:19px;margin:0;flex:none;accent-color:#51d5ff}"+
    "#wp-pick .wp-confirm,.wp-svc-date{min-height:46px;border:none;border-radius:12px;background:linear-gradient(120deg,#cffa42,#a1fc31);color:#0b1913;font-weight:800;padding:10px 16px}"+
    "#wp-pick .wp-remove-line{white-space:normal;overflow-wrap:anywhere;text-align:left}"+
    "#wp-pick .wp-warning{color:#ffb3aa;font-size:14px}#wp-pick .wp-warning:empty{display:none}"+
    ".wp-svc-date{margin:8px 0;width:100%;cursor:pointer;font-size:15px}"+
    ".wp-pick-link,.wp-edit-choice{background:transparent;color:#87dbff;border:0;cursor:pointer;padding:6px 0;font-weight:700;font-size:13px;text-align:left;display:block}"+
    ".wp-pick-link{grid-column:1/-1;justify-self:center;text-align:center;width:100%}"
  );

  function shell(title){
    const existing=document.getElementById("wp-pick");
    if(existing)existing.remove();
    const dialog=node("dialog");
    dialog.id="wp-pick";
    const form=node("form");
    const head=node("header"),close=button("wp-x","×");
    close.setAttribute("aria-label","Cerrar");
    close.onclick=()=>dialog.close();
    const heading=node("h2","",title);
    heading.id="wp-pick-title";dialog.setAttribute("aria-labelledby",heading.id);
    head.append(close,heading);form.append(head);dialog.append(form);
    dialog.addEventListener("close",()=>dialog.remove(),{once:true});
    document.body.append(dialog);
    return {dialog,form};
  }
  function choose(row,replace="",openCart=false){
    const p=current(),cfg=rules(row),isService=service(row);
    const {dialog,form}=shell(nameOf(row));
    const old=state.cartMeta?.[replace]?.wpChoice;
    const amount=replace?Number(state.cart[replace]):1;
    let day;
    if(isService){
      const dateLabel=node("label","wp-day","¿Qué día quieres el servicio?");
      day=node("input");day.type="date";day.name="fecha_solicitada";day.min=today();day.required=true;
      const proposed=cfg.ignoreDate?"":String(row.fecha_servicio||"").slice(0,10);
      day.value=validDate(old?.date)?old.date:validDate(proposed)?proposed:"";
      dateLabel.append(day,node("small","","Fecha sujeta a confirmación del negocio."));
      form.append(dateLabel);
    }
    const inputs=[];
    if(cfg.options.length){
      const group=node("fieldset");
      group.append(node("legend","",cfg.multi?"Elige una o varias opciones":"Elige una opción"));
      for(const option of cfg.options){
        const label=node("label","wp-alt");
        const input=node("input");
        input.type=cfg.multi?"checkbox":"radio";input.name="opcion";input.value=option;
        input.checked=old?.options?.includes(option)||cfg.options.length===1;
        inputs.push(input);
        label.append(input,node("span","",option));group.append(label);
      }
      form.append(group);
    }
    const warning=node("div","wp-warning");warning.setAttribute("role","alert");
    const money=row.moneda==="USD"?"$":row.moneda==="EUR"?"€":"S/";
    const submit=button("wp-confirm",(replace?"Guardar selección":"Añadir al carrito")+" · "+money+" "+(Number(row.precio||0)*amount).toFixed(2));
    submit.type="submit";
    form.append(warning,submit);
    form.onsubmit=event=>{
      event.preventDefault();
      if(p!==current()){dialog.close();return;}
      const fresh=allRows().find(x=>row.id?x.id===row.id:nameOf(x)===nameOf(row));
      if(!fresh||replace&&!state.cart[replace]){warning.textContent="La ficha cambió. Vuelve al catálogo.";return;}
      const choice={date:day?.value||"",options:inputs.filter(i=>i.checked).map(i=>i.value)};
      const err=put(fresh,choice,amount,replace);
      if(err){warning.textContent=err;return;}
      dialog.close();
      if(openCart){state.panel="cart";state.cartView="checkout";}
      redraw();
    };
    dialog.showModal();
  }
  function subtract(row){
    const ids=related(row);
    if(!ids.length)return;
    if(ids.length===1)return minus(ids[0]);
    const {dialog,form}=shell("¿De cuál quieres quitar una unidad?");
    for(const id of ids){
      const b=button("wp-remove-line",id+" × "+state.cart[id]);
      b.onclick=()=>{dialog.close();minus(id);};form.append(b);
    }
    dialog.showModal();
  }

  // Las versiones anteriores del carrito solo muestran el mensaje de éxito.
  function offerSummary(){
    if(typeof wpOrderLink==="function")return;
    const p=current();
    let prefs;
    try{prefs=typeof p.estilo_marco==="string"?JSON.parse(p.estilo_marco):p.estilo_marco;}catch{return;}
    if(prefs?.cart_whatsapp!==true)return;
    const raw=String(prefs.redes?.whatsapp||p.whatsapp||p.telefono||p.celular||"");
    let phone=(raw.match(/(?:wa\.me\/|[?&]phone=)(\+?\d+)/i)?.[1]||raw).replace(/\D/g,"");
    if(phone.length===9)phone="51"+phone;
    const buyer=document.getElementById("name-pay-input")?.value.trim();
    if(!buyer||!/^\d{9,15}$/.test(phone)||!lines().length)return;
    const cart=state.cart,totals=new Map();
    const message=["Hola, soy "+buyer+". Mi pedido en WebPocket:"];
    for(const id of lines()){
      const count=Number(cart[id]),meta=state.cartMeta[id]||{};
      const sum=count*Number(meta.precio||0),unit=meta.moneda||"PEN";
      message.push("• "+id+" × "+count+" — "+unit+" "+sum.toFixed(2));
      totals.set(unit,(totals.get(unit)||0)+sum);
    }
    for(const [unit,sum] of totals)message.push("Total "+unit+" "+sum.toFixed(2));
    const notes=document.getElementById("name-pay-notes")?.value.trim();
    if(notes)message.push("Nota: "+notes);
    const link=node("a","wp-order-wa","Enviar resumen por WhatsApp");
    link.href="https://wa.me/"+phone+"?text="+encodeURIComponent(message.join("\n").replace(/[\uD800-\uDFFF]/gu,"�"));
    link.target="_blank";link.rel="noopener noreferrer";
    link.style.cssText="display:block;width:100%;border-radius:14px;background:#29d779;color:#062818;font-weight:800;padding:14px;text-align:center;text-decoration:none";
    const observer=new MutationObserver(()=>{
      const text=document.getElementById("app-modal-text")?.textContent||"";
      const actions=document.getElementById("app-modal-actions");
      if(current()!==p){stop();return;}
      if(cart!==state.cart&&actions&&/^Pedido enviado/.test(text)){
        stop();
        if(!actions.querySelector(".wp-order-wa"))actions.prepend(link);
      }
    });
    const stop=()=>{clearTimeout(timeout);observer.disconnect();};
    const timeout=setTimeout(stop,25000);
    observer.observe(document.body,{subtree:true,childList:true});
  }
  function announce(text){
    if(typeof window.appAlert==="function")void window.appAlert(text);
    else window.alert(text);
  }

  const hasDate=()=>lines().some(id=>state.cartMeta?.[id]?.wpChoice?.date);
  let reserving=false;
  function mountPhone(){
    const name=document.getElementById("name-pay-input");
    if(!name||!hasDate()||document.getElementById("wp-reserve-tel"))return;
    const phone=node("input");
    Object.assign(phone,{id:"wp-reserve-tel",type:"tel",autocomplete:"tel",required:true,maxLength:24,placeholder:"Teléfono de la reserva"});
    phone.setAttribute("aria-label","Teléfono de la reserva");
    phone.style.cssText="width:100%;box-sizing:border-box;padding:12px;margin:0 0 12px;border-radius:12px;background:#101827;color:white;border:1px solid #64748b;font-size:16px";
    name.after(phone);
    const hint=name.previousElementSibling;
    if(hint?.tagName==="P")hint.textContent="Nombre y teléfono para reservar. La nota es opcional.";
  }
  async function reserve(btn,rows){
    if(reserving)return;
    mountPhone();
    const nombre=document.getElementById("name-pay-input")?.value.trim();
    if(!nombre)return announce("Escribe tu nombre para identificar la reserva.");
    const raw=(document.getElementById("wp-reserve-tel")?.value||"").replace(/[ ()+-]/g,"");
    if(!/^\d{9,15}$/.test(raw))return announce("Indica tu teléfono de 9 dígitos o el número con código de país.");
    const telefono=raw.length===9?"51"+raw:raw;
    const notas=document.getElementById("name-pay-notes")?.value.trim()||"";
    const p=current(),codigo=String(p.codigo_cliente||p.codigo||"").trim();
    if(!codigo||codigo.startsWith("demo-"))return announce("Este perfil de ejemplo no guarda reservas reales.");
    const cart=state.cart,previous=btn.textContent;
    reserving=true;btn.disabled=true;btn.textContent="Reservando…";
    try{
      const items=lines().map(label=>{
        const row=lookup(label,rows),meta=state.cartMeta?.[label]||{};
        if(!row?.id)throw new Error("Revisa el catálogo y vuelve a agregar "+label+".");
        const precio=Number(meta.precio??row.precio??0),cantidad=Number(cart[label]);
        return {id:row.id,producto:label,fecha:meta.wpChoice?.date||null,opciones:meta.wpChoice?.options||[],
          cantidad,precio,total:precio*cantidad,moneda:meta.moneda||row.moneda||"PEN"};
      });
      const r=await send({action:"pedido_reservar",codigo_cliente:codigo,nombre_cliente:nombre,telefono,notas,items});
      if(!r?.ok||!r.orden_id)throw new Error(r?.error||"No se pudo confirmar la reserva.");
      try{localStorage.setItem("wp_buyer_name",nombre);}catch{}
      let link="";
      if(current()===p&&cart===state.cart){
        try{
          if(typeof wpShopPhone==="function"&&typeof wpOrderLink==="function"){
            const wa=wpShopPhone(p);
            if(wa)link=wpOrderLink(wa,items,nombre,["Teléfono "+telefono,notas].filter(Boolean).join(" · "));
          }else offerSummary();
        }catch{}
        state.cart={};state.cartMeta={};window.__wpSessionCart=state.cart;window.__wpSessionCartMeta=state.cartMeta;
        state.showNamePay=false;state.cartView="cart";state.panel=null;
        try{if(typeof saveCartState==="function")saveCartState(p);if(typeof mountCartFab==="function")mountCartFab(p);render();}catch{}
      }
      if(link&&typeof wpOrderSuccess==="function"){void wpOrderSuccess(link);return;}
      announce("Pedido enviado. Tu reserva quedó registrada.");
    }catch(e){announce(e.message||"No se pudo confirmar la reserva.");}
    finally{reserving=false;btn.disabled=false;btn.textContent=previous;}
  }
  function block(event){event.preventDefault();event.stopImmediatePropagation();}
  // El resumen usa como clave el texto de cada línea. También lo utiliza pedido_registrar y el enlace a WhatsApp.
  window.addEventListener("click",event=>{
    if(reserving){block(event);return;}
    const b=event.target.closest?.("[data-pedir],[data-quitar],[data-cart-pagar],[data-name-pay-send],[data-order],[data-pay]");
    if(!b||!current()||b.disabled)return;
    const id=b.dataset.pedir||b.dataset.quitar;
    const rows=allRows();
    if(id){
      const row=lookup(id,rows),selected=state.cartMeta?.[id]?.wpChoice;
      if(row&&stock(row)<=0&&b.hasAttribute("data-pedir")){
        block(event);announce("Ya no está disponible.");return;
      }
      if(!selected&&!needsChoice(row))return;
      block(event);
      if(b.hasAttribute("data-quitar")){
        if(selected||state.panel==="cart")minus(id);else subtract(row);
        return;
      }
      if(!row||stock(row)<=0)return announce("Ya no está disponible.");
      if(!selected)return choose(row,state.panel==="cart"&&state.cart[id]?id:"");
      const err=put(row,selected);
      if(err)announce(err);else redraw();
      return;
    }
    // El chat también puede haber añadido una línea sin fecha o sin opciones.
    for(const line of lines()){
      const row=lookup(line,rows),selection=state.cartMeta?.[line]?.wpChoice;
      if(!selection&&!needsChoice(row))continue;
      if(!row||stock(row)<=0){
        block(event);removeLine(line);state.showNamePay=false;redraw();
        announce("Se retiró un artículo agotado. Revisa tu carrito.");return;
      }
      if(errorFor(row,selection)){
        block(event);
        if(state.showNamePay){state.showNamePay=false;redraw();}
        choose(row,line);return;
      }
      if(quantity(row,selection?.date)>stock(row)){
        block(event);announce("Revisa la cantidad de "+nameOf(row)+". Solo quedan "+stock(row)+".");return;
      }
    }
    if(hasDate()){
      if(b.hasAttribute("data-name-pay-send")){block(event);void reserve(b,rows);return;}
      if(!b.hasAttribute("data-cart-pagar")){block(event);state.showNamePay=true;state.panel="cart";state.cartView="checkout";redraw();return;}
    }
    if(b.hasAttribute("data-name-pay-send")&&lines().some(id=>state.cartMeta?.[id]?.wpChoice))offerSummary();
  },true);

  function refresh(){
    if(!["products","services","cart"].includes(state.panel)||!current())return;
    mountPhone();
    const root=document.getElementById("app"),rows=allRows();
    if(!root)return;
    for(const b of root.querySelectorAll("[data-pedir]")){
      const id=b.dataset.pedir,row=lookup(id,rows);
      if(!row||!needsChoice(row)&&!state.cartMeta?.[id]?.wpChoice)continue;
      const n=quantity(row),full=service(row)?state.panel==="cart"&&quantity(row,state.cartMeta?.[id]?.wpChoice?.date)>=stock(row):n>=stock(row);
      if(state.panel==="cart"){
        b.disabled=full;
        const details=b.parentElement?.previousElementSibling;
        if(details&&!details.querySelector(".wp-edit-choice")){
          const change=button("wp-edit-choice",state.cartMeta?.[id]?.wpChoice?"Cambiar selección":"Completar selección");
          change.onclick=()=>choose(row,id);
          details.style.minWidth="0";details.style.overflowWrap="anywhere";
          details.append(change);
        }
        continue;
      }
      const card=b.closest("[data-prod-id]")||b.closest(".product");
      if(!card)continue;
      if(stock(row)<=0){card.style.display="none";continue;}
      const counter=card.querySelector("[data-qty-label]");
      if(counter&&counter.textContent!==String(n))counter.textContent=String(n);
      b.disabled=full;
      const less=card.querySelector("[data-quitar]");
      if(less)less.disabled=n===0;
      let link=card.querySelector(".wp-pick-link");
      if(!link){
        link=button("wp-pick-link",service(row)?"Elegir fecha":"Elegir opciones");
        link.onclick=()=>choose(row);
        if(card.classList.contains("prod-excel-row")||b.parentElement===card)card.append(link);
        else (card.querySelector(".prod-actions")||b.parentElement).before(link);
      }
      link.disabled=full;
      const caption=full?"Límite alcanzado":service(row)?"Elegir fecha":"Elegir opciones";
      if(link.textContent!==caption)link.textContent=caption;
    }
    for(const ask of root.querySelectorAll(".svc-ask[data-svc-name]")){
      const row=rows.find(r=>service(r)&&nameOf(r)===ask.dataset.svcName);
      if(!row||stock(row)<=0||ask.parentElement.querySelector(".wp-svc-date"))continue;
      if(typeof isCV==="function"&&isCV(current())&&![true,1,"true","1"].includes(current().carrito_activo))continue;
      const day=button("wp-svc-date","Elegir fecha");
      day.onclick=()=>choose(row,"",true);
      ask.before(day);
    }
  }
  const start=()=>{
    const root=document.getElementById("app");
    if(!root)return;
    new MutationObserver(refresh).observe(root,{childList:true,subtree:true});
    refresh();
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();
