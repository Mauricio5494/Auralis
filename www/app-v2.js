(() => {
  "use strict";

  // ---------- Sistema de logging para diagnóstico de crash en dispositivos Huawei ----------
  function logDebug(tag, msg) {
    try {
      console.log(`[AURALIS-DEBUG][${tag}] ${msg}`);
    } catch { /* evitar que el propio logging crashee */ }
  }

  // ---------- Captura global de errores JS ----------
  window.addEventListener("error", (e) => {
    logDebug("FATAL_JS", "Error no capturado: " + (e.message || "desconocido") + " en " + (e.filename || "desconocido") + ":" + (e.lineno || "?"));
  });
  window.addEventListener("unhandledrejection", (e) => {
    logDebug("FATAL_PROMISE", "Promesa rechazada: " + (e.reason ? String(e.reason) : "desconocido"));
  });

  // Identificador de compilación para diagnóstico
  const BUILD_ID = "AURALIS-V05B-1-B47";

  // Versión de la app (se sincroniza con versionName de android/app/build.gradle)
  const APP_VERSION = "v0.5b-1";

  // ---------- Detección de dispositivo ----------
  function esDispositivoHuawei() {
    const ua = navigator.userAgent || "";
    return /Huawei|HONOR|honeymate/i.test(ua);
  }

  const esHuawei = esDispositivoHuawei();
  logDebug("INIT", "Build ID: " + BUILD_ID + " | App: " + APP_VERSION + " | Huawei: " + esHuawei + " | UA: " + (navigator.userAgent || "").substring(0, 120));

  // ---------- Elementos DOM ----------
  const $ = (id) => document.getElementById(id);
  const el = {
    scroll: $("scroll"),
    screen: $("screen"),
    homeHeader: $("homeHeader"),
    profile: $("profile"),
    tabTodos: $("tabTodos"),
    tabMusica: $("tabMusica"),
    tabPlaylists: $("tabPlaylists"),
    tabAlbums: $("tabAlbums"),
    btnBuscar: $("btnBuscar"),
    barraEscaneo: $("barraEscaneo"),
    barraProgreso: $("barraProgreso"),
    textoEscaneo: $("textoEscaneo"),
    mini: $("mini"),
    miniOpen: $("miniOpen"),
    miniPlay: $("miniPlay"),
    miniNext: $("miniNext"),
    progress: $("progress"),
    navInicio: $("navInicio"),
    navOperaciones: $("navOperaciones"),
    navBiblioteca: $("navBiblioteca"),
    navCrear: $("navCrear"),
    iconInicio: $("iconInicio"),
    iconOperaciones: $("iconOperaciones"),
    iconBiblioteca: $("iconBiblioteca"),
    iconCrear: $("iconCrear"),
    modalOperaciones: $("modalOperaciones"),
    modalCrearNav: $("modalCrearNav"),
    dialog: $("dialog"),
    sheetTitle: $("sheetTitle"),
    sheetContent: $("sheetContent"),
    closeSheet: $("closeSheet"),
    toast: $("toast"),
    toastMsg: $("toastMsg"),
    toastBtn: $("toastBtn"),
    overlayCarga: $("overlayCarga"),
    overlayCargaMsg: $("overlayCargaMsg"),
    fabCrearPlaylist: $("fabCrearPlaylist"),
    modalCrearEntidad: $("modalCrearEntidad"),
    modalUsers: $("modalUsers"),
    modalSinUsuario: $("modalSinUsuario"),
    btnSinUsuarioCerrar: $("btnSinUsuarioCerrar"),
    btnSinUsuarioCrear: $("btnSinUsuarioCrear"),
    newUserName: $("newUserName"),
    btnCreateUser: $("btnCreateUser"),
    userList: $("userList"),
    modalCrear: $("modalCrear"),
    nuevaPlaylist: $("nuevaPlaylist"),
    btnCrearPlaylist: $("btnCrearPlaylist"),
    btnSubirCancionModal: $("btnSubirCancionModal"),
    inputArchivos: $("inputArchivos"),
    inputCarpetaMasiva: $("inputCarpetaMasiva"),
    inputCarpeta: $("inputCarpeta"),
    inputAvatar: $("inputAvatar"),
    audioPlayer: $("audioPlayer"),
    audioPreload: $("audioPreload"),
    contextMenu: $("contextMenu"),
    btnCarpetaOk: $("btnCarpetaOk"),
    btnCarpetaConfigurar: $("btnCarpetaConfigurar"),
    modalCarpeta: $("modalCarpeta"),
    // Modal descargar — paso 1: confirmación
    chkDescargarConfirmar: $("chkDescargarConfirmar"),
    btnDescargarConfirmarAceptar: $("btnDescargarConfirmarAceptar"),
    btnDescargarConfirmarCancelar: $("btnDescargarConfirmarCancelar"),
    modalDescargarConfirmar: $("modalDescargarConfirmar"),
    // Modal descargar — paso 2: elegir servicio
    selDescargarServicio: $("selDescargarServicio"),
    btnDescargarServicioAceptar: $("btnDescargarServicioAceptar"),
    btnDescargarServicioCancelar: $("btnDescargarServicioCancelar"),
    modalDescargarServicio: $("modalDescargarServicio"),
    // Modal renombrar playlist
    modalRenombrarPlaylist: $("modalRenombrarPlaylist"),
    modalRenombrarNombre: $("modalRenombrarNombre"),
    modalRenombrarNota: $("modalRenombrarNota"),
    modalRenombrarGuardar: $("modalRenombrarGuardar"),
    modalRenombrarCancelar: $("modalRenombrarCancelar"),
    // Modal editar tags de playlist
    modalEditarTagsPlaylist: $("modalEditarTagsPlaylist"),
    modalEditarTagsInput: $("modalEditarTagsInput"),
    modalEditarPlaylistNota: $("modalEditarPlaylistNota"),
    modalEditarTagsGuardar: $("modalEditarTagsGuardar"),
    modalEditarTagsCancelar: $("modalEditarTagsCancelar"),
    // Modal tags al crear playlist
    modalTagsCrearPlaylist: $("modalTagsCrearPlaylist"),
    modalTagsInput: $("modalTagsInput"),
    modalTagsGuardar: $("modalTagsGuardar"),
    modalTagsCancelar: $("modalTagsCancelar"),
    // Modal eliminar canción
    modalEliminarCancion: $("modalEliminarCancion"),
    modalEliminarMensaje: $("modalEliminarMensaje"),
    modalEliminarAceptar: $("modalEliminarAceptar"),
    modalEliminarCancelar: $("modalEliminarCancelar"),
    // Modal tutorial batería Android 9+
    modalTutorialBateria: $("modalTutorialBateria"),
    btnTutorialBateriaCerrar: $("btnTutorialBateriaCerrar"),
    modalPermisosAlmacenamiento: $("modalPermisosAlmacenamiento"),
    btnPermisosAlmacenamientoCerrar: $("btnPermisosAlmacenamientoCerrar"),
    // Profile Drawer
    drawerScrim: $("drawerScrim"),
    profileDrawer: $("profileDrawer"),
    drawerScroll: $("drawerScroll"),
    btnEditFav: $("btnEditFav"),
    btnEditPlaylist: $("btnEditPlaylist"),
    btnEditQuitarPlaylist: $("btnEditQuitarPlaylist"),
    navEditContainer: document.querySelector(".bottom-nav-edit"),
    drawerAvatar: $("drawerAvatar"),
    drawerName: $("drawerName"),
    drawerViewProfile: $("drawerViewProfile"),
    drawerAddAccount: $("drawerAddAccount"),
    drawerChangeAvatar: $("drawerChangeAvatar"),
  };

  // ---------- Estado ----------
  let db = null;
  let dbLista = false;
  let currentUser = null;
  let currentTrack = null;
  let isPlaying = false;
  let animationFrame = null;
  let canciones = [];
  let cancionesPorId = new Map();
  let cacheListarTodo = null; // caché en memoria del resultado de listarTodo()
  let ultimaFirmaRender = null; // firma de datos para evitar re-render innecesario
  let datosVersion = 0; // se incrementa en cada mutación de datos para forzar repintado
  let playlists = [];
  let playlistAbierta = null;
  let albumAbierta = null;
  let favoritosUsuario = [];
  let favoritosIds = new Set();
  let favoritosPlaylistUsuario = [];
let blacklistUsuario = [];      // registros { usuarioId, cancionId, fecha }
let blacklistIds = new Set();   // ids de canciones en lista negra del usuario actual
  let albumes = [];       // registros { tipo:"album", nombre, tags:[], portadaUrl, fechaCreacion }
  let recientesIds = [];
  let playlistActiva = null;
  let audioUrlActual = null;
  let audioUrlPreload = null;
  let appIniciada = false;

  // Estado para confirmación de búsqueda por género/tag
  let generoABuscar = null;
  let tagABuscar = null;
  let noPreguntarBusqueda = false;

// Estado de selección múltiple
let seleccionados = new Set();   // IDs seleccionados (canciones o playlists)
let modoSeleccion = false;       // true cuando el modo selección está activo
let tipoSeleccion = null;        // 'song' | 'playlist' | null — solo un tipo a la vez

// Lee el margen superior real del sistema desde Android (status bar, notch, etc.)
// y lo aplica como variable CSS --safe-top para evitar espacios blancos visuales.
// Se puede invocar desde Java con un valor directo (más fiable) o leerlo de la interfaz nativa.
function aplicarSafeTopDesdeAndroid(insetTopForzado) {
  try {
    logDebug("SAFE_TOP", "Llamada con inset forzado: " + (insetTopForzado !== undefined ? insetTopForzado : "undefined") + " | Huawei: " + esHuawei);

    // En dispositivos Huawei (EMUI 12) se omite la lectura de insets del sistema
    // para evitar crashes al iniciar por problemas de safe-area-inset en su WebView.
    if (esHuawei) {
      document.documentElement.style.setProperty('--safe-top', '0px');
      logDebug("SAFE_TOP", "Huawei detectado: safe-top forzado a 0px");
      return;
    }

    let insetTop = 0;

    if (insetTopForzado !== undefined && !isNaN(insetTopForzado)) {
      // Valor enviado directamente desde Java (más fiable al volver del home)
      insetTop = insetTopForzado;
    } else if (window.AuralisAudioService && typeof window.AuralisAudioService.getSystemInsetTop === 'function') {
      // Fallback: leer via JavaScriptInterface
      insetTop = window.AuralisAudioService.getSystemInsetTop() || 0;
      logDebug("SAFE_TOP", "Inset leído desde Java: " + insetTop);
    }

    document.documentElement.style.setProperty('--safe-top', insetTop + 'px');
    logDebug("SAFE_TOP", "safe-top aplicado: " + insetTop + "px");
  } catch (e) {
    logDebug("SAFE_TOP_ERROR", "Excepción: " + (e.message || String(e)));
  }
}

// Reintentar la lectura del safe-top si el servicio nativo aún no está listo al iniciar.
// Esto evita que el safe-top quede en 0px y la vista se desplace al abrir la app.
function reintentarSafeTop(intento) {
  if (intento > 10) return;
  setTimeout(() => {
    const yaTieneValor = window.AuralisAudioService && typeof window.AuralisAudioService.getSystemInsetTop === 'function';
    if (!yaTieneValor) {
      aplicarSafeTopDesdeAndroid();
      reintentarSafeTop(intento + 1);
    }
  }, 500);
}

// Volver a aplicar el safe-top cuando la app recupera el foco (volver del home/minimizado).
document.addEventListener('resume', () => {
  setTimeout(() => { aplicarSafeTopDesdeAndroid(); }, 100);
}, false);

  // Estado de vistas
  let view = "home";         // "home" | "collection" | "library" | "playlist" | "now"
  let tab = "all";           // "all" | "music" | "playlists"
  let lastCollection = "all";
  let returnView = "home";
  let navStack = [];         // Historial de navegación para el botón atrás
  let virtualizado;          // Estado de virtualización de lista (se inicializa en búsqueda)

  // Guarda el estado actual en el historial antes de navegar a una nueva vista.
  // No se usa para render() interno ni para el reproductor (view === "now").
  function pushNav() {
    if (view === "now") return; // El reproductor usa su propio sistema nowReturn
    navStack.push({
      view,
      tab,
      playlistAbierta,
      albumAbierta,
    });
    if (navStack.length > 50) navStack.shift(); // Límite para evitar crecimiento infinito
    console.log("[NAV] pushNav:", { view, tab, playlistAbierta, albumAbierta }, "stack:", navStack.length);
  }
  let shuffle = false;
  let sort = false;
  let sortKey = "nombre";      // nombre | added | popular | favoritos
  let sortInverted = false;
  let nowReturn = "home";
  let nowReturnScroll = 0;
  let restoreScroll = null;
  let playbackOrigin = { type: "Biblioteca", name: "Todas las canciones" };
  let playbackShuffle = false;
  let repeatMode = "all";
  let queueOriginal = [];
  let playbackToken = 0;

  // Referencia al listener del buscador de playlist (mantenido por compatibilidad)
  let playlistSearchListener = null;

  // Expone el filtro de playlist al scope global para usarlo desde oninput inline en el HTML
  window.auralisPlaylistFilter = (q) => filterList(playlistSongs(), q);

  // Polling del buscador de playlist (fallback robusto para WebView Android donde
  // los eventos input/oninput se pierden tras re-renders con innerHTML)
  let playlistSearchInterval = null;
  let lastSearchValue = "";
  function startPlaylistSearchPoll() {
    if (playlistSearchInterval) return;
    lastSearchValue = "";
    playlistSearchInterval = setInterval(() => {
      const si = $("searchInput");
      if (!si) { stopPlaylistSearchPoll(); return; }
      if (si.value !== lastSearchValue) {
        lastSearchValue = si.value;
        reordenarPlaylistBusqueda(si.value);
      }
    }, 150);
  }
  function stopPlaylistSearchPoll() {
    if (playlistSearchInterval) {
      clearInterval(playlistSearchInterval);
      playlistSearchInterval = null;
    }
    lastSearchValue = "";
  }

  // Profile Drawer state
  let drawerOpen = false;

  // Lazy loading: cuántas canciones mostrar en "Todas las canciones"
  let cancionesMostradas = 10;
  const CANCIONES_POR_LOTE = 10;

  // Temas de la app
  let temaUsuario = null;
  const TEMAS = {
    oscuro: {
      bg: "#000", surface: "#141414", surfaceLift: "#1e1e1e",
      accent: "#E1289F", accentSecundario: "#E1289F", fgSecundario: "#fff", fg: "#fff"
    },
    zulu: {
      bg: "#0b120b", surface: "#141b14", surfaceLift: "#1c261c",
      accent: "#10b981", accentSecundario: "#10b981", fgSecundario: "#fff", fg: "#dcfce7"
    },
    carmesí: {
      bg: "#120808", surface: "#1b1212", surfaceLift: "#241818",
      accent: "#ef4444", accentSecundario: "#ef4444", fgSecundario: "#fff", fg: "#fecaca"
    },
    azul: {
      bg: "#080a12", surface: "#12161b", surfaceLift: "#1a2028",
      accent: "#0ea5e9", accentSecundario: "#0ea5e9", fgSecundario: "#fff", fg: "#bfdbfe"
    }
  };

  // External links (original URLs from project)
  const EXTERNAL_LINKS = {
    fiverr: "https://es.fiverr.com/sellers/sparky5494",
    github: "https://mauricio5494.github.io/matriz-portfolio/",
    linkedin: "https://www.linkedin.com/in/mauricio-gori-lluberas-155927452/",
    paypal: "https://www.paypal.com/ncp/payment/DRXREEXKF8PNS",
    descargar: "https://www.audioforges.com/youtube-to-wav",
  };

  // Busqueda
  let terminoBusqueda = "";
  let debounceBusqueda = null;

  // Guardas
  let renderizando = false;
  let renderPendiente = false;
  let previousCancionIds = new Set();

  // Toast timer
  let toastTimer = null;

  // --- Cleanup tracking ---
  const eventCleanups = [];
  function on(element, event, handler, options) {
    element.addEventListener(event, handler, options);
    eventCleanups.push({ element, event, handler, options });
  }
  function offAll() {
    for (const { element, event, handler, options } of eventCleanups) {
      element.removeEventListener(event, handler, options);
    }
    eventCleanups.length = 0;
  }
  // Exponer para debug si se necesita
  window.__auralisCleanup = offAll;

  // ---------- Utilidades ----------
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function count(n) { return `${n} ${n === 1 ? 'canción' : 'canciones'}`; }

  function truncarTexto(texto, max = 5) {
    if (!texto) return "";
    return texto.length > max ? texto.slice(0, max) + "…" : texto;
  }

  function tagsHTML(tags) {
    if (!tags || !tags.length) return "";
    const items = tags.slice(0, 2);
    const resto = tags.length - 2;
    const primero = items.map(t => `<span class="tag-chip" data-tag="${esc(t)}">${truncarTexto(t)}</span>`).join("");
    const mas = resto > 0 ? `<span class="tag-chip tag-more" data-tag-mas="${esc(tags.join(','))}">+${resto}</span>` : "";
    return `<div class="tags-chips">${primero}${mas}</div>`;
  }

  function generosHTML(generos) {
    if (!generos || !generos.length) return "";
    const items = generos.slice(0, 1);
    const resto = generos.length - 1;
    const primero = items.map(g => `<span class="genre-flair" data-genero="${esc(g)}">${esc(g)}</span>`).join("");
    const mas = resto > 0 ? `<span class="genre-flair genre-more" data-genero-mas="${esc(generos.join(','))}">+${resto}</span>` : "";
    return `<div class="genre-chips">${primero}${mas}</div>`;
  }

  function todosGenerosHTML(generos) {
    if (!generos || !generos.length) return "";
    return `<div class="genre-chips">${generos.map(g => `<span class="genre-flair" data-genero="${esc(g)}">${esc(g)}</span>`).join("")}</div>`;
  }

  function generosYTagsHTML(generos, tags) {
    const g = generosHTML(generos);
    const t = tagsHTML(tags);
    if (!g && !t) return "";
    if (!g) return t;
    if (!t) return g;
    return `<div class="meta-badges">${g}${t}</div>`;
  }

  // ---------- Modal: lista de géneros/tags para búsqueda --------
  function mostrarListaGenerosTags(tipo, valores) {
    modalListaTipo = tipo;
    modalListaValores = valores;
    elModalListaTitulo.textContent = tipo === "género" ? "Seleccionar género" : "Seleccionar tag";
    renderListaGenerosTags();
    elModalListaGenerosTags.classList.add("open");
  }

  function renderListaGenerosTags() {
    const filtro = elModalListaFiltro ? elModalListaFiltro.value.trim().toLowerCase() : "";
    const filtrados = filtro ? modalListaValores.filter(v => v.toLowerCase().includes(filtro)) : modalListaValores;
    elModalListaContenido.innerHTML = filtrados.map(v =>
      `<div class="lista-item" data-valor="${esc(v)}">${esc(v)}</div>`
    ).join("");
  }

  function colorParaNombre(nombre) {
    let hash = 0;
    for (let i = 0; i < nombre.length; i++) hash = ((hash << 5) - hash) + nombre.charCodeAt(i);
    hash |= 0;
    return `hsl(${Math.abs(hash) % 360}, 65%, 45%)`;
  }

  function formatearTiempo(segundos) {
    segundos = Number.isFinite(segundos) && segundos >= 0 ? segundos : 0;
    const m = Math.floor(segundos / 60);
    const s = Math.floor(segundos % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function coverHTML(item, extra = "", allowGif = false, allowFlip = false) {
    // La playlist "Favoritos" siempre muestra el corazón (misma imagen del acceso rápido)
    if (item && item.favoritos === true) {
      const color = item.color || "#692CA7";
      return `<span class="cover ${extra}" style="--art:${color}" aria-hidden="true"><div style="display:flex;justify-content:center;align-items:center;width:100%;height:100%;"><svg viewBox="0 0 24 24" width="28" height="28" style="fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg></div></span>`;
    }
    const portada1 = item.portadaUrl || null;
    const portada2 = item.portadaUrl2 || null;
    const clave = String(item.id || item.nombre || "cover");
    const src1 = obtenerUrlConCache(portada1, clave + ":1");
    const src2 = obtenerUrlConCache(portada2, clave + ":2");
    // Efecto flip coin solo cuando se permite explícamente (vista macro / hero de álbum)
    if (allowFlip && portada1 && portada2) {
      const isGif1 = allowGif && typeof portada1 === "string" && portada1.includes("image/gif");
      const gifClass1 = isGif1 ? " cover-gif" : "";
      const letra = (item.nombre || "?").charAt(0).toUpperCase();
      const color = colorParaNombre(item.nombre);
      return `<span class="cover-flip ${extra}" style="--art:#333" aria-hidden="true">
        <div class="cover-flip__face cover-flip__face--front${gifClass1}"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src1 || "")}" alt="${i18n.t('caratulaAlbum')}" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('caratula')}</div></div>
        <div class="cover-flip__face cover-flip__face--back"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src2 || "")}" alt="${i18n.t('imagenArtista')}" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('artista')}</div></div>
      </span>`;
    }
    if (portada1) {
      const isGif = allowGif && typeof portada1 === "string" && portada1.includes("image/gif");
      const gifClass = isGif ? " cover-gif" : "";
      const letra = (item.nombre || "?").charAt(0).toUpperCase();
      const color = colorParaNombre(item.nombre);
      return `<span class="cover${gifClass} ${extra}" style="--art:#333" aria-hidden="true"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src1 || "")}" alt="" class="lazy-cover" decoding="async"></span>`;
    }
    const color = colorParaNombre(item.nombre);
    const letra = (item.nombre || "?").charAt(0).toUpperCase();
    return `<span class="cover ${extra}" style="--art:${color}" aria-hidden="true"><span class="cover-letra">${esc(letra)}</span></span>`;
  }

  function nombreMarqueeHTML(nombre, esActual = false) {
    if (!nombre || nombre.length <= 25) return esc(nombre);
    const cls = esActual ? 'title-marquee' : 'song-name';
    return `<span class="${cls}">${esc(nombre)}</span>`;
  }

  function aplicarMarqueeTitulos() {
    try {
      document.querySelectorAll('.title-marquee').forEach(el => {
        if (!el.isConnected) return;
        const contenedor = el.closest('.title-marquee-container');
        if (!contenedor || !contenedor.isConnected) return;
        const textoW = el.scrollWidth;
        const contenedorW = contenedor.offsetWidth;
        if (textoW > contenedorW) {
          const dist = -(textoW - contenedorW - 0);
          el.style.setProperty('--marquee-dist', `${dist}px`);
          const velocidad = 50;
          const distancia = textoW - contenedorW;
          const duracion = Math.max(6, (4 * distancia) / velocidad);
          el.style.setProperty('--marquee-dur', `${duracion}s`);
        } else {
          el.style.setProperty('--marquee-dist', '0px');
          el.style.setProperty('--marquee-dur', '0s');
        }
      });
    } catch (e) {
      console.warn('marquee:', e);
    }
  }

  function songRow(s, context, disabledIds) {
    const isNoCoincide = disabledIds && disabledIds.has(s.id);
    const isCurrent = currentTrack && currentTrack.id === s.id;
    const fav = favoritosIds.has(s.id);
    const estaSeleccionado = seleccionados.has(s.id);
    const menuSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>`;
    const heartSvg = `<svg viewBox="0 0 24 24" aria-hidden="true" style="${fav ? 'fill:var(--accent);stroke:none' : 'fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round'}"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`;
    const seleccionHtml = modoSeleccion
      ? `<button class="song-select ${estaSeleccionado ? 'activa' : ''}" data-song-select="${s.id}" aria-label="${estaSeleccionado ? i18n.t('quitarSeleccion') : i18n.t('seleccionar')}">${estaSeleccionado ? '✓' : '○'}</button>`
      : '';
    const nombreLargo = s.nombre && s.nombre.length > 25;
    const nombreHtml = nombreMarqueeHTML(s.nombre, isCurrent);
    const songInfoCls = nombreLargo ? 'song-info title-marquee-container' : 'song-info';
    const tags = tagsHTML(s.tags);
    const notaHtml = s.nota ? `<span class="song-nota"><span class="nota-track"><span>${esc(s.nota)}</span><span>${esc(s.nota)}</span></span></span>` : '';
    const generos = generosHTML(s.generos);
    const badges = generosYTagsHTML(s.generos, s.tags);
    return `<div class="song-row ${isNoCoincide ? 'no-coincide' : ''} ${isCurrent ? 'current' : ''} ${estaSeleccionado ? 'seleccionada' : ''}" data-song-row="${s.id}">
      ${seleccionHtml}
      <button class="song-main" data-play="${s.id}" aria-label="${i18n.t('reproducirCancion', {nombre: s.nombre})}">
        ${coverHTML(s)}
        <span class="${songInfoCls}">
          ${nombreHtml}
          ${notaHtml}
          <span class="meta">${esc(s.artista)}${s.album ? i18n.t('separador') + esc(s.album) : ''}</span>
          ${badges}
        </span>
      </button>
      <button class="song-fav ${fav ? 'activa' : ''}" data-song-fav="${s.id}" aria-label="${fav ? i18n.t('quitarDeFavoritos') : i18n.t('agregadoAFavoritos')}">${heartSvg}</button>
      <button class="song-menu" data-more="${s.id}" data-fav="${fav ? 1 : 0}" aria-label="${i18n.t('opcionesCancion', {nombre: s.nombre})}">${menuSvg}</button>
    </div>`;
  }

  function playlistTile(p, cls = "tile") {
    try {
      const n = p.canciones ? p.canciones.length : 0;
      const tags = tagsHTML(p.tags);
      const notaHtml = p.nota ? `<div class="playlist-nota">${esc(p.nota)}</div>` : '';
      const estaFijada = favoritosPlaylistUsuario.some(f => f.usuarioId === currentUser?.id && f.playlistId === p.id);
      const estaSeleccionado = seleccionados.has(p.id);
      const seleccionHtml = modoSeleccion
        ? `<span role="button" class="song-select ${estaSeleccionado ? 'activa' : ''}" data-playlist-select="${p.id}" aria-label="${estaSeleccionado ? i18n.t('quitarSeleccion') : i18n.t('seleccionar')}" aria-pressed="${estaSeleccionado}" style="position:absolute;top:8px;left:8px;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;font-size:14px;z-index:3;">${estaSeleccionado ? '✓' : '○'}</span>`
        : '';
      return `<button class="${cls} ${estaSeleccionado ? 'seleccionada' : ''}" data-playlist="${p.id}" aria-label="${i18n.t('abrirPlaylist', {nombre: p.nombre, cantidad: n, cancion: n === 1 ? i18n.t('cancion') : i18n.t('canciones')})}">
        ${seleccionHtml}
        ${coverHTML(p, "tile", true)}
        <span class="name">${esc(p.nombre)}</span>
        <span class="meta">${count(n)}</span>
        ${tags}
        ${notaHtml}
        <svg class="playlist-pin ${estaFijada ? 'activa' : ''}" data-playlist-pin="${p.id}" aria-label="${estaFijada ? i18n.t('quitarDeFijadas') : i18n.t('fijarPlaylist')}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" style="${estaFijada ? '' : 'opacity:0;'}"><path fill="${estaFijada ? '#1ED760' : 'none'}" stroke="none" transform="rotate(45 12 12)" d="M8 3H16Q17.5 3 17.5 4.5Q17.5 5.5 16 6L15.5 10Q19 11.5 19 14Q19 15 17.5 15H13.2L12.7 20.5Q12 22 11.3 20.5L10.8 15H6.5Q5 15 5 14Q5 11.5 8.5 10L8 6Q6.5 5.5 6.5 4.5Q6.5 3 8 3Z"/></svg>
  <span class="playlist-more-btn" role="button" data-playlist-more="${p.id}" aria-label="${i18n.t('opcionesCancion', {nombre: p.nombre})}">···</span>
      </button>`;
    } catch (e) {
      return `<button class="${cls} error-tile" data-playlist="${p.id}" style="border:4px solid #ff0000;background:#8b0000;color:#fff;">${i18n.t('errorPlaylistTile', {error: String(e).slice(0,60)})}</button>`;
    }
  }

  function sectionHead(title, action, label = i18n.t('verTodo')) {
    return `<div class="section-head"><h2>${esc(title)}</h2>${action ? `<button class="text-action" data-go="${action}">${esc(label)}</button>` : ''}</div>`;
  }

  // ---------- Profile Drawer utilities ----------
  function abrirEnlaceExterno(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function actualizarDrawerPerfil() {
    if (!currentUser) return;
    const color = colorParaNombre(currentUser.nombre);
    if (currentUser.avatar) {
      el.drawerAvatar.style.background = "transparent";
      el.drawerAvatar.innerHTML = `<img src="${esc(currentUser.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;">`;
    } else {
      el.drawerAvatar.style.background = color;
      el.drawerAvatar.textContent = (currentUser.nombre || "?").charAt(0).toUpperCase();
    }
    el.drawerName.textContent = currentUser.nombre;

    // Actualizar sección de carpeta configurada en el drawer
    const folderSection = $("folderConfigSection");
    const folderNameEl = $("drawerFolderName");
    const folderStatusEl = $("drawerFolderStatus");
    const rescanBtn = $("drawerRescanBtn");

    if (folderSection && folderNameEl && folderStatusEl && rescanBtn) {
      if (directorioConfigurado) {
        folderSection.style.display = "block";
        folderNameEl.textContent = directorioConfigurado.name;
        // Verificar realmente si el permiso sigue válido
        if (directorioConfigurado._safUri) {
          folderStatusEl.textContent = i18n.t('carpetaConfigurada');
        } else {
          folderStatusEl.textContent = i18n.t('permisoPendiente');
        }
        rescanBtn.disabled = false;
      } else if (currentUser.nombreCarpetaConfigurada) {
        // Hay nombre guardado pero no handle: permitir reconectar pulsando Reescanear
        folderSection.style.display = "block";
        folderNameEl.textContent = currentUser.nombreCarpetaConfigurada;
        folderStatusEl.textContent = i18n.t('permisoPendiente');
        rescanBtn.disabled = false;
      } else {
        folderSection.style.display = "none";
      }
    }

    // Actualizar información de build en el drawer
    actualizarBuildInfo();
  }

  function actualizarBuildInfo() {
    const buildInfoEl = $("buildInfo");
    if (!buildInfoEl) return;

    // Mostrar solo en Android (Capacitor)
    const isCapacitor = window.Capacitor && window.Capacitor.isNativePlatform();
    if (!isCapacitor) {
      buildInfoEl.style.display = "none";
      return;
    }

    buildInfoEl.style.display = "block";

    const versionNameEl = $("buildVersionName");
    const versionCodeEl = $("buildVersionCode");
    const bundleIdEl = $("buildBundleId");

    // Leer versión dinámicamente desde MainActivity (Android) o fallback a APP_VERSION
    if (versionNameEl) versionNameEl.textContent = window.AuralisVersionName || APP_VERSION;
    if (versionCodeEl) versionCodeEl.textContent = window.AuralisVersionCode || "44";
    if (bundleIdEl) bundleIdEl.textContent = window.AuralisBundleId || "com.sparky.auralis";
  }

  function abrirDrawer() {
    drawerOpen = true;
    actualizarDrawerPerfil();
    el.drawerScrim.classList.add("open");
    el.profileDrawer.classList.add("open");
    el.profileDrawer.setAttribute("aria-hidden", "false");
    el.drawerScrim.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    el.drawerScroll.scrollTop = 0;
    // Focus first focusable element for accessibility
    setTimeout(() => {
      const firstFocusable = el.profileDrawer.querySelector('button[class="menu-item"]');
      if (firstFocusable) firstFocusable.focus();
    }, 150);
  }

  function cerrarDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    el.drawerScrim.classList.remove("open");
    el.profileDrawer.classList.remove("open");
    el.profileDrawer.setAttribute("aria-hidden", "true");
    el.drawerScrim.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    // Return focus to profile button
    el.profile.focus();
  }

  function handleDrawerAction(action) {
    cerrarDrawer();
    switch (action) {
      case "carpeta":
        configurarCarpeta();
        break;
      case "escanearTelefono":
        if (escaneoEnProgreso) {
          toast(i18n.t('escaneoEnCurso'));
          break;
        }
        escanearAudiosTelefono();
        break;
      case "eliminarAutomatico":
        if (escaneoEnProgreso) {
          toast(i18n.t('escaneoEnCurso'));
          break;
        }
        eliminarEscaneoAutomatico();
        break;
      case "y2mate":
        window.open('https://y2mate.center/', '_blank');
        break;
      case "reescanear":
        if (directorioConfigurado) {
          // Guardia anti-concurrencia: escanearDirectorioSaf ya tiene su propia guardia
          // pero también verificamos aquí para el caso File System Access API
          if (escaneoEnProgreso) {
            toast(i18n.t('escaneoEnCurso'));
            break;
          }

          // Usar función unificada que devuelve stats detallados
          escanearDirectorioConfigurado().then(async resultado => {
            await render();

            // resultado puede ser number (legacy) u object (SAF)
            if (typeof resultado === 'object' && resultado !== null) {
              const stats = resultado;
              if (stats.yaEnProgreso) {
                toast(i18n.t('escaneoEnCurso'));
                return;
              }
              if (stats.error === "plugin_no_disponible") {
                toast(i18n.t('pluginNoDisponible'));
                return;
              }
              if (stats.error === "permiso_expirado") {
                // toast ya se mostró dentro de la función
                return;
              }

              const partes = [];
              if (stats.nuevos > 0) partes.push(i18n.t('cancionNueva', {n: stats.nuevos}));
              if (stats.duplicados > 0) partes.push(`${stats.duplicados} ${i18n.t('yaExistia')}`);
              if (stats.incompatibles > 0) partes.push(`${stats.incompatibles} ${i18n.t('incompatible')}`);
              if (stats.errores > 0) partes.push(`${stats.errores} ${i18n.t('conError')}`);

              const mensaje = partes.length > 0
                ? `${partes.join(", ")}.`
                : i18n.t('sinCambios');
              toast(mensaje);

              if (stats.nuevos > 0) {
                view = "library";
                await render();
              }
            } else {
              // Formato legacy (number)
              const count = resultado;
              toast(count > 0 ? i18n.t('cancionNueva', {n: count}) : i18n.t('sinCambios'));
              if (count > 0) {
                view = "library";
                await render();
              }
            }
          });
        } else if (currentUser?.nombreCarpetaConfigurada) {
          // Hay nombre guardado pero no handle: abrir selector (navegador recordará la elección)
          configurarCarpeta();
        } else {
          toast(i18n.t('noHayCarpetaConfigurada'));
        }
        break;
      case "refrescar":
        caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => {
          toast(i18n.t('cacheLimpiada'));
          location.reload();
        });
        break;
      case "paypal":
        abrirEnlaceExterno(EXTERNAL_LINKS.paypal);
        break;
      case "stats":
        mostrarEstadisticas();
        break;
      case "all":
        pushNav();
        view = "home";
        tab = "all";
        render();
        break;
      case "recent":
        pushNav();
        returnView = view === "library" ? "library" : "home";
        lastCollection = "recent";
        view = "collection";
        render();
        break;
      case "fiverr":
        abrirEnlaceExterno(EXTERNAL_LINKS.fiverr);
        break;
      case "github":
        abrirEnlaceExterno(EXTERNAL_LINKS.github);
        break;
      case "linkedin":
        abrirEnlaceExterno(EXTERNAL_LINKS.linkedin);
        break;
      case "updates":
        checkForUpdates();
        break;
      case "blacklist":
        closeSheet();
        pushNav();
        limpiarSeleccion();
        view = "blacklist";
        playlistAbierta = null;
        albumAbierta = null;
        render();
        break;
      case "generos":
        closeSheet();
        pushNav();
        limpiarSeleccion();
        view = "generos";
        render();
        break;
    }
  }

  // ---------- Funciones de temas ----------

  function aplicarTema(claveTema) {
    const tema = TEMAS[claveTema] || TEMAS.oscuro;
    const root = document.documentElement;
    root.style.setProperty("--color-bg", tema.bg);
    root.style.setProperty("--color-surface", tema.surface);
    root.style.setProperty("--color-surface-lift", tema.surfaceLift);
    root.style.setProperty("--color-accent", tema.accent);
    root.style.setProperty("--color-accent-secundario", tema.accentSecundario);
    root.style.setProperty("--color-fg-secundario", tema.fgSecundario);
    root.style.setProperty("--color-fg", tema.fg);
    actualizarIndicadorTema(claveTema);
  }

  function actualizarIndicadorTema(claveTemaActiva) {
    Object.keys(TEMAS).forEach((clave) => {
      const check = $(`checkTema${clave.charAt(0).toUpperCase() + clave.slice(1)}`);
      if (check) {
        check.hidden = clave !== claveTemaActiva;
      }
    });
  }

  async function cargarTemaUsuario(userId) {
    if (!dbLista) return null;
    return new Promise((resolve) => {
      const tx = db.transaction("usuarios", "readonly");
      const store = tx.objectStore("usuarios");
      const req = store.get(userId);
      req.onsuccess = () => {
        const user = req.result;
        resolve(user && user.tema ? user.tema : null);
      };
      req.onerror = () => resolve(null);
    });
  }

  async function guardarTemaUsuario(userId, tema) {
    if (!dbLista) return;
    const tx = db.transaction("usuarios", "readwrite");
    const store = tx.objectStore("usuarios");
    const req = store.get(userId);
    req.onsuccess = () => {
      const user = req.result;
      if (user) {
        user.tema = tema;
        store.put(user);
      }
    };
  }

  // ---------- Actualizar avatar del usuario ----------
  async function actualizarAvatarUsuario(userId, avatarDataUrl) {
    if (!dbLista) return;
    const tx = db.transaction("usuarios", "readwrite");
    const store = tx.objectStore("usuarios");
    const user = await new Promise((resolve) => {
      const req = store.get(userId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    if (user) {
      user.avatar = avatarDataUrl;
      await new Promise((resolve, reject) => {
        const req = store.put(user);
        req.onsuccess = resolve;
        req.onerror = reject;
      });
    }
  }

  // ---------- IndexedDB ----------
  function openDB() {
    logDebug("INDEXEDDB", "Iniciando apertura de AuralisDB (sin version forzada)");
    return new Promise((resolve, reject) => {
      try {
        // Abrir sin version forzada: usa la version existente de la BD.
        // Esto evita el VersionError cuando la BD almacenada tiene version mayor a la esperada.
        const req = indexedDB.open("AuralisDB");

        const timeout = setTimeout(() => {
          logDebug("INDEXEDDB", "Timeout de 5s alcanzado, rechazando apertura");
          req.onerror = null;
          req.onsuccess = null;
          reject(new Error("IndexedDB timeout"));
        }, 5000);

        req.onupgradeneeded = (e) => {
          logDebug("INDEXEDDB", "Evento onupgradeneeded disparado (creando esquema)");
          const d = e.target.result;
          if (!d.objectStoreNames.contains("usuarios")) {
            const s = d.createObjectStore("usuarios", { keyPath: "id", autoIncrement: true });
            s.createIndex("nombre", "nombre", { unique: false });
          }
          if (!d.objectStoreNames.contains("canciones")) {
            const s = d.createObjectStore("canciones", { keyPath: "id", autoIncrement: true });
            s.createIndex("tipo", "tipo", { unique: false });
          }
          if (!d.objectStoreNames.contains("reproducciones")) {
            const s = d.createObjectStore("reproducciones", { keyPath: "id", autoIncrement: true });
            s.createIndex("usuarioId", "usuarioId", { unique: false });
          } else {
            const tx = e.target.transaction;
            const s = tx.objectStore("reproducciones");
            if (!s.indexNames.contains("usuarioId")) s.createIndex("usuarioId", "usuarioId", { unique: false });
          }
          if (!d.objectStoreNames.contains("favoritos")) {
            const s = d.createObjectStore("favoritos", { keyPath: "id", autoIncrement: true });
            s.createIndex("usuarioId", "usuarioId", { unique: false });
          } else {
            const txUpg = e.target.transaction;
            const s = txUpg.objectStore("favoritos");
            if (!s.indexNames.contains("usuarioId")) s.createIndex("usuarioId", "usuarioId", { unique: false });
          }
          if (!d.objectStoreNames.contains("favoritosPlaylists")) {
            const s = d.createObjectStore("favoritosPlaylists", { keyPath: "id", autoIncrement: true });
            s.createIndex("usuarioId", "usuarioId", { unique: false });
            s.createIndex("playlistId", "playlistId", { unique: false });
          }
          if (!d.objectStoreNames.contains("blacklist")) {
            const s = d.createObjectStore("blacklist", { keyPath: "id", autoIncrement: true });
            s.createIndex("usuarioId", "usuarioId", { unique: false });
            s.createIndex("cancionId", "cancionId", { unique: false });
          }
        };
        req.onsuccess = () => {
          clearTimeout(timeout);
          const d = req.result;
          logDebug("INDEXEDDB", "AuralisDB abierta exitosamente (v" + d.version + ")");
          // Verificar que todos los object stores existen; si faltan, reabrir con version incrementada
          const tiendasEsperadas = ["usuarios", "canciones", "reproducciones", "favoritos", "favoritosPlaylists", "blacklist"];
          const faltan = tiendasEsperadas.filter(t => !d.objectStoreNames.contains(t));
          if (faltan.length > 0) {
            logDebug("INDEXEDDB", "Faltan tiendas: " + faltan.join(", ") + ", reabriendo con version " + (d.version + 1));
            d.close();
            const req2 = indexedDB.open("AuralisDB", d.version + 1);
            const timeout2 = setTimeout(() => {
              req2.onerror = null;
              req2.onsuccess = null;
              reject(new Error("IndexedDB timeout creando tiendas"));
            }, 5000);
            req2.onupgradeneeded = (e2) => {
              const d2 = e2.target.result;
              for (const t of faltan) {
                if (!d2.objectStoreNames.contains(t)) {
                  const s = d2.createObjectStore(t, { keyPath: "id", autoIncrement: true });
                  if (t === "usuarios") s.createIndex("nombre", "nombre", { unique: false });
                  if (t === "canciones") s.createIndex("tipo", "tipo", { unique: false });
                  if (t === "reproducciones") s.createIndex("usuarioId", "usuarioId", { unique: false });
                  if (t === "favoritos") s.createIndex("usuarioId", "usuarioId", { unique: false });
                  if (t === "blacklist") s.createIndex("cancionId", "cancionId", { unique: false });
                  if (t === "favoritosPlaylists") {
                    s.createIndex("usuarioId", "usuarioId", { unique: false });
                    s.createIndex("playlistId", "playlistId", { unique: false });
                  }
                }
              }
            };
            req2.onsuccess = () => {
              clearTimeout(timeout2);
              logDebug("INDEXEDDB", "Tiendas creadas, AuralisDB lista");
              resolve(req2.result);
            };
            req2.onerror = () => {
              clearTimeout(timeout2);
              logDebug("INDEXEDDB", "Error creando tiendas: " + (req2.error ? req2.error.message : "desconocido"));
              reject(req2.error || new Error("desconocido"));
            };
            return;
          }
          resolve(req.result);
        };
        req.onerror = () => {
          clearTimeout(timeout);
          const msg = req.error ? req.error.message || String(req.error) : "desconocido";
          logDebug("INDEXEDDB", "Error al abrir AuralisDB: " + msg);
          reject(req.error || new Error("desconocido"));
        };
      } catch (e) {
        logDebug("INDEXEDDB", "Excepcion sincronica al abrir AuralisDB: " + (e.message || String(e)));
        reject(e);
      }
    });
  }

  function invalidarCacheListarTodo() {
    cacheListarTodo = null;
  }

  async function listarTodo() {
    if (cacheListarTodo) return cacheListarTodo;
    const tx = db.transaction("canciones", "readonly");
    const store = tx.objectStore("canciones");
    cacheListarTodo = await new Promise((resolve) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve([]);
    });
    return cacheListarTodo;
  }

  async function cargarRecientes() {
    if (!currentUser || !dbLista) return [];
    return new Promise((resolve) => {
      const tx = db.transaction("reproducciones", "readonly");
      const store = tx.objectStore("reproducciones");
      const index = store.index("usuarioId");
      const req = index.getAll(currentUser.id);
      req.onsuccess = () => {
        const reps = req.result.sort((a, b) => b.fecha - a.fecha);
        const vistos = new Set();
        const recs = [];
        for (const r of reps) {
          if (!vistos.has(r.cancionId)) { vistos.add(r.cancionId); recs.push(r.cancionId); if (recs.length >= 5) break; }
        }
        // Guardar todas las reproducciones para stats (limitar a últimas 500 para evitar memory leak)
        window.reproduccionesUsuario = reps.slice(0, 500);
        resolve(recs);
      };
      req.onerror = () => { window.reproduccionesUsuario = []; resolve([]); };
    });
  }

  // ---------- Checker de actualizaciones (GitHub) ----------
  async function checkForUpdates() {
    try {
      const resp = await fetch("https://api.github.com/repos/Mauricio5494/Auralis/releases/latest", {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!resp.ok) {
        toast(i18n.t('errorVerificarActualizaciones'));
        return;
      }
      const data = await resp.json();
      const remota = (data.tag_name || data.name || "").replace(/^v/, "");
      const rawActual = window.AuralisVersionName || APP_VERSION;
      const actual = (rawActual === "dev" ? APP_VERSION : rawActual).replace(/^v/, "");
      if (!remota) {
        toast(i18n.t('errorVerificarActualizaciones'));
        return;
      }
      // Solo avisar si la versión remota es mayor que la actual
      if (versionMayorQue(remota, actual)) {
        const url = data.html_url || "https://github.com/Mauricio5494/Auralis/releases/latest";
        toast(
          i18n.t('nuevaVersionDisponible', {remota}),
          "Descargar",
          () => {
            if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser) {
              window.Capacitor.Plugins.Browser.open({ url });
            } else {
              window.open(url, "_blank");
            }
          }
        );
      } else {
        toast(i18n.t('versionActualizada', {actual}));
      }
    } catch (err) {
      toast(i18n.t('errorVerificarActualizaciones'));
    }
  }

  function versionMayorQue(a, b) {
    const partesA = a.match(/\d+/g) || [0];
    const partesB = b.match(/\d+/g) || [0];
    for (let i = 0; i < Math.max(partesA.length, partesB.length); i++) {
      const na = parseInt(partesA[i] || "0", 10);
      const nb = parseInt(partesB[i] || "0", 10);
      if (na > nb) return true;
      if (na < nb) return false;
    }
    return false;
  }

  async function initDB() {
    logDebug("INITDB", "Iniciando initDB");
    try {
      logDebug("INITDB", "Llamando a openDB");
      db = await openDB();
      logDebug("INITDB", "openDB completado, dbLista = true");
      dbLista = true;
      await cargarUsuario();
      logDebug("INITDB", "cargarUsuario completado");
    } catch (err) {
      logDebug("INITDB_ERROR", "IndexedDB no disponible: " + (err.message || String(err)));
      db = null;
      dbLista = false;
      toast(i18n.t('dbNoDisponible'));
    }
    appIniciada = true;
    logDebug("INITDB", "appIniciada = true");
    logDebug("INIT", "Build ID: " + BUILD_ID);
    logDebug("INIT", "App iniciada correctamente");
    logDebug("INIT", "Llamando a aplicarSafeTopDesdeAndroid");
    aplicarSafeTopDesdeAndroid();
    reintentarSafeTop(0);
    logDebug("INIT", "Llamando a asignarIconosNav");
    asignarIconosNav();
    logDebug("INIT", "asignarIconosNav completado");
    // Verificar configuración de batería en Android 9+ en cada inicio
    let mostrarModalBateria = false;
    if (esAndroid9Plus()) {
      try {
        logDebug("BATERIA", "Es Android 9+, verificando restricciones");
        if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SafFs) {
          logDebug("BATERIA", "Llamando a SafFs.verificarBateriaSinRestricciones");
          const resultado = await window.Capacitor.Plugins.SafFs.verificarBateriaSinRestricciones();
          logDebug("BATERIA", "Resultado: " + JSON.stringify(resultado || {}));
          if (resultado && resultado.sinRestricciones === false) {
            mostrarModalBateria = true;
          }
        } else {
          logDebug("BATERIA", "SafFs no disponible");
        }
      } catch (err) {
        logDebug("BATERIA_ERROR", "Error verificando batería: " + (err.message || String(err)));
      }
    }

    if (mostrarModalBateria) {
      logDebug("MODAL", "Mostrando modal de batería");
      el.modalTutorialBateria.classList.add("open");
      function abrirConfiguracionYCerrarTutorial() {
        try {
          if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SafFs) {
            window.Capacitor.Plugins.SafFs.abrirConfiguracionBateria();
          }
        } catch (err) {
          logDebug("BATERIA_ERROR", "Error llamando abrirConfiguracionBateria: " + (err.message || String(err)));
        }
        el.modalTutorialBateria.classList.remove("open");
        localStorage.setItem("auralis_bateria_tutorial_visto", "1");
        if (!currentUser) {
          el.modalUsers.classList.add("open");
        }
      }
      on(el.btnTutorialBateriaCerrar, "click", abrirConfiguracionYCerrarTutorial);
      on(el.modalTutorialBateria, "click", (e) => {
        if (e.target === el.modalTutorialBateria) abrirConfiguracionYCerrarTutorial();
      });
    } else if (!currentUser) {
      logDebug("MODAL", "Mostrando modal de usuarios");
      el.modalUsers.classList.add("open");
    }
    logDebug("INIT", "initDB finalizado");
  }

  async function cargarUsuario() {
    const tx = db.transaction("usuarios", "readonly");
    const store = tx.objectStore("usuarios");
    const users = await new Promise((resolve) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
    });
    if (users.length > 0) await setCurrentUser(users[0]);
  }

  function colorParaUsuario(id) {
    const colores = ["#7c3aed", "#0ea5e9", "#ef4444", "#10b981", "#eab308", "#a855f7", "#14b8a6"];
    return colores[(id || 1) % colores.length];
  }

  function actualizarFavoritosIds() {
    favoritosIds = new Set();
    if (!currentUser) return;
    for (const f of favoritosUsuario) {
      if (f.usuarioId === currentUser.id) favoritosIds.add(resolveTrackId(f.cancionId));
    }
  }

  function actualizarBlacklistIds() {
    blacklistIds = new Set();
    if (!currentUser) return;
    for (const b of blacklistUsuario) {
      if (b.usuarioId === currentUser.id) blacklistIds.add(resolveTrackId(b.cancionId));
    }
  }

  async function setCurrentUser(user) {
    currentUser = user;
    actualizarFavoritosIds();
    if (user.avatar) {
      el.profile.innerHTML = `<img src="${esc(user.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;">`;
      el.profile.style.background = "transparent";
    } else {
      el.profile.textContent = user.nombre.charAt(0).toUpperCase();
      el.profile.style.background = colorParaUsuario(user.id);
    }
    await ensureFavoritosPlaylist();
    recientesIds = await cargarRecientes();

    // Cargar datos de carpeta configurada (solo nombre para UI, el handle se pide al interactuar)
    await cargarDirectorioConfigurado();

    // Cargar y aplicar tema del usuario
    const temaGuardado = await cargarTemaUsuario(user.id);
    temaUsuario = temaGuardado || "oscuro";
    // Normalizar claves antiguas con acento (p. ej. "zulú" -> "zulu") para que coincidan con TEMAS
    if (!TEMAS[temaUsuario]) {
      const sinAcento = temaUsuario.normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (TEMAS[sinAcento]) temaUsuario = sinAcento;
      else temaUsuario = "oscuro";
    }
    aplicarTema(temaUsuario);

    // Limpiar duplicados automáticamente al iniciar la app
    // (evita que el usuario tenga que presionar "Escanear en teléfono" cada vez)
    try {
      const res = await eliminarDuplicadosDeBiblioteca();
      if (res.eliminadas > 0) {
        console.log(`[Auralis][Init] ${res.eliminadas} canción(es) duplicada(s) eliminada(s) al iniciar`);
      }
    } catch (e) {
      console.error("[Auralis][Init] Error eliminando duplicados al iniciar:", e);
    }

    render();
    renderUsuarios();
    actualizarDrawerPerfil();
  }

  async function crearUsuario(nombre) {
    if (!dbLista) return;
    if (!nombre.trim()) { toast(i18n.t('escribeNombre')); return; }
    // Verificar si ya existe un usuario con ese nombre
    const existing = await new Promise((resolve) => {
      const tx = db.transaction("usuarios", "readonly");
      const store = tx.objectStore("usuarios");
      const index = store.index("nombre");
      const req = index.getAll(nombre.trim());
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve([]);
    });
    if (existing.length > 0) {
      toast(i18n.t('nombreYaExiste'));
      return;
    }
    const tx = db.transaction("usuarios", "readwrite");
    const store = tx.objectStore("usuarios");
    await new Promise((resolve) => {
      const req = store.add({ nombre: nombre.trim(), avatar: "default-avatar.png", fechaCreacion: Date.now() });
      req.onsuccess = resolve;
    });
    el.newUserName.value = "";
    const users = await new Promise((resolve) => {
      const req = db.transaction("usuarios", "readonly").objectStore("usuarios").getAll();
      req.onsuccess = () => resolve(req.result);
    });
    await setCurrentUser(users[users.length - 1]);
    toast(i18n.t('sesionNombre', {nombre: users[users.length - 1].nombre}));
    if (!users[users.length - 1].carpetaConfigurada) el.modalCarpeta.classList.add("open");
  }

  async function renderUsuarios() {
    el.userList.innerHTML = "";
    const users = await new Promise((resolve) => {
      const req = db.transaction("usuarios", "readonly").objectStore("usuarios").getAll();
      req.onsuccess = () => resolve(req.result);
    });
    // Deduplicar por nombre (mantener el primero)
    const vistos = new Set();
    for (const user of users) {
      if (vistos.has(user.nombre)) continue;
      vistos.add(user.nombre);
      const isActive = currentUser && user.id === currentUser.id;
      const node = document.createElement("div");
      node.className = "user-item";
      node.style.cursor = isActive ? "default" : "pointer";
      const avatarHTML = user.avatar
        ? `<img src="${esc(user.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;">`
        : `<div class="avatar" style="width:100%;height:100%;display:grid;place-items:center;">${esc((user.nombre || "").charAt(0).toUpperCase())}</div>`;
      node.innerHTML = `
        <div class="avatar" style="width:36px;height:36px;border-radius:50%;overflow:hidden;background:${colorParaUsuario(user.id)};color:#120b09;font-weight:900;font-size:1rem;flex:none;">${avatarHTML}</div>
        <div class="name" style="${isActive ? 'font-weight:700;color:var(--accent);' : ''}">${esc(user.nombre)}${isActive ? ' <span style="font-size:11px;opacity:.6;">${i18n.t("actual")}</span>' : ''}</div>
        <span class="check-indicator" style="${isActive ? 'width:24px;height:24px;border-radius:50%;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:bold;' : 'width:24px;height:24px;border-radius:50%;border:2px solid var(--border);display:flex;align-items:center;justify-content:center;opacity:.5;'}">${isActive ? '✓' : ''}</span>
      `;
      if (!isActive) {
        node.addEventListener("click", async () => {
          const checkEl = node.querySelector(".check-indicator");
          // Feedback visual inmediato
          checkEl.style.background = "var(--accent)";
          checkEl.style.borderColor = "var(--accent)";
          checkEl.style.color = "#fff";
          checkEl.textContent = "✓";
          checkEl.style.opacity = "1";
          node.style.transform = "scale(1.02)";
          node.style.transition = "transform .1s";

          // Actualizar avatar en header inmediatamente
          if (user.avatar) {
            el.profile.innerHTML = `<img src="${esc(user.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;">`;
            el.profile.style.background = "transparent";
          } else {
            el.profile.textContent = user.nombre.charAt(0).toUpperCase();
            el.profile.style.background = colorParaUsuario(user.id);
          }

          await setCurrentUser(user);
          toast(i18n.t('sesionNombre', {nombre: user.nombre}));

          // Pequeña pausa para que se vea el feedback, luego cerrar modal
          setTimeout(() => {
            el.modalUsers.classList.remove("open");
          }, 150);
        });
      }
      el.userList.appendChild(node);
    }
  }

  async function asignarIconosNav() {
    if (window.ICONS) {
      el.iconInicio.src = window.ICONS.auralisLogo || "icono-home.png";
      el.iconOperaciones.src = window.ICONS.carpetaMusica || "carpeta-musica.png";
      el.iconBiblioteca.src = window.ICONS.musicLibrary || "carpeta-musica.png";
      el.iconCrear.src = window.ICONS.playlists || "carpeta-musica.png";
    }
  }

  // ---------- Colecciones ----------
  // Resuelve el identificador recibido (puede ser String o Number) al ID canónico
  // de la canción almacenada en IndexedDB. Evita que getSong("42") falle frente a
  // una canción con ID numérico 42.
  function resolveTrackId(id) {
    if (id == null) return null;
    if (typeof id === "number") return id;
    const num = Number(id);
    if (!Number.isNaN(num) && cancionesPorId.has(num)) return num;
    return id;
  }

  function getSong(id) {
    const resolved = resolveTrackId(id);
    return cancionesPorId.get(resolved);
  }

  /** Indica si una canción está en favoritos del usuario actual, resolviendo tipos String/Number. */
  function esCancionFavorita(cancion) {
    if (!currentUser) return false;
    const id = resolveTrackId(cancion?.id);
    return favoritosIds.has(id);
  }

  // Guarda cambios en una canción preservando el campo archivo (audio) del registro
  // existente en IndexedDB. Así no se borra el audio al editar metadatos o portada.
  async function guardarCancion(id, cambios) {
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const existente = await new Promise((resolve, reject) => {
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = reject;
    });
    const completo = { ...existente, ...cambios, id };

    // Si se cambia el álbum o la portada, la canción hereda o propaga las portadas del álbum destino
    // (solo aplica a canciones, no a playlists; un álbum null no tiene destino de propagación)
    if (existente.tipo !== "playlist") {
      const albumDestino = cambios.album !== undefined ? cambios.album : existente.album;
      const albumCambia = cambios.album !== undefined && cambios.album !== existente.album;

      // Portadas del registro tipo "album" destino (si existe)
      const albumReg = albumes.find(a => a.nombre === albumDestino);
      const portadaAlbum = albumReg ? albumReg.portadaUrl : null;
      const portadaArtistaAlbum = albumReg ? albumReg.portadaUrl2 : null;
      const tienePortadaPropia = cambios.portadaUrl !== undefined && cambios.portadaUrl !== null;
      const tienePortadaArtistaPropia = cambios.portadaUrl2 !== undefined && cambios.portadaUrl2 !== null;

      if (albumCambia && cambios.album) {
        // La canción se mueve a un álbum con nombre
        if (tienePortadaPropia) {
          // La canción trae portada propia: propagarla a todo el álbum destino
          await propagarPortadaAlbum(cambios.album, cambios.portadaUrl, cambios.portadaUrl2);
        } else if (portadaAlbum) {
          // La canción no trae portada: heredar las portadas del álbum destino
          completo.portadaUrl = portadaAlbum;
          completo.portadaUrl2 = portadaArtistaAlbum;
        } else {
          // La canción no trae portada y el álbum no tiene: buscar si alguna canción del álbum la tiene
          const todas = await new Promise((resolve, reject) => {
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = reject;
          });
          const destinoConPortada = todas.find(c => c.tipo !== "album" && c.album === cambios.album && c.portadaUrl);
          if (destinoConPortada) {
            completo.portadaUrl = destinoConPortada.portadaUrl;
            completo.portadaUrl2 = destinoConPortada.portadaUrl2;
          }
        }
      } else if (!albumCambia && ((cambios.portadaUrl !== undefined && cambios.portadaUrl !== existente.portadaUrl) || (cambios.portadaUrl2 !== undefined && cambios.portadaUrl2 !== existente.portadaUrl2)) && albumDestino) {
        // Si se cambia cualquiera de las portadas de una canción, propagar a todo su álbum
        await propagarPortadaAlbum(albumDestino, cambios.portadaUrl !== undefined ? cambios.portadaUrl : existente.portadaUrl, cambios.portadaUrl2 !== undefined ? cambios.portadaUrl2 : existente.portadaUrl2);
      } else if (!existente.id && albumDestino && portadaAlbum && !completo.portadaUrl) {
        // Canción nueva asignada a un álbum que ya tiene portada: heredarla
        completo.portadaUrl = portadaAlbum;
        completo.portadaUrl2 = portadaArtistaAlbum;
      }
    }

    await new Promise((resolve, reject) => {
      const req = store.put(completo);
      req.onsuccess = resolve;
      req.onerror = reject;
    });
    invalidarCacheListarTodo();
    datosVersion++;
  }

  function collection(key) {
    if (key === "favorites") return canciones.filter(s => favoritosIds.has(s.id));
    if (key === "popular") return [...canciones].sort((a, b) => (b.reproducciones || 0) - (a.reproducciones || 0));
    if (key === "recent") return recientesIds.map(getSong).filter(Boolean).filter(s => !blacklistIds.has(s.id));
    if (key === "added") return [...canciones].sort((a, b) => (b.fechaAgregado || 0) - (a.fechaAgregado || 0));
    return canciones;
  }

  function albumesExistentes() {
    return albumes.map(a => a.nombre).sort();
  }

  async function propagarPortadaAlbum(nombreAlbum, portadaUrl, portadaUrl2) {
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const todas = await new Promise((resolve, reject) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = reject;
    });
    for (const c of todas) {
      if (c.tipo === "album" && c.nombre === nombreAlbum) {
        // Actualizar las portadas del registro del álbum
        const cambiosAlbum = {};
        if (c.portadaUrl !== portadaUrl) cambiosAlbum.portadaUrl = portadaUrl;
        if (c.portadaUrl2 !== portadaUrl2) cambiosAlbum.portadaUrl2 = portadaUrl2;
        if (Object.keys(cambiosAlbum).length) store.put({ ...c, ...cambiosAlbum });
      } else if (c.tipo !== "album" && c.album === nombreAlbum && (c.portadaUrl !== portadaUrl || c.portadaUrl2 !== portadaUrl2)) {
        const cambiosCancion = {};
        if (c.portadaUrl !== portadaUrl) cambiosCancion.portadaUrl = portadaUrl;
        if (c.portadaUrl2 !== portadaUrl2) cambiosCancion.portadaUrl2 = portadaUrl2;
        store.put({ ...c, ...cambiosCancion });
        // Actualizar en memoria para que el render refleje las portadas inmediatamente
        const idx = canciones.findIndex(s => s.id === c.id);
        if (idx >= 0) {
          if (c.portadaUrl !== portadaUrl) canciones[idx].portadaUrl = portadaUrl;
          if (c.portadaUrl2 !== portadaUrl2) canciones[idx].portadaUrl2 = portadaUrl2;
        }
      }
    }
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = reject;
      tx.onabort = reject;
    });
    invalidarCacheListarTodo();
  }

  const collectionNames = {
    all: i18n.t('todasCanciones'),
    favorites: i18n.t('tusFavoritos'),
    popular: i18n.t('masEscuchadas'),
    recent: i18n.t('reproducidasRecientemente'),
    added: i18n.t('anadidasRecientemente'),
  };

  // Obtener lista de géneros únicos de todas las canciones (ordenada alfabéticamente)
  function obtenerGenerosDisponibles() {
    const generos = new Set();
    for (const c of canciones) {
      if (c.genero && c.genero.trim()) {
        generos.add(c.genero.trim());
      }
    }
    return [...generos].sort();
  }

  // Obtener canciones filtradas por género (soporta array o string legacy)
  function obtenerCancionesPorGenero(genero) {
    return canciones.filter(c => {
      const gs = Array.isArray(c.generos) ? c.generos : (c.genero ? [c.genero] : []);
      return gs.some(g => g && g.trim() === genero.trim());
    });
  }

  // Renderizar vista de géneros disponibles
  function renderGeneros() {
    const generos = obtenerGenerosDisponibles();
    const items = generos.map(g => `
      <button class="menu-item" style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:var(--surface-lift);border-radius:8px;margin:8px 0;cursor:pointer;" onclick="seleccionarGenero('${esc(g)}')">
        <span>${esc(g)}</span>
        <span class="menu-icon">${playerIcon('queue')}</span>
      </button>
    `).join("");

    el.screen.innerHTML = backHead(i18n.t('generos'), true, true) +
      `<div class="song-list" style="padding:0 var(--edge)">
        ${items.length ? items.join("") : '<p class="empty">' + i18n.t('noHayCanciones') + '</p>'}
      </div>`;

    const si = $("searchInput");
    if (si) {
      si.value = "";
      si.addEventListener("input", (e) => {
        const termino = e.target.value.toLowerCase();
        const filtrados = generos.filter(g => g.toLowerCase().includes(termino));
        const htmlItems = filtrados.map(g => `
          <button class="menu-item" style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;background:var(--surface-lift);border-radius:8px;margin:8px 0;cursor:pointer;" onclick="seleccionarGenero('${esc(g)}')">
            <span>${esc(g)}</span>
            <span class="menu-icon">${playerIcon('queue')}</span>
          </button>
        `).join("");
        $("results").innerHTML = htmlItems || '<p class="empty">' + i18n.t('noHayCanciones') + '</p>';
      });
    }
  }

  function seleccionarGenero(genero) {
    pushNav();
    lastCollection = "genero:" + genero;
    view = "collection";
    render();
  }

  function playlistSongs() {
    const p = playlists.find(x => x.id === playlistAbierta);
    if (!p) return [];
    let arr = (p.canciones || []).map(getSong).filter(Boolean).filter(s => !blacklistIds.has(s.id));

    // Orden persistente por playlist: usa ordenConfig de la playlist específica,
    // con fallback a variables globales para playlists creadas antes de esta feature.
    const cfg = p.ordenConfig || { sortKey: null, sortInverted: false, shuffle: false };
    const effectiveSort = cfg.sortKey !== null || cfg.shuffle;
    const effectiveSortKey = cfg.sortKey ?? sortKey;
    const effectiveSortInverted = cfg.sortInverted ?? sortInverted;
    const effectiveShuffle = cfg.shuffle ?? shuffle;

    if (effectiveSort) {
      arr = [...arr].sort((a, b) => {
        let cmp = 0;
        if (effectiveSortKey === "nombre") cmp = (a.nombre || "").localeCompare(b.nombre || "", "es");
        else if (effectiveSortKey === "added") cmp = (a.fechaAgregado || 0) - (b.fechaAgregado || 0);
        else if (effectiveSortKey === "popular") cmp = (b.reproducciones || 0) - (a.reproducciones || 0);
        else if (effectiveSortKey === "favoritos") {
          const fa = favoritosIds.has(a.id) ? 1 : 0;
          const fb = favoritosIds.has(b.id) ? 1 : 0;
          cmp = fb - fa;
        }
        return effectiveSortInverted ? -cmp : cmp;
      });
    } else if (effectiveShuffle) {
      arr = shuffledIds(arr);
    }
    return arr;
  }

  function abrirMenuAlbum(nombreAlbum) {
    const album = nombreAlbum || albumAbierta;
    const html = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <button class="sheet-item" data-menu-album-cambiar aria-label="Cambiar imagen del álbum">
          ${playerIcon('cover')} ${i18n.t('cambiarImagenAlbum')}
        </button>
        <button class="sheet-item" data-album-edit aria-label="Editar detalles del álbum">
          ${playerIcon('edit')} ${i18n.t('editarDetalles')}
        </button>
        <button class="sheet-item" data-album-delete aria-label="Eliminar álbum">
          ${playerIcon('trash')} ${i18n.t('eliminarAlbumBtn')}
        </button>
      </div>
    `;
    openSheet(i18n.t('albumSheet', {nombre: esc(album)}), html);
    el.sheetContent.querySelector('[data-menu-album-cambiar]').addEventListener("click", () => {
      closeSheet();
      abrirMenuTipoPortadaAlbum(album);
    }, { once: true });
    el.sheetContent.querySelector('[data-album-edit]').addEventListener("click", () => {
      closeSheet();
      abrirModalEditarAlbum(album);
    }, { once: true });
    el.sheetContent.querySelector('[data-album-delete]').addEventListener("click", () => {
      closeSheet();
      eliminarAlbum(album);
    }, { once: true });
  }

  function abrirMenuTipoPortadaAlbum(album) {
    const reg = albumes.find(a => a.nombre === album);
    const portada1 = reg?.portadaUrl || null;
    const portada2 = reg?.portadaUrl2 || null;
    const src1 = obtenerUrlConCache(portada1, album + ":preview:1");
    const src2 = obtenerUrlConCache(portada2, album + ":preview:2");
    const svgSinImagen = `<svg viewBox="0 0 24 24" width="48" height="48" style="color:var(--fg-muted);"><path d="M7.828 5l-1-1H22v15.172l-1-1v-.69l-3.116-3.117-.395.296-.714-.714.854-.64a.503.503 0 0 1 .657.046L21 16.067V5zM3 20v-.519l2.947-2.947a1.506 1.506 0 0 0 .677.163 1.403 1.403 0 0 0 .997-.415l2.916-2.916-.706-.707-2.916 2.916a.474.474 0 0 1-.678-.048.503.503 0 0 0-.704.007L3 18.067V5.828l-1-1V21h16.172l-1-1zM17 8.5A1.5 1.5 0 1 1 15.5 7 1.5 1.5 0 0 1 17 8.5zm-1 0a.5.5 0 1 0-.5.5.5.5 0 0 0 .5-.5zm5.646 13.854l.707-.707-20-20-.707.707z"/></svg>`;
    const html = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="font-size:0.9rem;color:var(--fg);margin-bottom:6px;">${i18n.t('queImagenCambiar')}</div>
        <button class="sheet-item" data-tipo-portada="1" aria-label="Cambiar carátula del álbum">
          ${playerIcon('cover')} ${i18n.t('caratulaAlbum')}
        </button>
        <button class="sheet-item" data-tipo-portada="2" aria-label="Cambiar imagen del artista">
          ${playerIcon('cover')} ${i18n.t('imagenArtista')}
        </button>
        <div style="display:flex;gap:14px;justify-content:center;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
          <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
            <div style="width:150px;height:150px;background:#1a1a1a;border:1px solid var(--border);border-radius:8px;overflow:hidden;">
              ${src1 ? `<img src="${esc(src1)}" style="width:100%;height:100%;object-fit:cover;display:block;">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${svgSinImagen}</div>`}
            </div>
            <span style="font-size:0.75rem;color:var(--fg-muted);">${i18n.t('caratula')}</span>
          </div>
          <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
            <div style="width:150px;height:150px;background:#1a1a1a;border:1px solid var(--border);border-radius:8px;overflow:hidden;">
              ${src2 ? `<img src="${esc(src2)}" style="width:100%;height:100%;object-fit:cover;display:block;">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${svgSinImagen}</div>`}
            </div>
            <span style="font-size:0.75rem;color:var(--fg-muted);">${i18n.t('artista')}</span>
          </div>
        </div>
      </div>
    `;
    openSheet(i18n.t('albumSheet', {nombre: esc(album)}), html);
    el.sheetContent.querySelectorAll('[data-tipo-portada]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const tipo = +btn.dataset.tipoPortada;
        closeSheet();
        cambiarPortadaAlbum(album, tipo);
      }, { once: true });
    });
  }

  async function eliminarAlbum(nombreAlbum) {
    const reg = albumes.find(a => a.nombre === nombreAlbum);
    if (!reg) { toast(i18n.t('albumNoEncontrado')); return; }

    const cancionesDelAlbum = canciones.filter(s => s.tipo !== "album" && s.album === nombreAlbum);
    const tieneCanciones = cancionesDelAlbum.length > 0;

    if (tieneCanciones) {
      if (!confirm(i18n.t('eliminarAlbumConfirmacion', {nombre: esc(nombreAlbum), n: cancionesDelAlbum.length}))) return;
    } else {
      if (!confirm(i18n.t('eliminarAlbumConfirmacionSimple', {nombre: esc(nombreAlbum)}))) return;
    }

    try {
      const tx = db.transaction(["canciones"], "readwrite");
      const store = tx.objectStore("canciones");

      // Quitar el álbum y resetar portadas de las canciones del álbum
      for (const c of cancionesDelAlbum) {
        if (c.portadaUrl || c.album) {
          store.put({ ...c, portadaUrl: null, album: null });
          const idx = canciones.findIndex(s => s.id === c.id);
          if (idx >= 0) { canciones[idx].portadaUrl = null; canciones[idx].album = null; }
        }
      }

      // Eliminar el registro tipo "album"
      await new Promise((resolve, reject) => {
        const req = store.delete(reg.id);
        req.onsuccess = resolve;
        req.onerror = reject;
      });

      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = reject;
        tx.onabort = reject;
      });
      invalidarCacheListarTodo();

      // Si el álbum eliminado estaba abierto, volver a la vista de álbumes
      if (albumAbierta === nombreAlbum) {
        albumAbierta = null;
        view = "home";
        tab = "albums";
      }

      await render();
      toast(i18n.t('albumEliminado', {nombre: esc(nombreAlbum)}));
    } catch (e) { console.error("eliminarAlbum:", e); toast(i18n.t('noSePudoEliminarAlbum')); }
  }

  let editandoAlbumId = null; // id de IndexedDB del álbum en edición (si aplica)

  function abrirModalEditarAlbum(nombreAlbum) {
    const reg = albumes.find(a => a.nombre === nombreAlbum);
    if (!reg) { toast(i18n.t('albumNoEncontrado')); return; }
    editandoAlbumId = reg.id || null;
    const sel = $("crearTipo");
    const nom = $("crearNombre");
    const tags = $("crearTags");
    if (!sel || !nom) return;
    sel.value = "album";
    sel.disabled = true;
    nom.value = reg.nombre || "";
    tags.value = (reg.tags && Array.isArray(reg.tags) ? reg.tags.join(", ") : "");
    $("modalCrearEntidadTitulo").textContent = i18n.t('editarAlbumModal');
    el.modalCrearEntidad.classList.add("open");
    nom.focus();
  }

  const SORT_LABELS = { nombre: i18n.t('ordenPorNombre'), added: i18n.t('ordenPorFecha'), popular: i18n.t('ordenMasEscuchadas'), favoritos: i18n.t('ordenPorFavoritos') };

  function abrirModalOrdenarPlaylist() {
    const p = playlists.find(x => x.id === playlistAbierta);
    const cfg = p?.ordenConfig || { sortKey: null, sortInverted: false, shuffle: false };
    const checked = k => cfg.sortKey === k ? "checked" : "";
    const inv = cfg.sortInverted ? "checked" : "";
    const html = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="font-weight:600;">${i18n.t('ordenarCancionesPor')}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
            <input type="radio" name="sortKey" value="nombre" ${checked("nombre")}> ${i18n.t('ordenPorNombre')}
          </label>
          <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
            <input type="radio" name="sortKey" value="added" ${checked("added")}> ${i18n.t('ordenPorFecha')}
          </label>
          <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
            <input type="radio" name="sortKey" value="popular" ${checked("popular")}> ${i18n.t('ordenMasEscuchadas')}
          </label>
          <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
            <input type="radio" name="sortKey" value="favoritos" ${checked("favoritos")}> ${i18n.t('ordenPorFavoritos')}
          </label>
          <label style="display:flex;align-items:center;gap:10px;cursor:pointer;">
            <input type="radio" name="sortKey" value="secuencial" ${cfg.sortKey === null ? "checked" : ""}> ${i18n.t('ordenSecuencial')}
          </label>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <input type="checkbox" id="sortInverted" ${inv}>
          <label for="sortInverted" style="cursor:pointer;">${i18n.t('ordenInvertido')}</label>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px;">
          <button id="ordCancelar" style="padding:8px 16px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">${i18n.t('cancelar')}</button>
          <button id="ordAplicar" style="padding:8px 16px;border:none;border-radius:6px;background:var(--accent);color:#fff;font-weight:600;">${i18n.t('aplicar')}</button>
        </div>
      </div>
    `;
    openSheet(i18n.t('ordenarCancionesTitulo'), html);
    el.sheetContent.querySelectorAll('input[name="sortKey"]').forEach(r => {
      r.addEventListener("change", () => {
        cfg.sortKey = r.value === "secuencial" ? null : r.value;
      });
    });
    const chk = el.sheetContent.querySelector("#sortInverted");
    chk.addEventListener("change", () => { cfg.sortInverted = chk.checked; });
    el.sheetContent.querySelector("#ordAplicar").addEventListener("click", async () => {
      try {
        // Persistir la configuración de orden para esta playlist específica
        if (p) {
          await guardarOrdenConfig(p.id, { sortKey: cfg.sortKey, sortInverted: cfg.sortInverted, shuffle: cfg.shuffle });
        }
        // También actualizar variables globales para consistencia inmediata del render
        sortKey = cfg.sortKey ?? sortKey;
        sortInverted = cfg.sortInverted ?? sortInverted;
        shuffle = cfg.shuffle ?? shuffle;
        sort = cfg.sortKey !== null || cfg.shuffle;
        const si = $("searchInput");
        reordenarPlaylistBusqueda(si?.value || "");
      } catch (e) {
        console.error("Error guardando orden de playlist:", e);
        toast(i18n.t('errorGuardarOrden'));
      }
      closeSheet();
      if (cfg.sortKey) toast(i18n.t('ordenAplicado', {criterio: SORT_LABELS[cfg.sortKey]}) + (cfg.sortInverted ? " " + i18n.t('ordenInvertido') : ""));
      else toast(i18n.t('ordenAplicadoSecuencial'));
    });
    el.sheetContent.querySelector("#ordCancelar").addEventListener("click", closeSheet);
  }

  // ---------- Quick items ----------
  function quickItems() {
    return [
      { name: i18n.t('tusFavoritos'), icon: window.ICONS?.quickFavorites, color: "#692CA7", key: "favorites" },
      { name: i18n.t('todasCanciones'), icon: window.ICONS?.quickAllSongs, color: "#B02781", key: "all" },
      { name: i18n.t('masEscuchadas'), icon: window.ICONS?.quickMostPlayed, color: "#365B91", key: "popular" },
      { name: i18n.t('reproducidasRecientemente'), icon: window.ICONS?.quickRecentlyPlayed, color: "#337B72", key: "recent" },
      { name: i18n.t('anadidasRecientemente'), icon: window.ICONS?.quickRecentlyAdded, color: "#9E663B", key: "added" },
    ];
  }

  // ---------- Render ----------
  function songListHTML(items, disabledIds) {
    if (!items.length) return `<p class="empty">${i18n.t('noHayCancionesMostrar')}</p>`;
    return `<div class="song-list">${items.map(s => songRow(s, null, disabledIds)).join("")}</div>`;
  }

  async function render() {
    if (!dbLista) return;
    if (renderizando) { renderPendiente = true; return; }
    renderizando = true;
    stopPlaylistSearchPoll();
    try {
      const todo = await listarTodo();
      // Filtrar playlists por usuario actual (cada usuario tiene sus playlists)
      // Las canciones son globales (compartidas entre todos los usuarios)
      const currentUserId = currentUser?.id;
      playlists = todo.filter(i => i.tipo === "playlist" && i.usuarioId === currentUserId);
      albumes = todo.filter(i => i.tipo === "album");

      // Migración no destructiva: asegurar que toda playlist tenga ordenConfig (orden persistente por playlist)
      const playlistsSinOrden = playlists.filter(p => !p.ordenConfig);
      if (playlistsSinOrden.length && currentUserId) {
        const txMig = db.transaction("canciones", "readwrite");
        const storeMig = txMig.objectStore("canciones");
        for (const p of playlistsSinOrden) {
          p.ordenConfig = { sortKey: null, sortInverted: false, shuffle: false };
          const req = storeMig.put(p);
          await new Promise((resolve) => { req.onsuccess = resolve; req.onerror = () => resolve(); });
        }
        invalidarCacheListarTodo();
      }
      let listaCanciones = todo.filter(i => i.tipo !== "playlist" && i.tipo !== "album");
      bibliotecaCompleta = new Map(listaCanciones.map(({ archivo, ...cancionSinArchivo }) => [cancionSinArchivo.id, cancionSinArchivo]));

      // Detectar nuevas
      const currentIds = new Set(listaCanciones.map(c => c.id));
      // Limitar previousCancionIds a 1000 entradas para evitar memory leak
      if (previousCancionIds.size > 1000) {
        const arr = Array.from(currentIds);
        previousCancionIds = new Set(arr.slice(-1000));
      } else {
        previousCancionIds = currentIds;
      }

      // No almacenar Blobs en memoria: solo metadatos. Los Blobs están en IndexedDB.
      canciones = listaCanciones.filter(c => !blacklistIds.has(c.id)).map(({ archivo, ...rest }) => rest);
      // cancionesPorId incluye TODAS las canciones (incluidas lista negra) para que getSong() las encuentre
      cancionesPorId = new Map(listaCanciones.map(({ archivo, ...rest }) => [rest.id, rest]));

      // Asegurar que todo álbum nombrado por una canción tenga su registro tipo "album"
      // (migración implícita y no destructiva de álbumes preexistentes)
      const nombresCanciones = new Set(canciones.map(c => c.album).filter(Boolean));
      const nombresRegistrados = new Set(albumes.map(a => a.nombre));
      const porRegistrar = [...nombresCanciones].filter(n => !nombresRegistrados.has(n));
      if (porRegistrar.length) {
        const tx = db.transaction("canciones","readwrite");
        const store = tx.objectStore("canciones");
        await Promise.all(porRegistrar.map(nombre => new Promise((resolve)=>{
          const req = store.add({ nombre, tipo:"album", canciones:[], tags:[], portadaUrl:null, portadaUrl2:null, fechaCreacion:Date.now() });
          req.onsuccess = resolve; req.onerror = ()=>resolve();
        })));
        for (const nombre of porRegistrar) albumes.push({ nombre, tipo:"album", tags:[], portadaUrl:null, portadaUrl2:null, fechaCreacion:Date.now() });
        invalidarCacheListarTodo();
      }

      // Cargar favoritos (usando índice por usuario para eficiencia)
      if (currentUser) {
        favoritosUsuario = await new Promise((resolve) => {
          const tx = db.transaction("favoritos", "readonly");
          const store = tx.objectStore("favoritos");
          let index;
          try { index = store.index("usuarioId"); } catch { index = null; }
          if (index) {
            const req = index.getAll(currentUser.id);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve([]);
          } else {
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
            req.onerror = () => resolve([]);
          }
        });
        // Cargar favoritos de playlists (usando índice por usuario)
        favoritosPlaylistUsuario = await new Promise((resolve) => {
          const tx = db.transaction("favoritosPlaylists", "readonly");
          const store = tx.objectStore("favoritosPlaylists");
          let index;
          try { index = store.index("usuarioId"); } catch { index = null; }
          if (index) {
            const req = index.getAll(currentUser.id);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve([]);
          } else {
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
            req.onerror = () => resolve([]);
          }
        });
        actualizarFavoritosIds();

        // Cargar lista negra del usuario actual
        blacklistUsuario = await new Promise((resolve) => {
          const tx = db.transaction("blacklist", "readonly");
          const store = tx.objectStore("blacklist");
          let index;
          try { index = store.index("usuarioId"); } catch { index = null; }
          if (index) {
            const req = index.getAll(currentUser.id);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve([]);
          } else {
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
            req.onerror = () => resolve([]);
          }
        });
        actualizarBlacklistIds();
      } else {
        favoritosUsuario = [];
        actualizarFavoritosIds();
        favoritosPlaylistUsuario = [];
        blacklistUsuario = [];
        actualizarBlacklistIds();
      }

      // Validar playlistAbierta
      if (playlistAbierta !== null && !playlists.some(p => p.id === playlistAbierta)) {
        playlistAbierta = null;
        shuffle = false;
        sort = false;
      }

      // Evitar re-render completo del DOM si los datos clave no cambiaron (hallazgo #5)
      const firmaRender = `${view}|${tab}|${canciones.length}|${playlists.length}|${albumes.length}|${favoritosIds.size}|${favoritosPlaylistUsuario.length}|${blacklistIds.size}|${cancionesMostradas}|${currentTrack?.id}|${isPlaying}|${modoSeleccion ? 1 : 0}|${seleccionados.size}|${tipoSeleccion || "-"}|${datosVersion}`;
      if (firmaRender === ultimaFirmaRender) {
        renderizando = false;
        if (renderPendiente) {
          renderPendiente = false;
          queueMicrotask(() => render().catch(console.error));
        }
        return;
      }
      ultimaFirmaRender = firmaRender;

      // Transición suave entre pantallas: salida, render, entrada
      doRender();
      requestAnimationFrame(() => aplicarMarqueeTitulos());
    } finally {
      renderizando = false;
      if (renderPendiente) {
        renderPendiente = false;
        queueMicrotask(() => render().catch(console.error));
      }
    }
  }

  let bibliotecaCompleta = new Map();

  function doRender() {
    const scroller = el.scroll;
    const y = scroller.scrollTop;

    if (view === "now" && !currentTrack) view = nowReturn;
    $("app").classList.toggle("is-now", view === "now");
    const dock = document.querySelector(".bottom-dock");
    dock.inert = view === "now";
    dock.setAttribute("aria-hidden", String(view === "now"));

    // FAB
    el.fabCrearPlaylist.classList.toggle("visible", view === "home" && (tab === "playlists" || tab === "albums") && !playlistAbierta && !albumAbierta);

    // Navegación
    const navActive = view === "playlist" ? returnView : view;
    [el.navInicio, el.navOperaciones, el.navBiblioteca, el.navCrear].forEach(b => {
      const active = b.dataset.nav === (navActive === "library" ? "library" : "home") && view !== "now";
      b.classList.toggle("active", active);
      if (active) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });

    // Home header (top-nav persistente: se oculta en el reproductor macro)
    el.homeHeader.hidden = view === "now";
    document.querySelectorAll("[data-tab]").forEach(b =>
      b.setAttribute("aria-selected", b.dataset.tab === tab ? "true" : "false")
    );
    el.screen.classList.toggle("is-home", view === "home");

    // Render según vista
    if (view === "home") {
      el.screen.setAttribute("aria-label", `Inicio: ${tab}`);
      el.screen.innerHTML = tab === "music" ? renderHomeMusic() : tab === "all" ? renderHomeAll() : tab === "albums" ? renderHomeAlbums() : renderHomePlaylists();
    } else if (view === "collection") {
      if (lastCollection.startsWith("genero:")) {
        const genero = lastCollection.substring("genero:".length);
        el.screen.setAttribute("aria-label", i18n.t('genero', {nombre: genero}));
        const cancionesGenero = obtenerCancionesPorGenero(genero);
        el.screen.innerHTML = backHead(genero, true, true) +
          `<div id="results">${songListHTML(cancionesGenero)}</div>`;
        const si = $("searchInput");
        if (si) si.addEventListener("input", (e) => filterList(cancionesGenero, e.target.value));
      } else {
        el.screen.setAttribute("aria-label", collectionNames[lastCollection] || i18n.t('coleccion'));
        if (lastCollection === "favorites") {
          el.screen.innerHTML = backHead(collectionNames[lastCollection] || i18n.t('coleccion'), true, true) +
            `<div id="results">${renderFavoritesView()}</div>`;
        } else {
          el.screen.innerHTML = backHead(collectionNames[lastCollection] || i18n.t('coleccion'), true, true) +
            `<div id="results">${songListHTML(collection(lastCollection))}</div>`;
        }
        const si = $("searchInput");
        if (si) si.addEventListener("input", (e) => filterList(collection(lastCollection), e.target.value));
      }
    } else if (view === "library") {
      el.screen.setAttribute("aria-label", "Tu biblioteca");
      el.screen.innerHTML = backHead(i18n.t('tuBiblioteca'), false, true) +
        `<section>${sectionHead(i18n.t('playlists'))}<div class="playlist-grid--three">${playlists.map(p => playlistTile(p, "tile")).join("") || '<p class="empty">' + i18n.t('noHayPlaylists') + '</p>'}</div></section>` +
        `<section class="section">${sectionHead(i18n.t('canciones'))}${songListHTML(canciones)}</section>`;
    } else if (view === "playlist") {
      const p = playlists.find(x => x.id === playlistAbierta);
      if (!p) { view = "home"; return render(); }
      el.screen.setAttribute("aria-label", p.nombre);
      const songs = playlistSongs();
      el.screen.innerHTML = `
        <div class="playlist-hero">
          <div style="display:flex;align-items:center;gap:12px;">
            <label class="search" style="flex:1">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
              <input id="searchInput" type="search" placeholder="Buscar en la playlist" aria-label="Buscar en la playlist">
            </label>
          </div>
          ${coverHTML(p)}
          <h1 class="view-title" style="align-self:center">${esc(p.nombre)}</h1>
          ${p.nota ? `<p class="meta" style="align-self:center">${esc(p.nota)}</p>` : ''}
          <p class="meta" style="align-self:center">${count(songs.length)}</p>
          <div class="actions">
            <button data-sort aria-label="Ordenar canciones" ${songs.length ? "" : "disabled"} title="Ordenar canciones y modo de reproducción">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h8"/></svg>
            </button>
            <button class="play-big" data-playlist-play ${songs.length ? "" : "disabled"} aria-label="Reproducir playlist">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill-icon" d="M8 4v16l13-8z" style="fill:currentColor;stroke:none"/></svg>
            </button>
          </div>
        </div>
        <button class="add" data-add>
          ${coverHTML({ nombre: "+", portadaUrl: null }, "")}
          <span>${i18n.t('agregarCanciones')}</span>
        </button>
        <div id="results">${songListHTML(songs)}</div>
      `;
      startPlaylistSearchPoll();
      // Event listener directo (más confiable que polling para detectar cambios
      // inmediatos). El input se recrea con innerHTML al entrar a la vista, así que
      // no hay riesgo de listeners duplicados.
      const si = $("searchInput");
      if (si) {
        si.addEventListener("input", (e) => reordenarPlaylistBusqueda(e.target.value));
      }
    } else if (view === "album") {
      const albumSongs = canciones.filter(s => s.album === albumAbierta);
      const albumReg = albumes.find(a => a.nombre === albumAbierta);
      const portada1 = albumReg?.portadaUrl || albumSongs.find(s => s.portadaUrl)?.portadaUrl || null;
      const portada2 = albumReg?.portadaUrl2 || albumSongs.find(s => s.portadaUrl2)?.portadaUrl2 || null;
      const src1 = obtenerUrlConCache(portada1, albumAbierta + ":1");
      const src2 = obtenerUrlConCache(portada2, albumAbierta + ":2");
      const colorAlbum = colorParaNombre(albumAbierta);
      const letraAlbum = albumAbierta.charAt(0).toUpperCase();
      el.screen.setAttribute("aria-label", albumAbierta);
      el.screen.innerHTML = `
        <div class="playlist-hero">
          <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:8px;">
            ${portada1 && portada2
              ? `<span class="cover-flip" style="--art:#333" aria-hidden="true">
                  <div class="cover-flip__face cover-flip__face--front"><span class="cover-placeholder" style="display:none;background:${colorAlbum}">${letraAlbum}</span><img src="${esc(src1 || "")}" alt="Carátula del álbum" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('caratula')}</div></div>
                  <div class="cover-flip__face cover-flip__face--back"><span class="cover-placeholder" style="display:none;background:${colorAlbum}">${letraAlbum}</span><img src="${esc(src2 || "")}" alt="Imagen del artista" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('artista')}</div></div>
                </span>`
              : coverHTML({ nombre: albumAbierta, portadaUrl: portada1 || null }, "", true)}
            <h1 class="view-title" style="align-self:center">${esc(albumAbierta)}</h1>
            ${albumReg?.nota ? `<p class="meta" style="align-self:center">${esc(albumReg.nota)}</p>` : ''}
            <p class="meta" style="align-self:center">${count(albumSongs.length)}</p>
          </div>
          <div class="actions">
            <button class="play-big" data-album-play ${albumSongs.length ? "" : "disabled"} aria-label="Reproducir álbum">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill-icon" d="M8 4v16l13-8z" style="fill:currentColor;stroke:none"/></svg>
            </button>
            <button class="playlist-more-btn" data-album-more aria-label="Opciones del álbum">···</button>
          </div>
        </div>
        <div id="results">${songListHTML(albumSongs)}</div>
      `;
    } else if (view === "buscar") {
      el.screen.setAttribute("aria-label", "Buscar");
      el.screen.innerHTML = backHead(i18n.t('buscar'), true, true) + `<p class="buscar-hint">${i18n.t('hintBusquedaTags')}</p><div id="results">${renderBuscarTags()}</div>`;
      const si = $("searchInput");
      if (si) {
        si.value = terminoBusqueda;
        si.addEventListener("input", (e) => {
          terminoBusqueda = e.target.value;
          $("results").innerHTML = renderBuscarTags();
        });
      }
    } else if (view === "now") {
      renderNow();
    } else if (view === "blacklist") {
      renderBlacklist();
    } else if (view === "generos") {
      renderGeneros();
    }

    scroller.scrollTop = restoreScroll ?? y;
    restoreScroll = null;
    updateMini();
  }

  const playerIcons = {
    down: '<path d="m5 9 7 7 7-7"/>',
    more: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
    shuffle: '<path d="M3 5h2c5 0 9 14 14 14h2m-4-4 4 4-4 4M3 19h2c2.7 0 5-4 7-7s4.3-7 7-7h2m-4-4 4 4-4 4"/>',
    repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
    prev: '<path fill="currentColor" stroke="none" d="M20 5v14L8 12zM3 5h3v14H3z"/>',
    next: '<path fill="currentColor" stroke="none" d="M4 5v14l12-7zm14 0h3v14h-3z"/>',
    play: '<path fill="currentColor" stroke="none" d="M8 4v16l13-8z"/>',
    pause: '<path fill="currentColor" stroke="none" d="M6 4h4v16H6zm8 0h4v16h-4z"/>',
    queue: '<path d="M3 5h18M3 12h18M3 19h12"/>',
    add: '<path d="M3 5h14M3 10h14M3 15h7m7-2v8m-4-4h8"/>',
    edit: '<path d="m15 4 5 5M4 20l5-1L21 7l-5-5L4 14z"/>',
    cover: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',
    trash: '<path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    remove: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function playerIcon(name) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${playerIcons[name] || playerIcons.more}</svg>`; }
  function currentDuration() {
    const d = el.audioPlayer.duration;
    return Number.isFinite(d) && d > 0 ? d : Math.max(0, Number(currentTrack?.duracion) || 0);
  }
  function renderNow() {
    const s = currentTrack;
    if (!s) return;
    const fav = favoritosIds.has(s.id);
    el.screen.setAttribute("aria-label", "Reproductor expandido");
    const nombreLargo = s.nombre && s.nombre.length > 25;
    const nombreHtml = nombreLargo
      ? `<span class="title-marquee">${esc(s.nombre)}</span>`
      : esc(s.nombre);
    const titleCls = nombreLargo ? 'now-title title-marquee-container' : 'now-title';
    el.screen.innerHTML = `<section class="now-player" style="--now-tint:${colorParaNombre(s.nombre || '?').replace(', 65%, 45%', ', 38%, 26%')}">
      <div class="now-top">
        <button data-back aria-label="Contraer reproductor">${playerIcon('down')}</button>
        <div><small>${i18n.t('reproduciendoDesde', {tipo: esc(playbackOrigin.type)})}</small><strong class="now-source">${esc(playbackOrigin.name)}</strong></div>
        <button data-more="${s.id}" aria-label="Opciones de canción">${playerIcon('more')}</button>
      </div>
      ${coverHTML(s, 'now-cover', false, true)}
      <div class="now-track"><div class="now-track-info"><h2 class="${titleCls}">${nombreHtml}</h2>
        <p class="now-artist">${esc(s.artista || i18n.t('artistaDesconocido'))} ${i18n.t('separador')} ${i18n.t('local')}</p>
        ${todosGenerosHTML(s.generos)}${tagsHTML(s.tags?.slice(0, 2))}
        ${s.nota ? `<p class="song-nota"><span class="nota-track"><span>${esc(s.nota)}</span><span>${esc(s.nota)}</span></span></p>` : ''}</div>
        <button class="now-fav" data-now-fav="${s.id}" aria-label="${fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}" aria-pressed="${fav}">${playerIcon('heart')}</button>
      </div>
      <div class="now-progress"><input class="seek" type="range" id="seekBar" min="0" max="${currentDuration() || 1}" step="0.1" value="0" aria-label="Posición de reproducción">
        <div class="now-times"><span id="nowElapsed">0:00</span><span id="nowDuration">${formatearTiempo(currentDuration())}</span></div></div>
      <div class="now-controls">
        <button data-now-shuffle aria-label="Reproducción aleatoria" aria-pressed="${playbackShuffle}">${playerIcon('shuffle')}</button>
        <button data-prev aria-label="Anterior">${playerIcon('prev')}</button>
        <button data-toggle class="play-big" aria-label="${isPlaying ? 'Pausar' : 'Reproducir'}">${playerIcon(isPlaying ? 'pause' : 'play')}</button>
        <button data-next aria-label="Siguiente">${playerIcon('next')}</button>
        <button data-now-repeat aria-label="Repetición: ${repeatMode}" aria-pressed="${repeatMode !== 'off'}">${playerIcon('repeat')}<span class="now-repeat-one" ${repeatMode === 'one' ? '' : 'hidden'}>1</span></button>
      </div>
      <div class="now-tools"><button data-pick="${s.id}" aria-label="Agregar a una playlist">${playerIcon('add')}<span>${i18n.t('playlist')}</span></button>
      <button data-now-queue aria-label="Cola de reproducción">${playerIcon('queue')}<span>${i18n.t('cola')}</span></button></div>
    </section>`;
    const seek = $("seekBar");
    // Desplazamiento dinámico del título: calcular exactamente cuánto mover
    // para que nunca quede "pelado" (basado en ancho real del texto vs contenedor).
    if (nombreLargo) {
      requestAnimationFrame(() => {
        try {
          const titleEl = el.screen.querySelector('.title-marquee');
          const contenedor = el.screen.querySelector('.now-title.title-marquee-container');
          if (!titleEl || !contenedor || !titleEl.isConnected || !contenedor.isConnected) return;
          const textoW = titleEl.scrollWidth;
          const contenedorW = contenedor.offsetWidth;
          if (textoW > contenedorW) {
            const dist = -(textoW - contenedorW - 0);
            titleEl.style.setProperty('--marquee-dist', `${dist}px`);
            // Velocidad fija de desplazamiento: 50 píxeles por segundo.
            // La animación dedica el 50% de su tiempo al movimiento (ida + vuelta),
            // así que duracion_total = 4 * distancia / velocidad.
            const velocidad = 50;
            const distancia = textoW - contenedorW;
            const duracion = Math.max(6, (4 * distancia) / velocidad);
            titleEl.style.setProperty('--marquee-dur', `${duracion}s`);
          } else {
            titleEl.style.setProperty('--marquee-dist', '0px');
            titleEl.style.setProperty('--marquee-dur', '0s');
          }
        } catch (e) {
          console.warn('marquee now:', e);
        }
      });
    }
    seek.addEventListener('input', () => {
      if (Number.isFinite(el.audioPlayer.duration) && el.audioPlayer.duration > 0) {
        el.audioPlayer.currentTime = Number(seek.value);
        updateNowProgress();
      }
    });
    // Tomar color de una portada real cuando el recurso permite leer sus píxeles.
    const root = el.screen.querySelector('.now-player');
    const img = root.querySelector('.now-cover img');
    if (img) {
      const tint = () => {
        if (!root.isConnected || !img.naturalWidth) return;
        try {
          const canvas = document.createElement('canvas'); canvas.width = canvas.height = 12;
          const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, 12, 12);
          const pixels = ctx.getImageData(0, 0, 12, 12).data;
          let r=0,g=0,b=0,n=0;
          for (let i=0;i<pixels.length;i+=4) {
            if (pixels[i+3] < 100) continue;
            r+=pixels[i]; g+=pixels[i+1]; b+=pixels[i+2]; n++;
          }
          if (n) root.style.setProperty('--now-tint', `rgb(${Math.round(r/n*.52)},${Math.round(g/n*.52)},${Math.round(b/n*.52)})`);
        } catch { /* mantener color de respaldo */ }
      };
      if (img.complete) tint(); else img.addEventListener('load', tint, { once:true });
    }
    updateNowProgress();
  }
  function updateNowProgress() {
    if (view !== 'now') return;
    const seek = $("seekBar"); if (!seek) return;
    const dur = currentDuration(), pos = Math.max(0, Math.min(dur, el.audioPlayer.currentTime || 0));
    seek.max = dur || 1; seek.disabled = !dur || !Number.isFinite(el.audioPlayer.duration);
    seek.value = pos; seek.style.setProperty('--played', `${dur ? pos/dur*100 : 0}%`);
    $("nowElapsed").textContent = formatearTiempo(pos);
    $("nowDuration").textContent = formatearTiempo(dur);
  }
  function updateNowControls() {
    if (view !== 'now') return;
    const play = el.screen.querySelector('[data-toggle]');
    if (play) { play.innerHTML = playerIcon(isPlaying ? 'pause' : 'play'); play.setAttribute('aria-label', isPlaying ? 'Pausar' : 'Reproducir'); }
    const fav = el.screen.querySelector('[data-now-fav]');
    if (fav) { const on = favoritosIds.has(currentTrack?.id);
      fav.setAttribute('aria-pressed', String(on)); fav.setAttribute('aria-label', on ? 'Quitar de favoritos' : 'Agregar a favoritos'); }
    const sh = el.screen.querySelector('[data-now-shuffle]');
    if (sh) sh.setAttribute('aria-pressed', String(playbackShuffle));
    const re = el.screen.querySelector('[data-now-repeat]');
    if (re) { re.setAttribute('aria-pressed', String(repeatMode !== 'off')); re.setAttribute('aria-label', 'Repetición: ' + ({off:'desactivada',all:'cola',one:'canción'}[repeatMode])); re.querySelector('.now-repeat-one').hidden = repeatMode !== 'one'; }
    updateNowProgress();
  }

  function backHead(title, withSearch = false, withSelect = false) {
    const selectBtn = withSelect ? `<button class="text-action" data-go="seleccionar" aria-label="${i18n.t('seleccionar')}">${i18n.t('seleccionar')}</button>` : "";
    return `<div class="view-header">
      <h1 class="view-title">${esc(title)}</h1>
      ${withSearch ? `<label class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
        <input id="searchInput" type="search" aria-label="Buscar canción o artista" placeholder="Buscar canción o artista">
      </label>` : ""}
      ${selectBtn}
    </div>`;
  }

  function renderHomeMusic() {
    const masEscuchadas = collection("popular").slice(0, 4);
    const añadidasRecientemente = collection("added").slice(0, 5);
    const todas = canciones.slice(0, cancionesMostradas);
    const hayMas = cancionesMostradas < canciones.length;
    return `
      <section class="section" style="margin-top:4px">
        ${sectionHead(i18n.t('cancionesMasEscuchadas'))}
        <div class="song-list" style="padding:0 var(--edge)">
          ${songListHTML(masEscuchadas) || '<p class="empty">' + i18n.t('noHayCancionesReproducciones') + '</p>'}
        </div>
      </section>
      <section class="section">
        ${sectionHead(i18n.t('cancionesAnadidasRecientemente'))}
        <div class="song-list" style="padding:0 var(--edge)">
          ${songListHTML(añadidasRecientemente) || '<p class="empty">' + i18n.t('noHayCancionesAnadidasRecientemente') + '</p>'}
        </div>
      </section>
      <section class="section">
        ${sectionHead(i18n.t('todasCanciones'))}
        <div class="song-list" style="padding:0 var(--edge)">
          ${songListHTML(todas)}
          ${hayMas ? `<button class="cargar-mas" data-cargar-mas="1" style="display:block;margin:16px auto;padding:12px 24px;border-radius:12px;border:none;background:var(--surface-lift);color:var(--fg);font-weight:600;cursor:pointer">${i18n.t('cargarMasCanciones')}</button>` : ''}
        </div>
      </section>
    `;
  }

  function renderAlbumesMasEscuchados() {
    const reproPorAlbum = new Map();
    for (const c of canciones) {
      if (c.album) reproPorAlbum.set(c.album, (reproPorAlbum.get(c.album) || 0) + (c.reproducciones || 0));
    }
    const top = [...reproPorAlbum.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([nombre, reproducencias]) => {
        const reg = albumes.find(a => a.nombre === nombre);
        const portada1 = reg ? reg.portadaUrl : null;
        const portada2 = reg ? reg.portadaUrl2 : null;
        const src1 = obtenerUrlConCache(portada1, nombre + ":1");
        const src2 = obtenerUrlConCache(portada2, nombre + ":2");
        if (portada1 && portada2) {
          const letra = nombre.charAt(0).toUpperCase();
          const color = colorParaNombre(nombre);
          return `<button class="tile" data-album="${esc(nombre)}" aria-label="Abrir álbum ${esc(nombre)}, ${reproducencias} reproducciones">
            <span class="cover-flip" style="--art:#333" aria-hidden="true">
              <div class="cover-flip__face cover-flip__face--front"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src1 || "")}" alt="Carátula del álbum" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('caratula')}</div></div>
              <div class="cover-flip__face cover-flip__face--back"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src2 || "")}" alt="Imagen del artista" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('artista')}</div></div>
            </span>
            <span class="name">${esc(nombre)}</span>
            <span class="meta">${reproducencias} ${reproducencias === 1 ? i18n.t('reproduccion') : i18n.t('reproducciones')}</span>
          </button>`;
        }
        const isGif = portada1 && typeof portada1 === "string" && portada1.includes("image/gif");
        const gifClass = isGif ? " cover-gif" : "";
        const color = colorParaNombre(nombre);
        const letra = nombre.charAt(0).toUpperCase();
        const cover = portada1
          ? `<span class="cover${gifClass}" style="--art:#333" aria-hidden="true"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src1 || "")}" alt="" class="lazy-cover" decoding="async"></span>`
          : `<span class="cover" style="--art:${color}" aria-hidden="true">${esc(letra)}</span>`;
        return `<button class="tile" data-album="${esc(nombre)}" aria-label="Abrir álbum ${esc(nombre)}, ${reproducencias} reproducciones">
          ${cover}
          <span class="name">${esc(nombre)}</span>
          <span class="meta">${reproducencias} ${reproducencias === 1 ? i18n.t('reproduccion') : i18n.t('reproducciones')}</span>
        </button>`;
      });
    if (!top.length) return '';
    return `
      <section class="section" style="margin-top:4px">
        ${sectionHead(i18n.t('albumMasEscuchados'))}
        <div class="playlist-grid--three">
          ${top.join("")}
        </div>
      </section>
    `;
  }

  function renderHomeAll() {
    const q = quickItems();
    // ---------- 1. Recientes (canciones reproducidas recientemente) ----------
    const recentSongs = collection("recent").slice(0, 6);

    // ---------- 2. Playlists fijadas (incluye la playlist persistente "Favoritos") ----------
    const favPlaylists = playlists.filter(p =>
      favoritosPlaylistUsuario.some(f => f.usuarioId === currentUser?.id && f.playlistId === p.id) || p.favoritos === true
    ).slice(0, 10);

    // ---------- 3. Volver a escuchar (canciones que hace rato no se escuchan) ----------
    const cancionesOlvidadas = cancionesOlvidadasParaVolverAEscuchar();

    return `
      <div class="quick-grid" aria-label="Accesos rápidos">
        ${q.map(item => `
          <button class="quick" data-go="${esc(item.key)}" aria-label="${esc(item.name)}">
            <span class="cover" style="--art:${item.color}" aria-hidden="true"><img class="quick-glyph" src="${item.icon}" alt=""></span>
            <span class="quick-name">${esc(item.name)}</span>
          </button>
        `).join("")}
      </div>
      <section class="section">
        ${sectionHead(i18n.t('recientes'), "recent")}
        <div class="song-list" style="padding:0 var(--edge)">
          ${recentSongs.map(s => songRow(s)).join("") || '<p class="empty">' + i18n.t('noHayCancionesRecientes') + '</p>'}
        </div>
      </section>

      <section class="section">
        ${sectionHead(i18n.t('playlistsFijadas'), "playlists")}
        <div class="playlist-grid--three">
          ${favPlaylists.map(p => playlistTile(p, "tile")).join("") || '<p class="empty" style="grid-column:1/-1">' + i18n.t('noHayPlaylistsFijadas') + '</p>'}
        </div>
      </section>

      <section class="section">
        ${renderAlbumesMasEscuchados()}
      </section>

      <section class="section">
        ${sectionHead(i18n.t('volverAEscuchar'), null)}
        <div class="song-list" style="padding:0 var(--edge)">
          ${cancionesOlvidadas.map(s => songRow(s)).join("") || '<p class="empty">' + i18n.t('noHayCancionesVolverAEscuchar') + '</p>'}
        </div>
      </section>
    `;
  }

  // ---------- Canciones que hace rato que el usuario no escucha ----------
  function cancionesOlvidadasParaVolverAEscuchar() {
    if (!window.reproduccionesUsuario || window.reproduccionesUsuario.length === 0) return [];
    // Última fecha de reproducción por canción
    const ultimaPorCancion = {};
    for (const r of window.reproduccionesUsuario) {
      if (r.usuarioId !== currentUser?.id) continue;
      const prev = ultimaPorCancion[r.cancionId];
      if (!prev || r.fecha > prev.fecha) ultimaPorCancion[r.cancionId] = r;
    }
    const ahora = Date.now();
    // Umbral: canciones cuya última reproducción fue hace más de 7 días
    const umbralDias = 7;
    const umbralMs = umbralDias * 24 * 60 * 60 * 1000;
    const olvidadas = Object.values(ultimaPorCancion)
      .filter(r => ahora - r.fecha > umbralMs)
      .sort((a, b) => a.fecha - b.fecha) // las más antiguas primero
      .map(r => getSong(r.cancionId))
      .filter(Boolean)
      .slice(0, 6);
    return olvidadas;
  }

  function renderHomePlaylists() {
    // Playlists más "escuchadas" = las con más canciones (proxy de reproducciones)
    const masEscuchadas = [...playlists]
      .sort((a, b) => (b.canciones?.length || 0) - (a.canciones?.length || 0))
      .slice(0, 4);
    // Playlists añadidas recientemente = por fecha de creación
    const añadidasRecientemente = [...playlists]
      .sort((a, b) => (b.fechaCreacion || 0) - (a.fechaCreacion || 0))
      .slice(0, 5);
    return `
      <section class="section" style="margin-top:4px">
        ${sectionHead(i18n.t('playlistMasEscuchadas'))}
        <div class="playlist-grid--three">
          ${masEscuchadas.map(p => playlistTile(p, "tile")).join("") || '<p class="empty" style="grid-column:1/-1">' + i18n.t('noHayPlaylistsConCanciones') + '</p>'}
        </div>
      </section>
      <section class="section">
        ${sectionHead(i18n.t('playlistsAnadidasRecientemente'))}
        <div class="playlist-grid--three">
          ${añadidasRecientemente.map(p => playlistTile(p, "tile")).join("") || '<p class="empty" style="grid-column:1/-1">' + i18n.t('noHayPlaylistsAnadidasRecientemente') + '</p>'}
        </div>
      </section>
      <section class="section">
        ${sectionHead(i18n.t('playlists'), "playlists")}
        <div class="playlist-grid--three">
          ${playlists.map(p => playlistTile(p, "tile")).join("") || '<p class="empty">' + i18n.t('noHayPlaylists') + '</p>'}
        </div>
      </section>
    `;
  }

  function albumTile(albumNombre, cantidad, portada1, portada2) {
    const color = colorParaNombre(albumNombre);
    const letra = albumNombre.charAt(0).toUpperCase();
    const src1 = obtenerUrlConCache(portada1, albumNombre + ":1");
    const src2 = obtenerUrlConCache(portada2, albumNombre + ":2");
    // Efecto flip cuando hay 2 imágenes
    if (portada1 && portada2) {
      return `<button class="tile" data-album="${esc(albumNombre)}" aria-label="Abrir álbum ${esc(albumNombre)}, ${cantidad} ${cantidad === 1 ? 'canción' : 'canciones'}">
        <span class="cover-flip" style="--art:#333" aria-hidden="true">
          <div class="cover-flip__face cover-flip__face--front"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src1 || "")}" alt="Carátula del álbum" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('caratula')}</div></div>
          <div class="cover-flip__face cover-flip__face--back"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src2 || "")}" alt="Imagen del artista" class="lazy-cover" decoding="async"><div class="cover-flip__label">${i18n.t('artista')}</div></div>
        </span>
        <span class="name">${esc(albumNombre)}</span>
        <span class="meta">${count(cantidad)}</span>
      </button>`;
    }
    const portada = portada1 || null;
    const isGif = portada && typeof portada === "string" && portada.includes("image/gif");
    const gifClass = isGif ? " cover-gif" : "";
    const cover = portada
      ? `<span class="cover${gifClass}" style="--art:#333" aria-hidden="true"><span class="cover-placeholder" style="display:none;background:${color}">${letra}</span><img src="${esc(src1 || "")}" alt="" class="lazy-cover" decoding="async"></span>`
      : `<span class="cover" style="--art:${color}" aria-hidden="true">${esc(letra)}</span>`;
    return `<button class="tile" data-album="${esc(albumNombre)}" aria-label="Abrir álbum ${esc(albumNombre)}, ${cantidad} ${cantidad === 1 ? 'canción' : 'canciones'}">
      ${cover}
      <span class="name">${esc(albumNombre)}</span>
      <span class="meta">${count(cantidad)}</span>
    </button>`;
  }

  function renderHomeAlbums() {
    const lista = albumes.map(a => {
      const cs = canciones.filter(c => c.album === a.nombre);
      const primeraConPortada = cs.find(c => c.portadaUrl) || null;
      const primera = primeraConPortada || cs[0] || null;
      const portada1 = a.portadaUrl || (primeraConPortada ? primeraConPortada.portadaUrl : null);
      const portada2 = a.portadaUrl2 || (primeraConPortada ? primeraConPortada.portadaUrl2 : null);
      return {
        nombre: a.nombre,
        cantidad: cs.length,
        portada1,
        portada2,
        primera
      };
    }).sort((a, b) => b.cantidad - a.cantidad);
    return `
      <section class="section" style="margin-top:4px">
        ${sectionHead(i18n.t('albumes'))}
        <div class="playlist-grid--three">
          ${lista.map(a => albumTile(a.nombre, a.cantidad, a.portada1, a.portada2)).join("") || '<p class="empty" style="grid-column:1/-1">' + i18n.t('noHayAlbumes') + '</p>'}
        </div>
      </section>
    `;
  }

  function renderFavoritesView() {
    const favPlaylists = playlists.filter(p => favoritosPlaylistUsuario.some(f => f.usuarioId === currentUser?.id && f.playlistId === p.id)).slice(0, 10);
    const favSongs = canciones.filter(s => favoritosIds.has(s.id));
    let html = "";
    if (favPlaylists.length > 0) {
      html += `<section style="margin-bottom:22px">${sectionHead(i18n.t('playlistsFijadas'))}<div class="playlist-grid--three">${favPlaylists.map(p => playlistTile(p, "tile")).join("")}</div></section>`;
    } else {
      html += `<section style="margin-bottom:22px">${sectionHead(i18n.t('playlistsFijadas'))}<div class="playlist-grid--three"><p class="empty" style="grid-column:1/-1">${i18n.t('noHayPlaylistsFijadas')}</p></div></section>`;
    }
    html += `${sectionHead(i18n.t('cancionesFavoritas'))}${songListHTML(favSongs)}`;
    return html;
  }

  function renderBuscarTags() {
    const q = terminoBusqueda;
    const texto = q.toLowerCase().trim();

    let cancionesResult = canciones.filter(s => {
      const hayNombre = (s.nombre + " " + s.artista + " " + (s.album || "")).toLowerCase().includes(texto);
      const hayGenero = Array.isArray(s.generos) && s.generos.some(g => g && g.toLowerCase().includes(texto));
      const hayTag = (s.tags || []).some(t => t.toLowerCase().includes(texto));
      return hayNombre || hayGenero || hayTag;
    });
    let playlistsResult = playlists.filter(p => {
      const hayNombre = p.nombre.toLowerCase().includes(texto);
      const hayTag = (p.tags || []).some(t => t.toLowerCase().includes(texto));
      return hayNombre || hayTag;
    });

    let html = `<div class="section"><h2 class="resultados-buscar">${i18n.t('resultadosPara', {q: esc(q)})}</h2>`;
    if (cancionesResult.length > 0) {
      html += `<section>${sectionHead(i18n.t('canciones'))}${songListHTML(cancionesResult)}</section>`;
    }
    if (playlistsResult.length > 0) {
      html += `<section>${sectionHead(i18n.t('playlists'))}<div class="playlist-grid--three">${playlistsResult.map(p => playlistTile(p, "tile")).join("")}</div></section>`;
    }
    if (cancionesResult.length === 0 && playlistsResult.length === 0) {
      if (!texto) {
        html += `<p class="buscar-hint">${i18n.t('hintBusquedaEscribir')}</p>`;
      } else {
        html += `<p class="empty">${i18n.t('noResultados', {q: esc(q)})}</p>`;
      }
    }
    html += `</div>`;
    return html;
  }

  function filterList(items, q) {
    q = q.toLowerCase().trim();
    const results = $("results");
    if (!results) return;
    // Durante búsqueda se desactiva la virtualización para mostrar todos los filtrados
    if (q) virtualizado = { tipo: null, inicio: 0, total: 0 };
    const esBusquedaTag = q.startsWith("@");
    const tag = esBusquedaTag ? q.slice(1) : "";
    const filtered = q ? items.filter(s => {
      const hayNombre = (s.nombre + " " + s.artista + " " + (s.genero || "")).toLowerCase().includes(q);
      const hayTag = esBusquedaTag && (s.tags || []).some(t => t.toLowerCase().includes(tag));
      return hayNombre || hayTag;
    }) : items;
    results.innerHTML = songListHTML(filtered);
  }

  // Re-ordena las canciones de la playlist abierta según una búsqueda:
  // las que coinciden con el texto van primero (en su orden relativo original),
  // las que no coinciden van después, visibles pero marcadas como "disabled"
  // (opacidad reducida, sin interacción). Si q está vacío, se restaura el orden
  // normal del usuario sin marcar nada.
  function reordenarPlaylistBusqueda(q) {
    q = q.toLowerCase().trim();
    const results = $("results");
    if (!results) return;

    const songs = playlistSongs();

    if (!q) {
      // Sin búsqueda: orden normal del usuario, sin clases disabled
      results.innerHTML = songListHTML(songs);
      return;
    }

    const coincidentes = [];
    const noCoincidentes = [];

    for (const s of songs) {
      const hayNombre = (s.nombre + " " + s.artista + " " + (s.genero || "")).toLowerCase().includes(q);
      if (hayNombre) coincidentes.push(s);
      else noCoincidentes.push(s);
    }

    const ordenado = [...coincidentes, ...noCoincidentes];
    const disabledIds = new Set(noCoincidentes.map(s => s.id));

    results.innerHTML = songListHTML(ordenado, disabledIds);
  }

  // ---------- Navegación ----------
  function go(key) {
    limpiarSeleccion();
    if (key.startsWith("playlist:")) { openPlaylist(parseInt(key.split(":")[1])); return; }
    if (key === "playlists") { pushNav(); view = "home"; tab = "playlists"; render(); return; }
    pushNav();
    returnView = view === "library" ? "library" : "home";
    lastCollection = key;
    view = "collection";
    render();
  }

  function abrirBusquedaConTermino(termino) {
    limpiarSeleccion();
    pushNav();
    view = "buscar";
    tab = "buscar";
    terminoBusqueda = termino;
    updateGradientSelected();
    render();
  }

  function openPlaylist(id) {
    limpiarSeleccion();
    pushNav();
    returnView = view === "library" ? "library" : "home";
    playlistAbierta = id;
    sort = false;
    shuffle = false;
    view = "playlist";
    render();
  }

  function openAlbum(nombreAlbum) {
    limpiarSeleccion();
    pushNav();
    returnView = view === "library" ? "library" : "home";
    albumAbierta = nombreAlbum;
    playlistAbierta = null;
    sort = false;
    shuffle = false;
    view = "album";
    render();
  }

  function back() {
    limpiarSeleccion();
    if (view === "now") { view = nowReturn; restoreScroll = nowReturnScroll; render(); updateGradientSelected(); return; }
    view = returnView;
    returnView = "home";
    if (view !== "playlist" && view !== "album") { playlistAbierta = null; }
    if (view !== "album") { albumAbierta = null; }
    render();
    updateGradientSelected();
  }

  // ---------- Manejo del botón atrás del dispositivo ----------
  window.handleBackPress = function() {
    try {
      // 0. Cerrar drawer de perfil si está abierto
    if (drawerOpen) {
      cerrarDrawer();
      return true; // Consumido
    }
    // 1. Cerrar sheet/diálogo abierto
    if (el.dialog.classList.contains("open")) {
      closeSheet();
      return true; // Consumido
    }
    // 2. Cerrar modales
    if (el.modalUsers.classList.contains("open")) {
      el.modalUsers.classList.remove("open");
      return true;
    }
    if (el.modalCrear.classList.contains("open")) {
      el.modalCrear.classList.remove("open");
      return true;
    }
    if (el.modalCarpeta.classList.contains("open")) {
      el.modalCarpeta.classList.remove("open");
      return true;
    }
    // 3. Navegación interna
    limpiarSeleccion();
    if (view === "now") {
      back();
      return true;
    }
    // Si estamos en home pero en un tab diferente a "all", ir a "all"
    if (view === "home" && tab !== "all") {
      tab = "all";
      render();
      return true;
    }
    // Si hay historial de navegación, volver a la vista anterior
    if (navStack.length > 0) {
      const prev = navStack.pop();
      console.log("[NAV] popNav:", prev, "stack restante:", navStack.length);
      view = prev.view;
      tab = prev.tab || "all";
      playlistAbierta = prev.playlistAbierta;
      albumAbierta = prev.albumAbierta;
      shuffle = false;
      sort = false;
      render();
      updateGradientSelected();
      return true;
    }
    // Fallback: volver a Todos (home + all)
    console.log("[NAV] navStack vacío, yendo a fallback (home/all)");
    view = "home";
    tab = "all";
    playlistAbierta = null;
    albumAbierta = null;
    render();
    return true;
    } catch (e) {
      // Si algo falla (p. ej. IndexedDB aún no listo), consumir el evento
      // para que Android no cierre la app ante un error de JavaScript.
      console.error("[Auralis] handleBackPress falló:", e);
      return true;
    }
  };

  // Clic programático en el botón de atrás de la vista actual.
  // Se invoca desde Android al presionar el botón atrás del SO.
  window.clickBackButton = function() {
    try {
      const btn = document.querySelector('[data-back]');
      if (btn) {
        btn.click();
        updateGradientSelected();
        return;
      }
    } catch (e) {
      console.error("[Auralis] clickBackButton falló:", e);
    }
    // Si no hay botón visible, usar la navegación interna como fallback
    if (typeof window.handleBackPress === 'function') {
      window.handleBackPress();
      updateGradientSelected();
    }
  };

  // Conectar el botón atrás de Android con el manejador interno
  window.addEventListener("backbutton", () => {
    if (typeof window.handleBackPress === "function") {
      window.handleBackPress();
    }
  });

  function updateMini() {
    const s = currentTrack;
    if (!s) { el.mini.hidden = true; return; }
    el.mini.hidden = false;
    const nombreLargo = s.nombre && s.nombre.length > 25;
    const nombreHtml = nombreMarqueeHTML(s.nombre, true);
    const songInfoCls = nombreLargo ? 'song-info title-marquee-container' : 'song-info';
    el.miniOpen.innerHTML = `${coverHTML(s)}<span class="${songInfoCls}">${nombreHtml}<span class="meta">${esc(s.artista)}</span></span>`;
    el.miniPlay.innerHTML = isPlaying
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill-icon" d="M6 4h4v16H6zm8 0h4v16h-4z" style="fill:currentColor;stroke:none"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill-icon" d="M8 4v16l13-8z" style="fill:currentColor;stroke:none"/></svg>';
    el.miniPlay.setAttribute("aria-label", isPlaying ? "Pausar" : "Reproducir");
    el.miniNext.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill-icon" d="M4 5v14l12-7zm14 0h3v14h-3z" style="fill:currentColor;stroke:none"/></svg>';
    const pct = currentDuration() ? Math.min(100, el.audioPlayer.currentTime / currentDuration() * 100) : 0;
    el.progress.style.width = pct + "%";
    document.querySelectorAll("[data-song-row]").forEach(r => r.classList.toggle("current", +r.dataset.songRow === s.id));
    updateNowControls();
    requestAnimationFrame(() => aplicarMarqueeTitulos());
  }

  // ---------- Reproducción ----------
  function queueTracks() {
    return (playlistActiva || canciones.map(s => s.id)).map(x => getSong(typeof x === 'object' ? x.id : x)).filter(Boolean).filter(s => !blacklistIds.has(s.id));
  }
  function shuffledIds(ids) {
    const a = [...ids];
    for (let i=a.length-1;i>0;i--) { const k=Math.floor(Math.random()*(i+1)); [a[i],a[k]]=[a[k],a[i]]; }
    return a;
  }
  async function start(id, ids) {
    try {
      const s = getSong(id); if (!s) return;
      const token = ++playbackToken;

      // Canción en lista negra: reproducir individualmente SIN generar cola de reproducción.
      // Cuando termine, no seguirá con otra canción.
      if (blacklistIds.has(id)) {
        playlistActiva = null;
        queueOriginal = null;
        await reproducirLocal(s, token);
        if (token !== playbackToken) return;
        recientesIds = recientesIds.filter(x => x !== id);
        recientesIds.unshift(id); if (recientesIds.length > 5) recientesIds.pop();
        render();
        return;
      }

      const valid = [...new Set((ids?.length ? ids : canciones.map(x=>x.id)).filter(x=>getSong(x) && !blacklistIds.has(x)))];
      if (!valid.includes(id)) valid.unshift(id);
      const p = playlists.find(x=>x.id===playlistAbierta);
      // En la vista de playlist el orden ya está definido por playlistSongs() (sort/shuffle).
      // Se asegura que la canción que se reproduce quede primero en la cola, respetando
      // el orden mezclado del resto de canciones.
      if (view === 'playlist') {
        const idx = valid.indexOf(id);
        if (idx > 0) { valid.splice(idx, 1); valid.unshift(id); }
        playlistActiva = valid;
      } else {
        playlistActiva = playbackShuffle ? [id, ...shuffledIds(valid.filter(x=>x!==id))] : valid;
      }
      queueOriginal = [...playlistActiva];
      playbackOrigin = view === 'playlist' && p ? {type:i18n.t('tipoPlaylist'),name:p.nombre}
        : view === 'collection' ? {type:i18n.t('tipoColeccion'),name:collectionNames[lastCollection] || i18n.t('todasCanciones')}
        : view === 'album' ? {type:i18n.t('tipoAlbum'),name:albumAbierta}
        : {type:i18n.t('tipoBiblioteca'),name:view==='home' && tab==='all' ? i18n.t('tipoTodos') : i18n.t('todasCanciones')};
      await reproducirLocal(s, token);
      if (token !== playbackToken) return;
      recientesIds = recientesIds.filter(x => x !== id);
      recientesIds.unshift(id); if (recientesIds.length > 5) recientesIds.pop();
      render();
    } catch (err) {
      console.error("[Auralis] start() falló:", err);
    }
  }
  function skip(delta, automatic = false) {
    try {
      if (!currentTrack) return;
      // Si no hay cola de reproducción (reproducción individual de canción en lista negra),
      // no seguir con otra canción al terminar.
      if (!playlistActiva) return;
      const lista = queueTracks(); if (!lista.length) return;
      const i = lista.findIndex(t => t.id === currentTrack.id);
      if (repeatMode === 'one' && automatic) {
        // Repetición individual solo al terminar automáticamente: misma canción desde 0
        el.audioPlayer.currentTime = 0;
        el.audioPlayer.play().then(()=>{isPlaying=true; updateMini(); iniciarReloj();}).catch(()=>i18n.t('noSePudoReproducir'));
        return;
      }
      const target = i < 0 ? (delta > 0 ? 0 : lista.length-1) : i+delta;
      if (repeatMode === 'off' && target >= lista.length) {
        // Fin de la cola sin repetición: detener realmente, no simular pausa con audio encendido
        detenerAudio();
        return;
      }
      if (repeatMode === 'off' && target < 0) {
        // No hay canción anterior en modo sin repetición: quedarse en la actual
        return;
      }
      const next = lista[(target+lista.length)%lista.length];
      if (next) reproducirLocal(next);
    } catch (err) {
      console.error("[Auralis] skip() falló:", err);
    }
  }
  function togglePlaybackShuffle() {
    if (!currentTrack) return;
    // Si no hay cola (reproducción individual de canción en lista negra), no hacer nada
    if (!queueOriginal) return;
    playbackShuffle = !playbackShuffle;
    const ids = queueOriginal.filter(x=>getSong(x));
    playlistActiva = playbackShuffle ? [currentTrack.id,...shuffledIds(ids.filter(x=>x!==currentTrack.id))] : [...ids];
    precargarSiguiente(); updateNowControls();
    // Sincronizar el estado de shuffle con el servicio nativo para la notificación
    if (window.AuralisAudioService) {
      window.AuralisAudioService.setShuffleState(playbackShuffle);
    }
  }
  function openQueue() {
    const lista = queueTracks();
    const i=lista.findIndex(s=>s.id===currentTrack?.id);
    const next=lista.slice(i+1);
    openSheet(i18n.t('colaReproduccion'), (currentTrack ? `<p class="meta">${i18n.t('ahora', {nombre: esc(currentTrack.nombre)})}</p>` : '') +
      (next.length ? next.map(s=>sheetItem('queue',s.nombre,`data-queue-track="${s.id}"`)).join('') : '<p class="empty">' + i18n.t('noHayMasCancionesCola') + '</p>'));
  }

  function toggle() {
    console.log("[AuralisMedia] toggle() llamado, isPlaying=", isPlaying);
    mediaControl("TOGGLE");
  }

  // Obtener Blob del archivo de audio desde IndexedDB o desde el almacenamiento privado de la app
  async function obtenerBlobCancion(id) {
    const reg = await obtenerRegistroCancion(id);
    if (!reg) return null;

    // Si ya tenemos el objeto archivo guardado (formato antiguo), usarlo directamente
    if (reg.archivo) {
      if (reg.archivo instanceof Blob) return reg.archivo;
      if (typeof reg.archivo === "string" && reg.archivo.startsWith("blob:")) return reg.archivo;
    }

    // Si hay una URI al almacenamiento privado de la app (archivos subidos por el usuario),
    // leer desde ahí con el plugin Filesystem.
    const archivoUri = reg.archivoUri;
    if (archivoUri && window.Capacitor?.Plugins?.Filesystem) {
      try {
        return await leerAudioDesdeFilesystem(archivoUri);
      } catch (e) {
        console.error("Error leyendo audio desde filesystem:", e);
        return null;
      }
    }

    // Si hay un URI SAF/MediaStore del teléfono (escaneo automático), leerlo directamente
    // con fetch + convertFileSrc, sin copiar al almacenamiento privado.
    const safUri = reg._safUri;
    if (safUri && window.Capacitor?.convertFileSrc) {
      try {
        const fetchUri = window.Capacitor.convertFileSrc(safUri);
        const resp = await fetch(fetchUri);
        if (!resp.ok) return null;
        return await resp.blob();
      } catch (e) {
        console.error("Error leyendo audio desde URI SAF:", e);
        return null;
      }
    }

    return null;
  }

  // Lee un archivo de audio desde el almacenamiento privado de la app y devuelve un Blob
  async function leerAudioDesdeFilesystem(uri) {
    const Filesystem = window.Capacitor.Plugins.Filesystem;
    // El URI llega como file:///ruta/absoluta/audio.mp3; solo necesitamos el nombre
    // del archivo, ya que se lee desde el directorio Data de la app.
    let nombre = uri;
    if (uri.startsWith("file://")) {
      nombre = uri.replace("file://", "");
    }
    nombre = nombre.split("/").pop();
    const content = await Filesystem.readAsBase64({
      path: nombre,
      directory: FilesystemDirectory.Data
    });
    const u8arr = Uint8Array.from(atob(content.data), c => c.charCodeAt(0));
    const ext = nombre.split(".").pop().toLowerCase();
    const mimeMap = { mp3: "audio/mpeg", flac: "audio/flac", wav: "audio/wav", ogg: "audio/ogg", m4a: "audio/mp4", aac: "audio/aac" };
    return new Blob([u8arr], { type: mimeMap[ext] || "audio/mpeg" });
  }

  // Escribe un archivo de audio al almacenamiento privado de la app y devuelve su URI
  async function escribirAudioAFilesystem(file) {
    const Filesystem = window.Capacitor.Plugins.Filesystem;
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    // Base64 por chunks para evitar concatenación de strings O(n²) en archivos de audio grandes
    let base64 = "";
    const chunkSize = 8192;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      base64 += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    base64 = btoa(base64);

    const extension = file.name.split(".").pop() || "mp3";
    const fileName = `audio_${Date.now()}_${Math.floor(Math.random() * 10000)}.${extension}`;

    const result = await Filesystem.writeFile({
      path: fileName,
      data: base64,
      directory: FilesystemDirectory.Data,
      encoding: FilesystemEncoding.UTF8
    });
    return result.uri;
  }

  // Obtiene el registro completo de una canción desde IndexedDB por id
  async function obtenerRegistroCancion(id) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction("canciones", "readonly");
      const req = tx.objectStore("canciones").get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  // Decide cómo guardar el archivo de audio de una canción:
  // en Capacitor escribe al almacenamiento privado y guarda solo el URI (sin almacenar el Blob en IndexedDB);
  // fuera de Capacitor (navegador/desktop) conserva el objeto File para compatibilidad.
  async function prepararArchivoParaGuardar(file) {
    if (window.Capacitor?.Plugins?.Filesystem) {
      const uri = await escribirAudioAFilesystem(file);
      return { archivoUri: uri };
    }
    return { archivo: file };
  }

  // Obtener la portada de una canción como base64 para enviarla al servicio de notificación
  async function obtenerPortadaBase64(cancion) {
    try {
      const portadaUrl = cancion && cancion.portadaUrl ? cancion.portadaUrl : null;
      if (!portadaUrl) return null;

      // Si ya es una data URL, devolver la parte base64 directamente
      if (portadaUrl.startsWith("data:")) {
        const comma = portadaUrl.indexOf(",");
        if (comma >= 0) return portadaUrl.substring(comma + 1);
        return null;
      }

      // Si es un Blob directo (nuevo formato), convertir a base64
      if (portadaUrl instanceof Blob) {
        return await blobToBase64(portadaUrl);
      }

      // Si es un object URL (blob:...), intentar leerlo como blob y convertir a base64
      if (portadaUrl.startsWith("blob:")) {
        const resp = await fetch(portadaUrl);
        if (!resp.ok) return null;
        const blob = await resp.blob();
        return await blobToBase64(blob);
      }

      // Otras URLs (http/https): no se pueden descargar fácilmente desde JS por CORS
      return null;
    } catch (e) {
      console.warn("Auralis: no se pudo leer la portada", e);
      return null;
    }
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        const dataUrl = reader.result || "";
        const comma = dataUrl.indexOf(",");
        resolve(comma >= 0 ? dataUrl.substring(comma + 1) : null);
      };
      reader.onerror = () => reject(reader.error);
    });
  }

  async function reproducirLocal(cancion, tokenExterno) {
    if (!dbLista) { toast(i18n.t('dbNoLista')); return; }
    const token = tokenExterno || ++playbackToken;

    // Obtener Blob desde IndexedDB si no está en caché (sin tocar el reproductor aún).
    // Esto permite que un cambio rápido de canción cante esta llamada antes de modificar el estado global.
    const cached = audioUrlPreload && Number(el.audioPreload.dataset.cancionId) === cancion.id;
    let blob = cached ? null : await obtenerBlobCancion(cancion.id);

    // Si otro reproducirLocal comenzó mientras esperábamos el blob, abortar antes de tocar el audio player.
    if (token !== playbackToken) return;

    if (!cached && !blob) { toast(i18n.t('audioNoEncontrado')); return; }
    const url = cached ? audioUrlPreload : URL.createObjectURL(blob);
    if (cached) audioUrlPreload = null;
    clearPreload();

    // Ahora somos la llamada activa: modificar el estado del reproductor de forma segura.
    isPlaying = false;
    el.audioPlayer.pause();
    cancelarReloj();
    if (audioUrlActual) { URL.revokeObjectURL(audioUrlActual); audioUrlActual = null; }
    audioUrlActual = url;
    el.audioPlayer.src = url;

    el.audioPlayer.onloadedmetadata = () => {
      if (window.AuralisMediaSession && el.audioPlayer.duration) {
        window.AuralisMediaSession.updatePosition(0, Math.floor(el.audioPlayer.duration * 1000));
      }
    };
    el.audioPlayer.onpause = () => {
      if (isPlaying) {
        isPlaying = false;
        updateMini();
        // Sincronizar la posición real con el servicio antes de pausar, para que el
        // contador no se reinicie al reanudar ni se quede en 0.
        if (window.AuralisMediaSession) {
          const dur = el.audioPlayer.duration || currentTrack?.duracion || 0;
          window.AuralisMediaSession.updatePosition(Math.floor(el.audioPlayer.currentTime * 1000), Math.floor(dur * 1000));
          const isFavPause = esCancionFavorita(currentTrack);
          window.AuralisMediaSession.updateMetadata(currentTrack?.nombre || "", currentTrack?.artista || "", currentTrack?.album || "", "", currentTrack?.id || "", false, isFavPause);
        }
        if (window.AuralisAudioService) {
          const isFavPause = esCancionFavorita(currentTrack);
          window.AuralisAudioService.updateAudioServiceMetadata(currentTrack?.nombre || "", currentTrack?.artista || "", currentTrack?.album || "", currentTrack?.portadaUrl || "", currentTrack?.id || "", false, isFavPause);
          window.AuralisAudioService.setIsPlaying(false);
        }
      }
    };
    el.audioPlayer.onplay = async () => {
      if (!isPlaying) {
        isPlaying = true;
        updateMini();
        iniciarReloj();
        if (window.AuralisMediaSession) {
          const isFavPlay = esCancionFavorita(cancion);
          window.AuralisMediaSession.updateMetadata(cancion.nombre, cancion.artista, cancion.album || "", cancion.portadaUrl || "", cancion.id, true, isFavPlay);
        }
        if (window.AuralisAudioService) {
          window.AuralisAudioService.setIsPlaying(true);
          // Sincronizar el servicio con la posición real del <audio> tras un breve
          // delay, para que el navegador ya haya actualizado currentTime. Así el
          // timer y la barra arrancan con el tiempo correcto sin parpadear a 0.
          setTimeout(() => {
            if (window.AuralisMediaSession) {
              const dur = el.audioPlayer.duration || currentTrack?.duracion || 0;
              window.AuralisMediaSession.updatePosition(Math.floor(el.audioPlayer.currentTime * 1000), Math.floor(dur * 1000));
            }
          }, 150);
          // Enviar portada DESPUÉS de que el servicio confirme reproducción,
          // para que la notificación se reconstruya con isPlaying = true y no quede en estado inconsistente.
          try {
            const portadaB64 = await obtenerPortadaBase64(cancion);
            window.AuralisAudioService.updateAudioServiceAlbumArt(portadaB64);
          } catch (e) {
            console.warn("Auralis: no se pudo enviar la portada al servicio", e);
          }
        }
      }
    };

    currentTrack = cancion;
    // Iniciar el servicio de audio en primer plano para la canción nueva (reset de posición).
    // MainActivity registra AuralisAudioService y AuralisMediaSession de forma síncrona
    // en onCreate(), por lo que están disponibles desde la primera carga del WebView.
    if (window.AuralisAudioService) {
      const esFavStart = esCancionFavorita(cancion);
      window.AuralisAudioService.startAudioService(cancion.nombre, cancion.artista, cancion.album || "", cancion.portadaUrl || "", cancion.id, true, esFavStart);
    } else {
      logDebug("REPRODUCIR", "AuralisAudioService no disponible, no se iniciará servicio de notificación");
    }
    // Sincronizar el estado de favorito con el servicio para el ícono del corazón en la notificación
    if (window.AuralisAudioService && currentUser) {
      const esFavorito = esCancionFavorita(cancion);
      window.AuralisAudioService.setFavoriteState(cancion.id, esFavorito);
    }
    if (view === "now") renderNow();
    try {
      await el.audioPlayer.play();
      if (token !== playbackToken) return;
      isPlaying = true;
      updateMini();
      if (window.AuralisMediaSession) {
        const isFavResume = esCancionFavorita(cancion);
        window.AuralisMediaSession.updateMetadata(cancion.nombre, cancion.artista, cancion.album || "", cancion.portadaUrl || "", cancion.id, true, isFavResume);
      }
      await registrarReproduccion(cancion.id);
      if (token !== playbackToken) return;
      iniciarReloj();
      precargarSiguiente();
      updateNowControls();
    } catch (err) {
      if (token !== playbackToken) return;
      console.warn("Auralis: no se pudo reproducir", err);
      toast(i18n.t('noSePudoReproducir'));
      isPlaying = false;
      updateMini();
    }
  }

  function clearPreload() {
    el.audioPreload.removeAttribute('src');
    delete el.audioPreload.dataset.cancionId;
    if (audioUrlPreload) URL.revokeObjectURL(audioUrlPreload);
    audioUrlPreload=null;
  }
  function precargarSiguiente() {
    if (!currentTrack) return;
    if (!playlistActiva) { clearPreload(); return; }
    const lista = queueTracks();
    const idx = lista.findIndex(t => t.id === currentTrack.id);
    const sig = repeatMode==='off' && idx===lista.length-1 ? null : lista[(idx+1)%lista.length];
    if (!sig || sig.id===currentTrack.id || repeatMode==='one') { clearPreload(); return; }
    if (audioUrlPreload && Number(el.audioPreload.dataset.cancionId)===sig.id) return;
    clearPreload();
    obtenerBlobCancion(sig.id).then(blob => {
      if (!blob) return;
      audioUrlPreload = URL.createObjectURL(blob);
      el.audioPreload.src = audioUrlPreload;
      el.audioPreload.dataset.cancionId = sig.id;
    }).catch((e) => { logDebug("PRELOAD", "Error pre-cargando siguiente cancion: " + String(e)); });
  }

  function iniciarReloj() {
    cancelarReloj();
    let ticks = 0;
    const tick = () => {
      if (!isPlaying) return;
      const dur = el.audioPlayer.duration || currentTrack?.duracion || 0;
      // Usar la posición del servicio de primer plano cuando esté disponible, para reflejar
      // el tiempo real incluso si el <audio> del navegador aún no ha actualizado currentTime
      let current = el.audioPlayer.currentTime;
      if (window.AuralisAudioService && typeof window.AuralisAudioService.getAudioServicePosition === 'function') {
        const svcPosMs = window.AuralisAudioService.getAudioServicePosition();
        if (svcPosMs > 0) current = svcPosMs / 1000;
      }
      const pct = dur ? (current / dur * 100) : 0;
      el.progress.style.width = pct + "%";
      updateNowProgress();
      // Sincronizar la posición con MediaSession cada ~60 ticks del bucle de animación
      // para no saturar el puente JavaScript→Java en cada fotograma.
      ticks++;
      if (ticks >= 60 && window.AuralisMediaSession) {
        window.AuralisMediaSession.updatePosition(Math.floor(current * 1000), Math.floor(dur * 1000));
        ticks = 0;
      }
      animationFrame = requestAnimationFrame(tick);
    };
    animationFrame = requestAnimationFrame(tick);
  }

  function cancelarReloj() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  function detenerAudio() {
    if (audioUrlActual) { URL.revokeObjectURL(audioUrlActual); audioUrlActual = null; }
    el.audioPlayer.pause();
    isPlaying = false;
    currentTrack = null;
    playlistActiva = null;
    queueOriginal = [];
    clearPreload();
    if (window.AuralisMediaSession) {
      window.AuralisMediaSession.updateMetadata("", "", "", "", "", false, false);
      logDebug("STOP", "AuralisMediaSession.updateMetadata vaciada");
    }
    if (window.AuralisAudioService) {
      logDebug("STOP", "llamando a stopAudioService");
      window.AuralisAudioService.stopAudioService();
      logDebug("STOP", "stopAudioService ejecutado");
    }
    updateMini();
  }

  function siguiente() { skip(1); }
  function anterior() { skip(-1); }

  async function registrarReproduccion(trackId) {
    if (!currentUser || !dbLista) return;
    return new Promise((resolve) => {
      const tx = db.transaction("reproducciones", "readwrite");
      const req = tx.objectStore("reproducciones").add({ usuarioId: currentUser.id, cancionId: trackId, fecha: Date.now() });
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
      tx.oncomplete = () => resolve();
    });
  }

  // ---------- Favoritos ----------
  async function obtenerPlaylistFavoritos() {
    if (!dbLista || !currentUser) return null;
    const tx = db.transaction("canciones", "readonly");
    const store = tx.objectStore("canciones");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existente = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(p => p.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    return existente.find(p => p.tipo === "playlist" && p.nombre === "Favoritos" && p.favoritos === true) || null;
  }

  async function toggleFavorito(trackId) {
    if (!dbLista || !currentUser) return;
    if (blacklistIds.has(trackId)) { toast(i18n.t('noSePuedeFavoritarListaNegra')); return; }
    const tx = db.transaction("favoritos", "readwrite");
    const store = tx.objectStore("favoritos");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existentes = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    const existente = existentes.find(f => f.cancionId === trackId);
    if (existente) {
      await new Promise((resolve) => {
        const req = store.delete(existente.id);
        req.onsuccess = resolve;
      });
      favoritosUsuario = favoritosUsuario.filter(f => !(f.usuarioId === currentUser.id && f.cancionId === trackId));
      actualizarFavoritosIds();
      // Quitar de la playlist persistente "Favoritos"
      const pfav = await obtenerPlaylistFavoritos();
      if (pfav && pfav.canciones) {
        await quitarCancionDePlaylist(pfav.id, trackId);
      }
    } else {
      await new Promise((resolve) => {
        const req = store.add({ usuarioId: currentUser.id, cancionId: trackId, fecha: Date.now() });
        req.onsuccess = resolve;
      });
      favoritosUsuario.push({ usuarioId: currentUser.id, cancionId: trackId });
      actualizarFavoritosIds();
      // Agregar a la playlist persistente "Favoritos"
      const pfav = await obtenerPlaylistFavoritos();
      if (pfav) {
        await agregarCancionPlaylist(pfav.id, trackId);
      }
    }
    updateMini();
    datosVersion++;
    await render();
    // Notificar al servicio nativo para que actualice el ícono del corazón en la notificación
    if (window.AuralisAudioService) {
      const ahoraFavorito = favoritosIds.has(trackId);
      window.AuralisAudioService.setFavoriteState(trackId, ahoraFavorito);
    }
  }

  // ---------- Lista negra ----------
  async function toggleBlacklist(trackId) {
    if (!dbLista || !currentUser) return;
    const tx = db.transaction("blacklist", "readwrite");
    const store = tx.objectStore("blacklist");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existentes = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    const existente = existentes.find(b => b.cancionId === trackId);
    if (existente) {
      // Quitar de la lista negra
      await new Promise((resolve) => {
        const req = store.delete(existente.id);
        req.onsuccess = resolve;
      });
      blacklistUsuario = blacklistUsuario.filter(b => !(b.usuarioId === currentUser.id && b.cancionId === trackId));
      actualizarBlacklistIds();
      toast(i18n.t('cancionQuitadaListaNegra'));
    } else {
      // Agregar a la lista negra
      await new Promise((resolve) => {
        const req = store.add({ usuarioId: currentUser.id, cancionId: trackId, fecha: Date.now() });
        req.onsuccess = resolve;
      });
      blacklistUsuario.push({ usuarioId: currentUser.id, cancionId: trackId });
      actualizarBlacklistIds();
      toast(i18n.t('cancionAgregadaListaNegra'));
    }
    datosVersion++;
    await render();
  }

  // ---------- Vista dedicada: Lista negra ----------

  function songRowBlacklist(s) {
    const isCurrent = currentTrack && currentTrack.id === s.id;
    const estaSeleccionado = seleccionados.has(s.id);
    const menuSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>`;
    const seleccionHtml = modoSeleccion
      ? `<button class="song-select ${estaSeleccionado ? 'activa' : ''}" data-song-select="${s.id}" aria-label="${estaSeleccionado ? i18n.t('quitarSeleccion') : i18n.t('seleccionar')}">${estaSeleccionado ? '✓' : '○'}</button>`
      : '';
    const nombreLargo = s.nombre && s.nombre.length > 25;
    const nombreHtml = nombreMarqueeHTML(s.nombre, isCurrent);
    const songInfoCls = nombreLargo ? 'song-info title-marquee-container' : 'song-info';
    const tags = tagsHTML(s.tags);
    return `<div class="song-row ${isCurrent ? 'current' : ''} ${estaSeleccionado ? 'seleccionada' : ''}" data-song-row="${s.id}">
      ${seleccionHtml}
      <button class="song-main" data-play="${s.id}" aria-label="${i18n.t('reproducirCancion', {nombre: esc(s.nombre)})}">
        ${coverHTML(s)}
        <span class="${songInfoCls}">
          ${nombreHtml}
          <span class="meta">${esc(s.artista)}${s.album ? i18n.t('separador') + esc(s.album) : ''}</span>
          ${tags}
        </span>
      </button>
      <button class="song-menu" data-more="${s.id}" aria-label="${i18n.t('opcionesCancion', {nombre: esc(s.nombre)})}">${menuSvg}</button>
    </div>`;
  }

  function songListHTMLBlacklist(items) {
    if (!items.length) return `<p class="empty">${i18n.t('listaNegraVacia')}</p>`;
    return `<div class="song-list">${items.map(s => songRowBlacklist(s)).join("")}</div>`;
  }

  function renderBlacklist() {
    const cancionesBL = obtenerCancionesBlacklistSync();
    el.screen.setAttribute("aria-label", i18n.t('listaNegra'));
    el.screen.innerHTML = `
      <div class="playlist-hero">
        <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:8px; padding-top:8px;">
          <svg viewBox="0 0 24 24" style="color:#E4572E;width:150px;height:150px;margin-bottom:4px;">
            <circle cx="12" cy="12" r="6" fill="none" stroke="#E4572E" stroke-width="2"/>
            <line x1="8" y1="8" x2="16" y2="16" stroke="#E4572E" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <h1 class="view-title" style="align-self:center">${i18n.t('listaNegra')}</h1>
          <p class="meta" style="align-self:center">${count(cancionesBL.length)} ${cancionesBL.length === 1 ? i18n.t('cancion') : i18n.t('canciones')}</p>
        </div>
      </div>
      <div id="results">${songListHTMLBlacklist(cancionesBL)}</div>
    `;
    const si = $("searchInput");
    if (si) si.remove();
  }

  function obtenerCancionesBlacklistSync() {
    if (!currentUser) return [];
    const cancionesBL = [];
    for (const b of blacklistUsuario) {
      if (b.usuarioId === currentUser.id) {
        const s = getSong(b.cancionId);
        if (s) cancionesBL.push(s);
      }
    }
    return cancionesBL;
  }

  async function togglePlaylistPin(playlistId) {
    if (!dbLista || !currentUser) return;
    const tx = db.transaction("favoritosPlaylists", "readwrite");
    const store = tx.objectStore("favoritosPlaylists");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existentes = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    const existente = existentes.find(f => f.playlistId === playlistId);
    if (existente) {
      await new Promise((resolve) => {
        const req = store.delete(existente.id);
        req.onsuccess = resolve;
      });
      favoritosPlaylistUsuario = favoritosPlaylistUsuario.filter(f => !(f.usuarioId === currentUser.id && f.playlistId === playlistId));
    } else {
      await new Promise((resolve) => {
        const req = store.add({ usuarioId: currentUser.id, playlistId: playlistId, fecha: Date.now() });
        req.onsuccess = resolve;
      });
      favoritosPlaylistUsuario.push({ usuarioId: currentUser.id, playlistId: playlistId });
    }
    updateMini();
    datosVersion++;
    await render();
  }

  // ---------- Subida / importación ----------
  async function subirCanciones() {
    if (!dbLista) return;
    const files = Array.from(el.inputArchivos.files);
    if (!files.length) return;
    const audioExtensions = /\.(mp3|flac|wav|ogg|m4a|aac)$/i;
    const audioFiles = files.filter(f =>
      f.type.startsWith("audio/") && audioExtensions.test(f.name)
    );
    let ok = 0, fail = 0;
    for (const file of audioFiles) {
      try {
        const datos = await construirDatosCancion(file);
        const archivoGuardado = await prepararArchivoParaGuardar(file);
        const tx = db.transaction("canciones", "readwrite");
        const store = tx.objectStore("canciones");
        await new Promise((resolve, reject) => {
          const req = store.add({
            nombre: datos.nombre,
            artista: datos.artista,
            album: datos.album,
            duracion: datos.duracion,
            ...archivoGuardado,
            fechaAgregado: Date.now(),
            tags: [],
            nota: "",
            ...(datos.portadaUrl ? { portadaUrl: datos.portadaUrl } : {}),
            _origen: "manual"
          });
          req.onsuccess = resolve;
          req.onerror = reject;
        });
        ok++;
      } catch (e) { fail++; console.warn("Import error:", e); }
    }
    invalidarCacheListarTodo();
    el.inputArchivos.value = "";
    await render();
    toast(i18n.t('cancionesAgregadasConFallos', {ok, fail}));
  }

  async function importarCarpetaMasiva() {
    if (!dbLista) return;
    const files = Array.from(el.inputCarpetaMasiva.files);
    if (!files.length) return;
    const audioExtensions = /\.(mp3|flac|wav|ogg|m4a|aac)$/i;
    const audioFiles = files.filter(f =>
      f.type.startsWith("audio/") && audioExtensions.test(f.name)
    );
    let ok = 0, fail = 0;
    actualizarBarraEscaneo(true, 0, i18n.t('importandoCanciones'));
    for (let i = 0; i < audioFiles.length; i++) {
      try {
        const datos = await construirDatosCancion(audioFiles[i]);
        const archivoGuardado = await prepararArchivoParaGuardar(audioFiles[i]);
        const tx = db.transaction("canciones", "readwrite");
        const store = tx.objectStore("canciones");
        await new Promise((resolve, reject) => {
          const req = store.add({
            nombre: datos.nombre,
            artista: datos.artista,
            album: datos.album,
            duracion: datos.duracion,
            ...archivoGuardado,
            fechaAgregado: Date.now(),
            tags: [],
            nota: "",
            ...(datos.portadaUrl ? { portadaUrl: datos.portadaUrl } : {}),
            _origen: "manual"
          });
          req.onsuccess = resolve;
          req.onerror = reject;
        });
        ok++;
      } catch (e) { fail++; console.warn("Import error:", e); }
      const pct = Math.round(((i + 1) / audioFiles.length) * 100);
      actualizarBarraEscaneo(true, pct, i18n.t('importandoProgreso', {i: i + 1, total: audioFiles.length}));
    }
    invalidarCacheListarTodo();
    el.inputCarpetaMasiva.value = "";
    await render();
    actualizarBarraEscaneo(false);
    toast(i18n.t('cancionesImportadasConFallos', {ok, fail}));
  }

  async function obtenerDuracion(blob) {
    return new Promise((resolve) => {
      const audio = new Audio();
      const url = URL.createObjectURL(blob);
      let resuelto = false;
      const resolver = (dur) => { if (!resuelto) { resuelto = true; URL.revokeObjectURL(url); resolve(dur); } };
      audio.onloadedmetadata = () => resolver(Math.floor(audio.duration) || 0);
      audio.onerror = () => resolver(0);
      audio.src = url;
      setTimeout(() => resolver(0), 10000);
    });
  }

  // Leer metadatos ID3 (título, artista, álbum, portada) de un archivo de audio
  async function leerMetadatosArchivo(file) {
    return new Promise((resolve) => {
      if (!window.jsmediatags) {
        resolve(null);
        return;
      }
      window.jsmediatags.read(file, {
        onSuccess: (tag) => {
          resolve(tag.tags || {});
        },
        onError: () => {
          resolve(null);
        }
      });
    });
  }

  // Convierte el picture embebido de ID3 a un data URL
  function pictureToDataUrl(picture) {
    try {
      const bytes = picture.data;
      let binary = "";
      const len = bytes.byteLength || bytes.length;
      for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
      return `data:${picture.format || "image/jpeg"};base64,` + btoa(binary);
    } catch { return null; }
  }

  // Convierte los bytes crudos de una portada embebida en un Blob directo (sin pasar por base64 string).
  function pictureToBlob(picture) {
    try {
      const bytes = picture.data;
      const mime = picture.format || "image/jpeg";
      return new Blob([bytes], { type: mime });
    } catch { return null; }
  }

  // Redimensiona una imagen data URL a un ancho/alto máximo, devolviendo un nuevo data URL JPEG.
  // Si la imagen ya es igual o menor que maxDimension, se devuelve tal cual para evitar reprocesar.
  // Redimensiona una imagen Blob a un ancho/alto máximo, devolviendo un nuevo Blob JPEG.
  // Si la imagen ya es igual o menor que maxDimension, se devuelve tal cual.
  async function redimensionarBlob(blob, maxDimension = 400) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(blob);
      img.onload = () => {
        URL.revokeObjectURL(url);
        if (img.width <= maxDimension && img.height <= maxDimension) {
          resolve(blob);
          return;
        }
        const canvas = document.createElement("canvas");
        let ancho = img.width;
        let alto = img.height;
        if (ancho > alto) {
          alto = Math.round((alto * maxDimension) / ancho);
          ancho = maxDimension;
        } else if (alto > ancho) {
          ancho = Math.round((ancho * maxDimension) / alto);
          alto = maxDimension;
        } else {
          ancho = maxDimension;
          alto = maxDimension;
        }
        canvas.width = ancho;
        canvas.height = alto;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, ancho, alto);
        canvas.toBlob((resultado) => {
          resolve(resultado || blob);
        }, "image/jpeg", 0.85);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("No se pudo cargar la imagen"));
      };
      img.src = url;
    });
  }

  // ---------- Gestión de object URLs para portadas ----------
  // data:, blob: y URLs normales se devuelven tal cual; el navegador las cachea internamente.
  // Los Blobs se convierten a object URL y se cachean por clave para no crear
  // duplicados en cada render. Se revocan al cambiar de vista y al descargar la página.
  const portadaUrlCache = new Map();

  function obtenerUrlConCache(valor, clave) {
    if (!valor) return null;

    if (typeof valor === "string") {
      // data:, blob: y URLs normales: devolver tal cual, sin createObjectURL.
      return valor;
    }

    if (valor instanceof Blob) {
      const cached = portadaUrlCache.get(clave);
      if (cached) return cached;
      const url = URL.createObjectURL(valor);
      portadaUrlCache.set(clave, url);
      return url;
    }

    return null;
  }

  function revocarPortadasCache() {
    for (const [, url] of portadaUrlCache) {
      try { URL.revokeObjectURL(url); } catch { /* ignorar */ }
    }
    portadaUrlCache.clear();
  }

  // Construye los datos de canción a partir de un archivo de audio
  async function construirDatosCancion(file) {
    const dur = await obtenerDuracion(file);
    if (!dur || dur <= 0) throw new Error("No es un archivo de audio válido");
    const meta = await leerMetadatosArchivo(file) || {};
    let portadaUrl = null;
    if (meta.picture) {
      const blob = pictureToBlob(meta.picture);
      if (blob) portadaUrl = await redimensionarBlob(blob, 400);
    }
    return {
      nombre: meta.title ? meta.title : file.name.replace(/\.[^/.]+$/, ""),
      artista: meta.artist ? meta.artist : i18n.t('artistaDesconocido'),
      album: meta.album || null,
      duracion: dur,
      portadaUrl
    };
  }

  // ---------- Playlist persistente "Favoritos" (no se puede borrar) ----------
  async function ensureFavoritosPlaylist() {
    if (!dbLista || !currentUser) return;
    const tx = db.transaction("canciones", "readonly");
    const store = tx.objectStore("canciones");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existente = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(p => p.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    const fav = existente.find(p => p.tipo === "playlist" && p.nombre === "Favoritos" && p.favoritos === true);
    if (fav) return;
    const txw = db.transaction("canciones", "readwrite");
    const storew = txw.objectStore("canciones");
    await new Promise((resolve) => {
      const req = storew.add({ nombre: "Favoritos", tipo: "playlist", canciones: [], fechaCreacion: Date.now(), usuarioId: currentUser.id, favoritos: true, ordenConfig: { sortKey: null, sortInverted: false, shuffle: false } });
      req.onsuccess = resolve;
    });
  }

  async function playlistNombreExistente(nombre, excluirId) {
    if (!dbLista || !currentUser) return false;
    const tx = db.transaction("canciones", "readonly");
    const store = tx.objectStore("canciones");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existente = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(p => p.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    return existente.some(p => p.tipo === "playlist" && p.nombre === nombre.trim() && p.id !== excluirId);
  }

  async function crearPlaylist(nombre, tags = [], nota = "") {
    if (!dbLista || !currentUser || !nombre.trim()) { toast(i18n.t('escribeNombre')); return; }
    if (nombre.trim() === "Favoritos") { toast(i18n.t('playlistNoPuedeLlamarseFavoritos')); return; }
    if (await playlistNombreExistente(nombre)) { toast(i18n.t('playlistYaExiste')); return; }
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    await new Promise((resolve) => {
      const req = store.add({ nombre: nombre.trim(), tipo: "playlist", canciones: [], fechaCreacion: Date.now(), usuarioId: currentUser.id, tags: tags || [], nota: nota.length > 64 ? nota.slice(0, 64) : nota, ordenConfig: { sortKey: null, sortInverted: false, shuffle: false } });
      req.onsuccess = resolve;
    });
    invalidarCacheListarTodo();
    datosVersion++;
    await render();
    toast(i18n.t('playlistCreada', {nombre: nombre.trim()}));
    crearPlaylistNombre = nombre.trim();
    el.modalTagsInput.value = "";
    el.modalTagsInput.focus();
    el.modalTagsCrearPlaylist.classList.add("open");
  }

  async function crearPlaylistConTags(nombre, tags = [], nota = "") {
    if (!dbLista || !currentUser || !nombre.trim()) { toast(i18n.t('escribeNombre')); return; }
    if (nombre.trim() === "Favoritos") { toast(i18n.t('playlistNoPuedeLlamarseFavoritos')); return; }
    if (await playlistNombreExistente(nombre)) { toast(i18n.t('playlistYaExiste')); return; }
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    await new Promise((resolve) => {
      const req = store.add({ nombre: nombre.trim(), tipo: "playlist", canciones: [], fechaCreacion: Date.now(), usuarioId: currentUser.id, tags, nota: nota.length > 64 ? nota.slice(0, 64) : nota, ordenConfig: { sortKey: null, sortInverted: false, shuffle: false } });
      req.onsuccess = resolve;
    });
    invalidarCacheListarTodo();
    datosVersion++;
    await render();
    toast(i18n.t('playlistCreada', {nombre: nombre.trim()}));
  }

  /** Guarda la configuración de orden de una playlist específica en IndexedDB (persistente por playlist). */
  async function guardarOrdenConfig(playlistId, config) {
    if (!dbLista || !playlistId) return;
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const registro = await new Promise((resolve, reject) => {
      const req = store.get(playlistId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (!registro || registro.tipo !== "playlist") return;
    registro.ordenConfig = config;
    await new Promise((resolve, reject) => {
      const req = store.put(registro);
      req.onsuccess = resolve;
      req.onerror = () => reject(req.error);
    });
    invalidarCacheListarTodo();
    datosVersion++;
  }

  async function albumNombreExistente(nombre) {
    if (!dbLista || !currentUser) return false;
    const tx = db.transaction("canciones", "readonly");
    const store = tx.objectStore("canciones");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existente = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(p => p.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    return existente.some(p => p.tipo === "album" && p.nombre === nombre.trim());
  }

  async function crearAlbum(nombre, tags = [], nota = "") {
    if (!dbLista || !currentUser || !nombre.trim()) { toast(i18n.t('escribeNombre')); return; }
    if (await albumNombreExistente(nombre)) { toast(i18n.t('albumYaExiste')); return; }
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    await new Promise((resolve) => {
      const req = store.add({ nombre: nombre.trim(), tipo: "album", canciones: [], tags, portadaUrl: null, nota: nota.length > 64 ? nota.slice(0, 64) : nota, fechaCreacion: Date.now() });
      req.onsuccess = resolve;
    });
    invalidarCacheListarTodo();
    datosVersion++;
    await render();
    toast(i18n.t('albumCreado', {nombre: nombre.trim()}));
  }

  async function editarAlbum(id, nombre, tags = [], nota = "") {
    if (!dbLista || !currentUser || !nombre.trim()) { toast(i18n.t('escribeNombre')); return; }
    const nombreAnterior = albumAbierta; // nombre del álbum actualmente abierto (si aplica)
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const existente = await new Promise((resolve, reject) => {
      const req = store.get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = reject;
    });
    if (!existente || existente.tipo !== "album") { toast(i18n.t('albumNoEncontrado')); return; }
    existente.nombre = nombre.trim();
    existente.tags = tags;
    existente.nota = nota.length > 64 ? nota.slice(0, 64) : nota;
    await new Promise((resolve, reject) => {
      const req = store.put(existente);
      req.onsuccess = resolve;
      req.onerror = reject;
    });
    // Si el álbum editado está abierto, apuntar al nuevo nombre para que la vista se refresque
    if (albumAbierta === nombreAnterior) albumAbierta = nombre.trim();
    invalidarCacheListarTodo();
    datosVersion++;
    await render();
    toast(i18n.t('albumActualizado', {nombre: nombre.trim()}));
  }

  async function agregarCancionPlaylist(playlistId, cancionId) {
    if (!dbLista || !currentUser) return;
    if (blacklistIds.has(cancionId)) { toast(i18n.t('noSePuedeAgregarPlaylistListaNegra')); return; }
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const p = await new Promise((resolve) => {
      const req = store.get(playlistId);
      req.onsuccess = () => resolve(req.result);
    });
    // Verificar que la playlist pertenece al usuario actual
    if (!p || p.tipo !== "playlist" || p.usuarioId !== currentUser.id) return;
    if (!p.canciones) p.canciones = [];
    if (!p.canciones.includes(cancionId)) {
      p.canciones.push(cancionId);
      await new Promise((resolve, reject) => {
        const req = store.put(p);
        req.onsuccess = resolve;
        req.onerror = reject;
      });
      invalidarCacheListarTodo();
    }
  }

  async function quitarCancionDePlaylist(playlistId, cancionId) {
    if (!dbLista || !currentUser) return;
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const p = await new Promise((resolve) => {
      const req = store.get(playlistId);
      req.onsuccess = () => resolve(req.result);
    });
    // Verificar que la playlist pertenece al usuario actual
    if (p && p.canciones && p.usuarioId === currentUser.id) {
      p.canciones = p.canciones.filter(id => id !== cancionId);
      await new Promise((resolve, reject) => {
        const req = store.put(p);
        req.onsuccess = resolve;
        req.onerror = reject;
      });
      invalidarCacheListarTodo();
      toast(i18n.t('cancionQuitadaPlaylist'));
    }
  }

  async function quitarCancionesDePlaylistMasivo(playlistId) {
    if (!dbLista || !currentUser || !playlistId) return;
    const ids = [...seleccionados].filter(id => !isNaN(id));
    if (!ids.length) return;
    const tx = db.transaction("canciones", "readwrite");
    const store = tx.objectStore("canciones");
    const p = await new Promise((resolve) => {
      const req = store.get(playlistId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    if (p && p.canciones && p.usuarioId === currentUser.id) {
      p.canciones = p.canciones.filter(id => !ids.includes(id));
      await new Promise((resolve, reject) => {
        const req = store.put(p);
        req.onsuccess = resolve;
        req.onerror = reject;
      });
      invalidarCacheListarTodo();
      seleccionados.clear();
      render();
      toast(i18n.t('cancionesEliminadas'));
    }
  }

  // ---------- Bottom Sheet ----------
  let sheetFocusEl = null;
  function openSheet(title, html) {
    el.sheetTitle.textContent = title;
    el.sheetContent.innerHTML = html;
    // Forzar reflow para que el navegador registre el estado inicial antes de agregar .open
    sheetFocusEl = document.activeElement;
    void el.dialog.offsetHeight;
    el.dialog.classList.add("open");
    el.sheetContent.scrollTop = 0;
    el.sheetContent.querySelectorAll('img.menu-glyph').forEach(img=>{
      const fallback=()=>{ if (img.isConnected) img.outerHTML=playerIcon(img.dataset.fallback || 'more'); };
      img.addEventListener('error', fallback, {once:true});
      if (img.complete && !img.naturalWidth) fallback();
    });
    el.closeSheet.focus({preventScroll:true});
  }
  function closeSheet() {
    el.dialog.classList.remove("open");
    setTimeout(() => {
      if (sheetFocusEl?.isConnected) sheetFocusEl.focus();
    }, 150);
  }

  function cerrarContextMenu() {
    el.contextMenu.classList.remove("open");
  }

  function mostrarPerfilUsuario() {
    if (!currentUser) return;
    const totalCanciones = canciones.length;
    const totalPlaylists = playlists.length;
    const totalFavoritos = favoritosUsuario.filter(f => f.usuarioId === currentUser.id).length;

    // Más escuchada (por reproducciones)
    const popular = collection("popular");
    const masEscuchada = popular[0] || null;

    // Playlist más reproducida (por cantidad de canciones)
    const playlistMasGrande = [...playlists].sort((a,b) => (b.canciones||[]).length - (a.canciones||[]).length)[0] || null;

    const avatarHTML = currentUser.avatar
      ? `<img src="${esc(currentUser.avatar)}" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;">`
      : `<div class="avatar" style="width:64px;height:64px;font-size:32px;">${esc(currentUser.nombre.charAt(0).toUpperCase())}</div>`;

    const html = `
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px;">
        ${avatarHTML}
        <div>
          <h3 style="font-size:22px;font-weight:800;margin:0;">${esc(currentUser.nombre)}</h3>
          <p style="color:var(--fg-muted);font-size:14px;margin:4px 0 0;">${i18n.t('miPerfil')}</p>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
        <div style="background:var(--surface-lift);border-radius:12px;padding:16px;">
          <p style="font-size:13px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('canciones')}</p>
          <p style="font-size:28px;font-weight:800;margin:0;">${totalCanciones}</p>
        </div>
        <div style="background:var(--surface-lift);border-radius:12px;padding:16px;">
          <p style="font-size:13px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('playlists')}</p>
          <p style="font-size:28px;font-weight:800;margin:0;">${totalPlaylists}</p>
        </div>
        <div style="background:var(--surface-lift);border-radius:12px;padding:16px;">
          <p style="font-size:13px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('favoritos')}</p>
          <p style="font-size:28px;font-weight:800;margin:0;">${totalFavoritos}</p>
        </div>
        <div style="background:var(--surface-lift);border-radius:12px;padding:16px;">
          <p style="font-size:13px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('reproducciones')}</p>
          <p style="font-size:28px;font-weight:800;margin:0;">${window.reproduccionesUsuario ? window.reproduccionesUsuario.length : 0}</p>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:16px;">
        <p style="font-size:14px;font-weight:700;color:var(--fg);margin:0 0 12px;">${i18n.t('datosDestacados')}</p>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" style="color:var(--accent);flex:none;"><path d="M9 18V5l12-2v13" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="18" cy="16" r="3" fill="currentColor"/></svg>
            <div style="min-width:0;">
              <p style="font-size:12px;color:var(--fg-muted);margin:0;">${i18n.t('cancionMasEscuchada')}</p>
              <p style="font-size:15px;font-weight:600;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${masEscuchada ? esc(masEscuchada.nombre) + i18n.t('separador') + esc(masEscuchada.artista || i18n.t('desconocida')) : i18n.t('aunNoHayDatos')}</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" style="color:var(--accent);flex:none;"><path d="M3 5h14M3 9h14M3 13h14M3 17h8" stroke="currentColor" stroke-width="2" fill="none"/></svg>
            <div style="min-width:0;">
              <p style="font-size:12px;color:var(--fg-muted);margin:0;">${i18n.t('playlistMasCanciones')}</p>
              <p style="font-size:15px;font-weight:600;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${playlistMasGrande ? esc(playlistMasGrande.nombre) + " (" + (playlistMasGrande.canciones||[]).length + ")" : i18n.t('aunNoHayPlaylists')}</p>
            </div>
          </div>
        </div>
      </div>
    `;
    openSheet(i18n.t('perfil'), html);
  }

  function mostrarEstadisticas() {
    if (!currentUser) return;

    // Días fijos (Lun a Dom), el índice 0 = Lunes, 6 = Domingo
    const nombresDias = [i18n.t('lun'), i18n.t('mar'), i18n.t('mie'), i18n.t('jue'), i18n.t('vie'), i18n.t('sab'), i18n.t('dom')];
    const ahora = new Date();
    const diaSemanaHoy = ahora.getDay(); // 0=Dom, 1=Lun, ..., 6=Sáb
    // Convertir a índice 0=Lun...6=Dom
    const indiceHoy = diaSemanaHoy === 0 ? 6 : diaSemanaHoy - 1;

    // Crear array de 7 días: hoy está en la posición correcta, los anteriores van hacia la izquierda
    const dias = [];
    const datosPorDia = {};

    for (let i = 6; i >= 0; i--) {
      // i=6 es hace 6 días (el más a la izquierda), i=0 es hoy (el más a la derecha)
      const fecha = new Date(ahora);
      fecha.setDate(fecha.getDate() - i);
      const key = fecha.toISOString().split('T')[0]; // YYYY-MM-DD
      // Etiqueta fija según día de la semana
      const diaIdx = (indiceHoy - i + 7) % 7;
      const label = nombresDias[diaIdx];
      dias.push({ key, label });
      datosPorDia[key] = 0;
    }

    // Contar reproducciones por día
    for (const rep of (window.reproduccionesUsuario || [])) {
      const fecha = new Date(rep.fecha);
      const key = fecha.toISOString().split('T')[0];
      if (datosPorDia.hasOwnProperty(key)) {
        datosPorDia[key]++;
      }
    }

    const valores = dias.map(d => datosPorDia[d.key]);
    const maxValor = Math.max(...valores, 1);

    // Generar SVG de barras
    const ancho = 300;
    const alto = 160;
    const padding = 20;
    const anchoBarra = (ancho - padding * 2) / dias.length * 0.6;
    const espacio = (ancho - padding * 2) / dias.length;

    const barras = dias.map((d, i) => {
      const valor = datosPorDia[d.key];
      const h = (valor / maxValor) * (alto - padding * 2);
      const x = padding + i * espacio + (espacio - anchoBarra) / 2;
      const y = alto - padding - h;
      const colorBarra = valor > 0 ? '#E1289F' : 'var(--border)';
      return `<rect x="${x}" y="${y}" width="${anchoBarra}" height="${h}" fill="${colorBarra}" rx="2" stroke="none" stroke-width="0" />
              <text x="${x + anchoBarra/2}" y="${alto - padding + 14}" text-anchor="middle" font-size="10" font-weight="500" fill="#B3B3B3" stroke="none" stroke-width="0" paint-order="fill" style="-webkit-text-stroke:0;text-shadow:none;">${d.label}</text>
              ${valor > 0 ? `<text x="${x + anchoBarra/2}" y="${y - 4}" text-anchor="middle" font-size="11" font-weight="600" fill="#FFFFFF" stroke="none" stroke-width="0" paint-order="fill" style="-webkit-text-stroke:0;text-shadow:none;">${valor}</text>` : ''}`;
    }).join('');

    const totalSemana = valores.reduce((a, b) => a + b, 0);
    const diaTop = dias.reduce((max, d, i) => valores[i] > valores[max] ? i : max, 0);
    const promedio = totalSemana > 0 ? (totalSemana / 7).toFixed(1) : 0;

    // Encontrar la canción más reproducida esta semana
    const conteoCanciones = {};
    const semanaInicio = new Date(ahora);
    semanaInicio.setDate(semanaInicio.getDate() - 6);
    semanaInicio.setHours(0, 0, 0, 0);

    for (const rep of (window.reproduccionesUsuario || [])) {
      const fechaRep = new Date(rep.fecha);
      if (fechaRep >= semanaInicio) {
        const cancion = (bibliotecaCompleta || new Map()).get(rep.cancionId);
        if (cancion) {
          const nombre = cancion.nombre || i18n.t('desconocida');
          conteoCanciones[nombre] = (conteoCanciones[nombre] || 0) + 1;
        }
      }
    }

    let cancionTop = '—';
    let maxRepCancion = 0;
    for (const [nombre, count] of Object.entries(conteoCanciones)) {
      if (count > maxRepCancion) {
        maxRepCancion = count;
        cancionTop = nombre;
      }
    }

    const html = `
      <div style="margin-bottom:16px;">
        <p style="font-size:14px;color:var(--fg-muted);margin:0 0 8px;">${i18n.t('ultimos7Dias')}</p>
        <svg width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}" style="background:var(--surface);border-radius:12px;display:block;width:100%;height:auto;stroke:none;stroke-width:0;fill:none;">
          ${barras}
        </svg>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center;">
        <div style="background:var(--surface-lift);border-radius:12px;padding:16px;">
          <p style="font-size:12px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('reproduccionesEstaSemana')}</p>
          <p style="font-size:24px;font-weight:800;margin:0;color:var(--accent);">${totalSemana}</p>
        </div>
        <div style="background:var(--surface-lift);border-radius:12px;padding:16px;">
          <p style="font-size:12px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('promedioPorDia')}</p>
          <p style="font-size:24px;font-weight:800;margin:0;">${promedio}</p>
        </div>
      </div>
      ${totalSemana > 0 ? `
      <div style="margin-top:16px;background:var(--surface-lift);border-radius:12px;padding:16px;text-align:center;">
        <p style="font-size:12px;color:var(--fg-muted);margin:0 0 4px;">${i18n.t('cancionMasReproducida')}</p>
        <p style="font-size:16px;font-weight:600;margin:0;color:var(--fg);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(cancionTop)}</p>
        ${maxRepCancion > 0 ? `<p style="font-size:12px;color:var(--fg-muted);margin:4px 0 0;">${maxRepCancion} ${i18n.t(maxRepCancion === 1 ? 'reproduccion' : 'reproducciones')}</p>` : ''}
      </div>
      ` : '<p style="text-align:center;color:var(--fg-muted);margin-top:16px;">' + i18n.t('noHayReproduccionesEstaSemana') + '</p>'}
    `;
    openSheet(i18n.t('estadisticasReproduccion'), html);
  }

  function sheetItem(icon, label, dataAttr, destructive = false, imgSrc = null, htmlIcon = null) {
    const symbol = playerIcons[icon] ? icon : null;
    const fallback = symbol || 'more';
    const iconHtml = htmlIcon
      ? htmlIcon
      : imgSrc
        ? `<img class="menu-glyph" width="22" height="22" src="${esc(imgSrc)}" data-fallback="${fallback}" alt="" aria-hidden="true">`
        : symbol ? playerIcon(symbol) : `<span aria-hidden="true">${esc(icon)}</span>`;
    return `<button type="button" class="sheet-item ${destructive ? 'destructive' : ''}" ${dataAttr}>
      <span class="menu-icon-box" aria-hidden="true">${iconHtml}</span><span class="menu-label">${esc(label)}</span></button>`;
  }

  // ---------- Context Menu / Long Press (pointer-based) ----------
  // Un único menú por tipo, invocado tanto desde ⋮ como desde pulsación larga.
  function sheetDivider() {
    return `<div class="sheet-divider" role="separator"></div>`;
  }

  function openSongMenu(id) {
    const s = getSong(id);
    if (!s) return;
    const enBlacklist = blacklistIds.has(id);
    const fav = favoritosIds.has(id);
    const heartPath = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z';
    const heartHtml = fav
      ? `<svg viewBox="0 0 24 24" style="color:var(--accent);fill:currentColor;stroke:none"><path d="${heartPath}"/></svg>`
      : `<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="${heartPath}"/></svg>`;
    if (enBlacklist) {
      return openSheet(s.nombre,
        sheetItem("play", i18n.t('reproducir'), `data-play="${id}"`, false) +
        sheetDivider() +
        sheetItem("trash", i18n.t('quitarDeListaNegra'), `data-blacklist-remove="${id}"`, true, "./auralis_delete.png")
      );
    }
    return openSheet(s.nombre,
      sheetItem("heart", fav ? i18n.t('quitarDeFavoritos') : i18n.t('agregadoAFavoritos'), `data-fav="${id}"`, false, undefined, heartHtml) +
      sheetDivider() +
      sheetItem("add", i18n.t('agregarAUnaPlaylist'), `data-pick="${id}"`) +
      (view === "playlist" ? sheetItem("remove", i18n.t('quitarDeEstaPlaylist'), `data-remove="${id}"`, true) : "") +
      sheetDivider() +
      sheetItem("cover", i18n.t('cambiarImagenAlbum'), `data-song-cover="${id}"`, false, "./auralis_edit_cover.png") +
      sheetDivider() +
      sheetItem("edit", i18n.t('editarDetalles'), `data-song-edit="${id}"`, false, "./auralis_edit_name.png") +
      sheetDivider() +
      sheetItem("trash", i18n.t('agregarAListaNegra'), `data-blacklist-add="${id}"`, true, "./auralis_delete.png")
    );
  }

  function openPlaylistMenu(id) {
    const p = playlists.find(x => x.id === id);
    if (!p) return;
    const estaFijada = favoritosPlaylistUsuario.some(f => f.usuarioId === currentUser?.id && f.playlistId === id);
    const esFavoritos = p.favoritos === true;
    const pinHtml = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="' + (estaFijada ? '#1ED760' : 'none') + '" stroke="' + (estaFijada ? 'none' : '#1ED760') + '" stroke-width="' + (estaFijada ? '0' : '2') + '" transform="rotate(45 12 12)" d="M8 3H16Q17.5 3 17.5 4.5Q17.5 5.5 16 6L15.5 10Q19 11.5 19 14Q19 15 17.5 15H13.2L12.7 20.5Q12 22 11.3 20.5L10.8 15H6.5Q5 15 5 14Q5 11.5 8.5 10L8 6Q6.5 5.5 6.5 4.5Q6.5 3 8 3Z"/></svg>';
    return openSheet(p.nombre,
      sheetDivider() +
      sheetItem("pin", estaFijada ? i18n.t('quitarDeFijadas') : i18n.t('fijarPlaylist'), `data-playlist-pin="${id}"`, false, undefined, pinHtml) +
      (esFavoritos ? "" : sheetItem("edit", i18n.t('renombrar'), `data-rename="${id}"`, false, "./auralis_edit_name.png")) +
      (esFavoritos ? "" : sheetItem("cover", i18n.t('cambiarImagenAlbum'), `data-cover="${id}"`, false, "./auralis_edit_cover.png")) +
      sheetDivider() +
      sheetItem("tag", i18n.t('editarTags'), `data-playlist-tag-edit="${id}"`, false, "./auralis_edit_name.png") +
      sheetItem("trash", i18n.t('eliminarPlaylist'), `data-delete-playlist="${id}"`, true, "./auralis_delete.png")
    );
  }

  let press = null;
  let blockClickUntil = 0;

  const editable = t => t.closest('input, textarea, [contenteditable="true"]');
  const menuTarget = t => {
    const song = t.closest('[data-song-row]');
    const playlist = t.closest('[data-playlist]');
    const album = t.closest('[data-album]');
    return song ? { type: 'song', id: +song.dataset.songRow, node: song }
         : playlist ? { type: 'playlist', id: +playlist.dataset.playlist, node: playlist }
         : album ? { type: 'album', nombre: album.dataset.album, node: album }
         : null;
  };

  function cancelPress() {
    if (press) { clearTimeout(press.timer); press = null; }
  }

  function openTarget(t) {
    if (modoSeleccion) return; // En modo selección, no abrir menús
    if (t.type === 'song') openSongMenu(t.id);
    else if (t.type === 'playlist') openPlaylistMenu(t.id);
    else if (t.type === 'album') { albumAbierta = t.nombre; abrirMenuAlbum(t.nombre); }
  }

  // ---------- Selección múltiple ----------
  function iniciarSeleccion(t) {
    modoSeleccion = true;
    tipoSeleccion = t.type;
    if (t.type === 'song') toggleSeleccionCancion(t.id);
    else toggleSeleccionPlaylist(t.id);
    $("app").classList.add("seleccionando");
    render();
    actualizarBtnFavSeleccion();
    // Mantener el foco y el texto del buscador al entrar en modo selección desde la vista de búsqueda
    if (view === "buscar") {
      const si = $("searchInput");
      if (si) { si.value = terminoBusqueda; si.focus(); }
    }
  }

  // Activa el modo selección sin seleccionar ningún elemento específico.
  // Se usa desde el botón de "Seleccionar" en el encabezado de vista.
  function activarSeleccionMultiple(tipo) {
    modoSeleccion = true;
    tipoSeleccion = tipo;
    seleccionados.clear();
    $("app").classList.add("seleccionando");
    render();
    actualizarBtnFavSeleccion();
    if (view === "buscar") {
      const si = $("searchInput");
      if (si) { si.value = terminoBusqueda; si.focus(); }
    }
  }

  function toggleSeleccionCancion(id) {
    if (tipoSeleccion !== 'song') return;
    if (seleccionados.has(id)) seleccionados.delete(id);
    else seleccionados.add(id);
    if (seleccionados.size === 0) cancelarSeleccion();
    else { render(); actualizarBtnFavSeleccion(); }
  }

  function toggleSeleccionPlaylist(id) {
    if (tipoSeleccion !== 'playlist') return;
    if (seleccionados.has(id)) seleccionados.delete(id);
    else seleccionados.add(id);
    if (seleccionados.size === 0) cancelarSeleccion();
    else { render(); actualizarBtnFavSeleccion(); }
  }

  function cancelarSeleccion() {
    limpiarSeleccion();
    render();
    actualizarBtnFavSeleccion();
  }

  function limpiarSeleccion() {
    modoSeleccion = false;
    tipoSeleccion = null;
    seleccionados.clear();
    $("app").classList.remove("seleccionando");
  }

  const heartSvgNav = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/></svg>`;
  const pinPath = 'M8 3H16Q17.5 3 17.5 4.5Q17.5 5.5 16 6L15.5 10Q19 11.5 19 14Q19 15 17.5 15H13.2L12.7 20.5Q12 22 11.3 20.5L10.8 15H6.5Q5 15 5 14Q5 11.5 8.5 10L8 6Q6.5 5.5 6.5 4.5Q6.5 3 8 3Z';
  const pinSvgNavFilled = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="#1ED760" stroke="none" transform="rotate(45 12 12)" d="${pinPath}"/></svg>`;
  const pinSvgNavOutline = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="none" stroke="#1ED760" stroke-width="2" transform="rotate(45 12 12)" d="${pinPath}"/></svg>`;

  // Actualiza el botón del nav de edición según el tipo de selección:
  // - Canciones: corazón de favoritos (relleno si alguna está en favoritos)
  // - Playlists: pin de fijación (relleno si alguna está fijada, contorno si no)
  function actualizarBtnFavSeleccion() {
    const navEditContainer = el.navEditContainer;
    if (!navEditContainer) return;
    const btn = el.btnEditFav;
    if (!btn) return;

    // Ocultar todos los ítems del nav de edición por defecto
    navEditContainer.querySelectorAll('.nav-edit-item').forEach(item => {
      item.style.display = 'none';
    });

    if (tipoSeleccion === 'song') {
      navEditContainer.style.display = '';
      btn.style.display = '';
      btn.innerHTML = heartSvgNav + '<span>' + i18n.t('favoritos') + '</span>';
      btn.setAttribute("aria-label", i18n.t('favoritosDeLaSeleccion'));
      const algunaFavorita = [...seleccionados].some(id =>
        favoritosIds.has(id)
      );
      btn.classList.toggle("activa", !!algunaFavorita);
      // Botón "Agregar a playlist" solo aplica a selección de canciones
      if (el.btnEditPlaylist) el.btnEditPlaylist.style.display = view === 'playlist' ? 'none' : '';
      const btnEliminar = navEditContainer.querySelector('[data-edit-eliminar]');
      const btnDetalles = navEditContainer.querySelector('[data-edit-detalles]');
      const btnCancelar = navEditContainer.querySelector('[data-edit-cancelar]');
      const btnQuitarPlaylist = navEditContainer.querySelector('[data-edit-quitar-playlist]');
      if (btnEliminar) btnEliminar.style.display = '';
      if (btnDetalles) btnDetalles.style.display = '';
      if (btnCancelar) btnCancelar.style.display = '';
      if (btnQuitarPlaylist) btnQuitarPlaylist.style.display = view === 'playlist' ? '' : 'none';
    } else if (tipoSeleccion === 'playlist') {
      navEditContainer.style.display = '';
      btn.style.display = '';
      const algunaFijada = [...seleccionados].some(id =>
        favoritosPlaylistUsuario.some(f => f.usuarioId === currentUser?.id && f.playlistId === id)
      );
      btn.innerHTML = (algunaFijada ? pinSvgNavFilled : pinSvgNavOutline) + '<span>' + i18n.t('fijar') + '</span>';
      btn.setAttribute("aria-label", i18n.t('fijarDesfijarPlaylists'));
      btn.classList.toggle("activa", !!algunaFijada);
      if (el.btnEditPlaylist) el.btnEditPlaylist.style.display = 'none';
      const btnCancelar = navEditContainer.querySelector('[data-edit-cancelar]');
      if (btnCancelar) btnCancelar.style.display = '';
    } else {
      navEditContainer.style.display = 'none';
      if (el.btnEditPlaylist) el.btnEditPlaylist.style.display = 'none';
    }
  }

  // ---------- Acciones masivas ----------
  // Toggle inteligente de favoritos para la selección:
  // - Si hay al menos 1 canción seleccionada ya en favoritos → quita favorito a TODAS las seleccionadas.
  // - Si ninguna seleccionada está en favoritos → agrega favorito a TODAS las seleccionadas.
  async function accionMasivaFavoritos() {
    const ids = [...seleccionados].filter(id => !isNaN(id));
    if (!ids.length) return;
    mostrarCargando(i18n.t('procesandoFavoritos'));
    try {
      const algunaFavorita = ids.some(id => favoritosIds.has(id));
      for (const id of ids) {
        const s = getSong(id);
        if (s) await toggleFavorito(id);
      }
      render();
      actualizarBtnFavSeleccion();
      toast(ids.length + " " + i18n.t('cancionesFavoritosMasivo', {n: ids.length}));
    } finally {
      ocultarCargando();
    }
  }

  // Toggle inteligente de fijación para la selección de playlists:
  // - Si hay al menos 1 playlist seleccionada ya fijada → quita fijación a TODAS las seleccionadas.
  // - Si ninguna seleccionada está fijada → agrega fijación a TODAS las seleccionadas.
  async function accionMasivaPin() {
    const ids = [...seleccionados].filter(id => !isNaN(id));
    if (!ids.length) return;
    mostrarCargando(i18n.t('procesandoPlaylists'));
    try {
      const algunaFijada = ids.some(id =>
        favoritosPlaylistUsuario.some(f => f.usuarioId === currentUser?.id && f.playlistId === id)
      );
      for (const id of ids) {
        await togglePlaylistPin(id);
      }
      render();
      actualizarBtnFavSeleccion();
      toast(i18n.t('playlistsFijadasMasivo', {n: ids.length}));
    } finally {
      ocultarCargando();
    }
  }

  async function abrirEdicionMasiva() {
    const ids = [...seleccionados].filter(id => !isNaN(id));
    if (!ids.length) return;

    // -------- Playlists: editar nombre de cada una --------
    if (tipoSeleccion === 'playlist') {
      const playlistsSel = ids.map(id => playlists.find(p => p.id === id)).filter(Boolean);
      if (!playlistsSel.length) return;

      const inputsHtml = playlistsSel.map(p => `
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label style="font-size:12px;color:var(--fg-muted);">${esc(p.nombre)}</label>
          <input id="editPlNombre-${p.id}" type="text" value="${esc(p.nombre)}" style="width:100%;padding:8px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">
        </div>
      `).join("");

      const html = `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="overflow:auto;max-height:240px;padding-right:4px;">${inputsHtml}</div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px;">
            <button id="editMasivoCancelar" style="padding:8px 16px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">${i18n.t('cancelar')}</button>
            <button id="editMasivoGuardar" style="padding:8px 16px;border:none;border-radius:6px;background:var(--accent);color:#fff;font-weight:600;">${i18n.t('guardarEnN', {n: playlistsSel.length})}</button>
          </div>
        </div>
      `;

      openSheet(i18n.t('editarSeleccionN', {n: playlistsSel.length}), html);

      $("editMasivoGuardar").addEventListener("click", async () => {
        try {
          mostrarCargando(i18n.t('procesandoPlaylists'));
          for (const p of playlistsSel) {
            const input = $("editPlNombre-" + p.id);
            if (input) {
              const nuevoNombre = input.value.trim() || p.nombre;
              await guardarCancion(p.id, { nombre: nuevoNombre });
            }
          }
          closeSheet();
          render();
          actualizarBtnFavSeleccion();
          toast(i18n.t('playlistEditadasN', {n: playlistsSel.length}));
        } catch { toast(i18n.t('errorAlEditar')); } finally {
          ocultarCargando();
        }
      }, { once: true });
      $("editMasivoCancelar").addEventListener("click", () => closeSheet(), { once: true });
      return;
    }

    // -------- Canciones: edición masiva de álbum, artista y tags --------
    const cancionesSel = ids.map(id => getSong(id)).filter(Boolean);
    if (!cancionesSel.length) return;

    // Valores actuales (del primero, como referencia)
    const primero = cancionesSel[0];
    const albumActual = primero.album || "";
    const artistaActual = primero.artista || "";
    const tagsActual = (primero.tags || []).join(", ");

    const albumes = albumesExistentes();
    const albumesHtml = albumes.map(a => `<span class="album-chip" data-album="${esc(a)}">${esc(a)}</span>`).join("");

    const html = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <label style="display:block;font-size:12px;color:var(--fg-muted);margin-bottom:6px;">${i18n.t('album')}</label>
          <input id="editMasivoAlbum" type="text" value="${esc(albumActual)}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">
          <div id="editMasivoAlbumChips" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">${albumesHtml}</div>
          <p style="font-size:12px;color:var(--fg-dim);margin-top:4px;">${i18n.t('tocaAlbumExistente')}</p>
        </div>
        <div>
          <label style="display:block;font-size:12px;color:var(--fg-muted);margin-bottom:6px;">${i18n.t('artista')}</label>
          <input id="editMasivoArtista" type="text" value="${esc(artistaActual)}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">
        </div>
        <div>
          <label style="display:block;font-size:12px;color:var(--fg-muted);margin-bottom:6px;">${i18n.t('tagsSeparados')}</label>
          <input id="editMasivoTags" type="text" value="${esc(tagsActual)}" style="width:100%;padding:10px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;">
          <button id="editMasivoCancelar" style="padding:8px 16px;border:1px solid var(--border);border-radius:6px;background:#1a1a1a;color:var(--fg);">${i18n.t('cancelar')}</button>
          <button id="editMasivoGuardar" style="padding:8px 16px;border:none;border-radius:6px;background:var(--accent);color:#fff;font-weight:600;">${i18n.t('guardarEnN', {n: cancionesSel.length})}</button>
        </div>
      </div>
    `;

    openSheet(i18n.t('editarSeleccionN', {n: cancionesSel.length}), html);

    // Chips de álbum: al tocar uno, se escribe su nombre en el input (texto libre sigue funcionando)
    const contenedorChips = $("editMasivoAlbumChips");
    if (contenedorChips) {
      contenedorChips.querySelectorAll('.album-chip').forEach(chip => {
        chip.addEventListener("click", () => {
          const inp = $("editMasivoAlbum");
          if (inp) inp.value = chip.dataset.album;
        });
      });
    }

    $("editMasivoGuardar").addEventListener("click", async () => {
      const album = $("editMasivoAlbum").value.trim();
      const artista = $("editMasivoArtista").value.trim();
      const tags = $("editMasivoTags").value.split(",").map(t => t.trim()).filter(Boolean);
      mostrarCargando(i18n.t('procesando'));
      try {
        for (const id of ids) {
          const s = getSong(id);
          if (s) {
            await guardarCancion(id, {
              album: album === "" ? null : (album || s.album),
              artista: artista || s.artista,
              tags: tags,
            });
          }
        }
        closeSheet();
        render();
        actualizarBtnFavSeleccion();
        toast(i18n.t('cancionesEditadasN', {n: cancionesSel.length}));
      } catch { toast(i18n.t('errorAlEditar')); } finally {
        ocultarCargando();
      }
    }, { once: true });
    $("editMasivoCancelar").addEventListener("click", () => closeSheet(), { once: true });
  }

  async function accionMasivaEliminar() {
    const ids = [...seleccionados].filter(id => !isNaN(id));
    if (!ids.length) return;

    if (tipoSeleccion === 'playlist') {
      // Proteger la playlist primordial "Favoritos": nunca se puede eliminar
      const pfav = await obtenerPlaylistFavoritos();
      if (pfav && ids.includes(pfav.id)) {
        toast(i18n.t('playlistFavoritosNoSePuedeEliminar'));
        return;
      }

      if (!confirm(i18n.t('eliminarNElementos', {n: ids.length}))) return;
      mostrarCargando(i18n.t('eliminando'));
      try {
        for (const id of ids) {
          await new Promise((resolve, reject) => {
            const tx = db.transaction("canciones", "readwrite");
            const req = tx.objectStore("canciones").delete(id);
            req.onsuccess = resolve;
            req.onerror = reject;
          });
        }
        invalidarCacheListarTodo();
        datosVersion++;
        render();
        actualizarBtnFavSeleccion();
        toast(i18n.t('playlistsEliminadas'));
        cancelarSeleccion();
      } finally {
        ocultarCargando();
      }
      return;
    }

    // Canciones: agregar a la lista negra en lugar de eliminar de la app
    if (!confirm(i18n.t('agregarNElementosAListaNegra', {n: ids.length}))) return;
    mostrarCargando(i18n.t('agregandoAListaNegra'));
    try {
      for (const id of ids) {
        await toggleBlacklist(id);
      }
      invalidarCacheListarTodo();
      datosVersion++;
      render();
      actualizarBtnFavSeleccion();
      toast(i18n.t('cancionesAListaNegra'));
      cancelarSeleccion();
    } finally {
      ocultarCargando();
    }
  }

  // pointerdown en screen para iniciar long press
  on(el.screen, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || editable(e.target) || e.target.closest('[data-more]') || e.target.closest('[data-album-more]') || e.target.closest('[data-album]') || e.target.closest('[data-song-select]') || e.target.closest('[data-playlist-select]')) return;
    const t = menuTarget(e.target);
    if (!t) return;
    cancelPress();
    blockClickUntil = 0;
    const state = { ...t, x: e.clientX, y: e.clientY, pointer: e.pointerId, fired: false, timer: null };
    press = state;
    state.timer = setTimeout(() => {
      if (press !== state || !state.node.isConnected) return;
      state.fired = true;
      blockClickUntil = Infinity;
      // Long press en canción de lista negra: abrir menú de opciones (sin selección múltiple)
      // Long press en cualquier otro elemento: iniciar modo selección múltiple
      if (state.type === 'song' && blacklistIds.has(state.id)) {
        openTarget(state);
      } else {
        iniciarSeleccion(state);
      }
      if (navigator.vibrate) navigator.vibrate(10);
    }, 500);
  });

  // pointermove para cancelar si se mueve > 10px
  on(document, 'pointermove', e => {
    if (press && press.pointer === e.pointerId && !press.fired && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10) {
      cancelPress();
    }
  }, { passive: true });

  function finishPress(e) {
    if (!press || press.pointer !== e.pointerId) return;
    if (press.fired) blockClickUntil = performance.now() + 500;
    cancelPress();
  }
  on(document, 'pointerup', finishPress, true);
  on(document, 'pointercancel', finishPress, true);

  // Cancelar en scroll
  on(document, 'scroll', () => { if (press && !press.fired) cancelPress(); }, true);

  // Capturar click sintético tras long press
  on(el.screen, 'click', e => {
    if (performance.now() < blockClickUntil) {
      e.preventDefault();
      e.stopImmediatePropagation();
      blockClickUntil = 0;
    }
    // Botón de selección múltiple en el encabezado de vista
    const btn = e.target.closest('[data-go="seleccionar"]');
    if (btn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      // Determinar el tipo de selección según la vista actual
      let tipo = 'song';
      if (view === 'library') tipo = 'song'; // La sección de canciones de la biblioteca
      activarSeleccionMultiple(tipo);
      return;
    }
  }, true);

  // Contextmenu (clic derecho / long press nativo en algunos dispositivos)
  on(document, 'contextmenu', e => {
    if (editable(e.target)) return;
    e.preventDefault();
    if (modoSeleccion) return;
    const t = menuTarget(e.target);
    if (t && !el.dialog.classList.contains("open")) {
      // En dispositivos táctiles el contextmenu se dispara durante el long press.
      // Si ya hay un long press en curso (timer de pointerdown), no abrir el menú:
      // dejar que el timer decida entre iniciar selección o abrir menú al soltar.
      if (e.pointerType !== 'mouse' && press) return;
      blockClickUntil = performance.now() + 500;
      openTarget(t);
    }
  });

  function abrirSelectorCancionesParaPlaylist(pid) {
    const p=playlists.find(x=>x.id===pid); if(!p) return;
    const available=canciones.filter(s=>!(p.canciones||[]).includes(s.id));
    openSheet(i18n.t('agregarCanciones'), available.map(s=>sheetItem('add',s.nombre,`data-pick-target="${pid}" data-pick-song="${s.id}"`)).join('') || `<p class="empty">${i18n.t('noHayCancionesDisponibles')}</p>`);
  }

  function abrirSelectorPlaylistParaSeleccion() {
    const ids = [...seleccionados].filter(id => !isNaN(id));
    if (!ids.length) return;
    const items = playlists.map(p => {
      const ya = (p.canciones || []).some(id => ids.includes(id));
      return sheetItem("addpl", p.nombre + (ya ? " " + i18n.t('parcialmenteAgregada') : ""), `data-pickpl-target="${p.id}"`);
    }).join("");
    openSheet(i18n.t('agregarSeleccionAPlaylist'), items || `<p class="empty">${i18n.t('noHayPlaylists')}</p>`);
  }
  function cambiarPortada(id) {
    const item=playlists.find(x=>x.id===id)||getSong(id); if(!item) return;
    cancelarSeleccion();
    const input=document.createElement('input'); input.type='file'; input.accept='image/*'; input.style.display='none';
    document.body.appendChild(input);
    input.addEventListener('change',async()=>{
      document.body.removeChild(input);
      const file=input.files?.[0]; if(!file) return;
      const esPlaylist = item && item.tipo === "playlist";
      if (!esPlaylist && (file.type === 'image/gif' || file.name.toLowerCase().endsWith('.gif'))) {
        toast(i18n.t('portadasCancionesNoPuedenSerGIF'));
        return;
      }
      try {
        const blobRedimensionado = await redimensionarBlob(file, 400);
        await guardarCancion(id, { portadaUrl: blobRedimensionado });
        if(currentTrack?.id===id) currentTrack = { ...currentTrack, portadaUrl: blobRedimensionado };
        await render(); toast(i18n.t('portadaActualizada'));
      } catch (e) { console.error("cambiarPortadaCancion:", e); toast(i18n.t('noSePudoCambiarPortada')); }
    },{once:true}); input.click();
  }

  async function cambiarPortadaAlbum(nombreAlbum, tipoPortada = 1) {
    cancelarSeleccion();
    const albumSongs = canciones.filter(s => s.tipo !== "album" && s.album === nombreAlbum);
    if (albumSongs.length === 0) {
      toast(i18n.t('noSePuedeAgregarPortadaAlbumVacio'));
      return;
    }
    const input=document.createElement('input'); input.type='file'; input.accept='image/*'; input.style.display='none';
    document.body.appendChild(input);
    input.addEventListener('change',async()=>{
      document.body.removeChild(input);
      const file=input.files?.[0]; if(!file) return;
      if (file.type === 'image/gif' || file.name.toLowerCase().endsWith('.gif')) {
        toast(i18n.t('imagenesAlbumesNoPuedenSerGIF'));
        return;
      }
      try {
        const blobRedimensionado = await redimensionarBlob(file, 400);
        const campo = tipoPortada === 2 ? "portadaUrl2" : "portadaUrl";
        const otroCampo = tipoPortada === 2 ? "portadaUrl" : "portadaUrl2";
        const albumRegActual = albumes.find(a => a.nombre === nombreAlbum);
        const valorOtro = albumRegActual ? albumRegActual[otroCampo] : null;
        const portadaUrlFinal = tipoPortada === 2 ? valorOtro : blobRedimensionado;
        const portadaUrl2Final = tipoPortada === 2 ? blobRedimensionado : valorOtro;
        mostrarCargando(i18n.t('guardandoImagen'));
        try {
          await propagarPortadaAlbum(nombreAlbum, portadaUrlFinal, portadaUrl2Final);
          // Actualizar el registro del álbum directamente
          const albumReg = albumes.find(a => a.nombre === nombreAlbum);
          if (albumReg) {
            const valorCampo = campo === "portadaUrl" ? portadaUrlFinal : portadaUrl2Final;
            albumReg[campo] = valorCampo;
            const tx = db.transaction("canciones", "readwrite");
            const store = tx.objectStore("canciones");
            await new Promise((resolve, reject) => {
              const req = store.put({ ...albumReg, [campo]: valorCampo });
              req.onsuccess = resolve;
              req.onerror = reject;
            });
            await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = reject; tx.onabort = reject; });
            invalidarCacheListarTodo();
            datosVersion++;
          }
          if (currentTrack?.album === nombreAlbum) {
            currentTrack = { ...currentTrack, [campo]: portadaUrlFinal };
          }
          const scroller = el.scroll;
          const scrollY = scroller.scrollTop;
          await render();
          scroller.scrollTop = scrollY;
          toast(i18n.t('imagenAlbumActualizada'));
        } finally {
          ocultarCargando();
        }
      } catch (e) { console.error("cambiarPortadaAlbum:", e); toast(i18n.t('noSePudoCambiarImagenAlbum')); }
    },{once:true}); input.click();
  }
  async function eliminarCancionLocal(id) {
    const s = getSong(id);
    if (!s) return;
    cancionEliminarId = id;
    el.modalEliminarMensaje.textContent = i18n.t('eliminarCancionConfirmacion', {nombre: esc(s.nombre)});
    el.modalEliminarCancion.classList.add("open");
  }

  // ---------- Editar detalles ----------
  // ---------- Editar detalles (modal personalizado) ----------
  const elModalEditar = document.getElementById("modalEditarCancion");
  const elModalEditarNombre = document.getElementById("modalEditarNombre");
  const elModalEditarArtista = document.getElementById("modalEditarArtista");
  const elModalEditarAlbum = document.getElementById("modalEditarAlbum");
  const elModalEditarTags = document.getElementById("modalEditarTags");
  const elModalEditarNota = document.getElementById("modalEditarNota");
  const elModalEditarGeneros = document.getElementById("modalEditarGeneros");
  const elGeneroContador = document.querySelector(".genero-contador");
  const elModalEditarGuardar = document.getElementById("modalEditarGuardar");
  const elModalEditarCancelar = document.getElementById("modalEditarCancelar");
  const elModalEditarAlbumNuevo = document.getElementById("modalEditarAlbumNuevo");
  const elModalConfirmarBusqueda = document.getElementById("modalConfirmarBusqueda");
  const elModalConfirmarTexto = document.getElementById("modalConfirmarTexto");
  const elChkNoPreguntarGenero = document.getElementById("chkNoPreguntarGenero");
  const elBtnConfirmarAceptar = document.getElementById("btnConfirmarAceptar");
  const elBtnConfirmarCancelar = document.getElementById("btnConfirmarCancelar");
  const elTagsContador = document.querySelector(".tags-contador");
  const elModalListaGenerosTags = document.getElementById("modalListaGenerosTags");
  const elModalListaTitulo = document.getElementById("modalListaTitulo");
  const elModalListaContenido = document.getElementById("modalListaContenido");
  const elModalListaFiltro = document.getElementById("modalListaFiltro");
  const elBtnModalListaCerrar = document.getElementById("btnModalListaCerrar");
  let modalEditarResolve = null;
  let modalEditarCancion = null;
  let playlistRenombrarId = null;
  let playlistTagsId = null;
  let crearPlaylistTagsResolve = null;
  let crearPlaylistNombre = null;
  let cancionEliminarId = null;
  let modalListaTipo = null; // 'genero' o 'tag'
  let modalListaValores = [];

  function cerrarModalEditar() {
    elModalEditar.classList.remove("open");
    elModalEditarAlbum.value = "";
    elModalEditarGeneros.value = "";
    const chips = $("modalEditarAlbumChips");
    if (chips) chips.innerHTML = "";
    elModalEditarAlbumNuevo && (elModalEditarAlbumNuevo.style.display = "none");
    elModalEditarAlbumNuevo && (elModalEditarAlbumNuevo.value = "");
    modalEditarCancion = null;
    if (modalEditarResolve) { modalEditarResolve(null); modalEditarResolve = null; }
  }

  elModalEditarCancelar.addEventListener("click", cerrarModalEditar);
  elModalEditar.addEventListener("click", (e) => { if (e.target === elModalEditar) cerrarModalEditar(); });

  // Event listeners para el modal de confirmación de búsqueda por género/tag
  elBtnConfirmarCancelar.addEventListener("click", () => {
    elModalConfirmarBusqueda.classList.remove("open");
    generoABuscar = null;
    tagABuscar = null;
  });

  elBtnConfirmarAceptar.addEventListener("click", () => {
    if (elChkNoPreguntarGenero.checked) {
      noPreguntarBusqueda = true;
    }
    const buscarTermino = generoABuscar || tagABuscar || "";
    elModalConfirmarBusqueda.classList.remove("open");
    generoABuscar = null;
    tagABuscar = null;
    if (buscarTermino) {
      abrirBusquedaConTermino(buscarTermino);
    }
  });

  elBtnModalListaCerrar.addEventListener("click", () => {
    elModalListaGenerosTags.classList.remove("open");
    modalListaTipo = null;
    modalListaValores = [];
  });

  elModalListaFiltro.addEventListener("input", () => {
    renderListaGenerosTags();
  });

  elModalListaContenido.addEventListener("click", (e) => {
    const item = e.target.closest("[data-valor]");
    if (item) {
      const valor = item.dataset.valor;
      elModalListaGenerosTags.classList.remove("open");
      modalListaTipo = null;
      modalListaValores = [];
      abrirBusquedaConTermino(valor);
    }
  });

  const DESCARGAR_ACEPTADO_KEY = "auralis_descargar_aceptado";

  function yaAceptoDescargar() {
    return localStorage.getItem(DESCARGAR_ACEPTADO_KEY) === "1";
  }

  function marcarDescargarAceptado() {
    localStorage.setItem(DESCARGAR_ACEPTADO_KEY, "1");
  }

  // Paso 1: confirmación y asunción de responsabilidades
  el.chkDescargarConfirmar.addEventListener("change", () => {
    el.btnDescargarConfirmarAceptar.disabled = !el.chkDescargarConfirmar.checked;
  });

  el.btnDescargarConfirmarCancelar.addEventListener("click", () => {
    el.modalDescargarConfirmar.classList.remove("open");
  });

  el.btnDescargarConfirmarAceptar.addEventListener("click", () => {
    if (el.chkDescargarConfirmar.checked) {
      marcarDescargarAceptado();
      el.modalDescargarConfirmar.classList.remove("open");
      el.modalDescargarServicio.classList.add("open");
    }
  });

  el.modalDescargarConfirmar.addEventListener("click", (e) => {
    if (e.target === el.modalDescargarConfirmar) el.modalDescargarConfirmar.classList.remove("open");
  });

  // Paso 2: elegir servicio y descargar
  el.btnDescargarServicioCancelar.addEventListener("click", () => {
    el.modalDescargarServicio.classList.remove("open");
  });

  el.btnDescargarServicioAceptar.addEventListener("click", () => {
    const servicio = el.selDescargarServicio.value;
    const url = servicio === "y2mate" ? "https://y2mate.center/" : "https://www.audioforges.com/youtube-to-wav";
    window.open(url, "_system");
    el.modalDescargarServicio.classList.remove("open");
  });

  el.modalDescargarServicio.addEventListener("click", (e) => {
    if (e.target === el.modalDescargarServicio) el.modalDescargarServicio.classList.remove("open");
  });
  // Contador y validación de géneros
  elModalEditarGeneros.addEventListener("input", () => {
    const generos = recopilarGeneros();
    elGeneroContador.textContent = generos.length + " / 4";
    elGeneroContador.style.color = generos.length > 4 ? "#e53935" : "var(--fg-dim)";
  });

  elModalEditarTags.addEventListener("input", () => {
    const tags = recopilarTags();
    elTagsContador.textContent = tags.length + " / 4";
    elTagsContador.style.color = tags.length > 4 ? "#e53935" : "var(--fg-dim)";
  });

  function recopilarTags() {
    const texto = elModalEditarTags.value.trim();
    if (!texto) return [];
    return texto.split(",").map(t => t.trim()).filter(Boolean);
  }

  // Recopilar géneros del textarea
  function recopilarGeneros() {
    const texto = elModalEditarGeneros.value.trim();
    if (!texto) return [];
    return texto.split(",").map(g => g.trim()).filter(Boolean);
  }


  elModalEditarGuardar.addEventListener("click", () => {
    if (!modalEditarResolve || !modalEditarCancion) return;
    const nombre = elModalEditarNombre.value.trim();
    const artista = elModalEditarArtista.value.trim();
    const album = elModalEditarAlbum.value.trim() || null;
    const tagsRaw = elModalEditarTags.value.trim();
    const tags = tagsRaw ? tagsRaw.split(",").map(t => t.trim()).filter(Boolean) : [];
    const nota = elModalEditarNota.value.trim();

    // Recopilar géneros de los 4 dropdowns + input "Otro"
    const generosFinales = recopilarGeneros();

    // Validar máximo 4
    if (generosFinales.length > 4) {
      toast(i18n.t('generoMaximo', {n: 4}));
      elModalEditarGeneros.classList.add("temblor", "borde-rojo");
      setTimeout(() => {
        elModalEditarGeneros.classList.remove("temblor", "borde-rojo");
      }, 500);
      return;
    }

    const datos = {
      nombre: nombre || modalEditarCancion.nombre,
      artista: artista || i18n.t('artistaDesconocido'),
      album: album,
      generos: generosFinales.length > 0 ? generosFinales : null,
      tags,
      nota: nota.length > 64 ? nota.slice(0, 64) : nota
    };
    elModalEditar.classList.remove("open");
    modalEditarCancion = null;
    const resolve = modalEditarResolve;
    modalEditarResolve = null;
    resolve(datos);
  });

  async function editarDetallesCancion(cancion) {
    if (!dbLista) return;
    if (cancion && blacklistIds.has(cancion.id)) { toast(i18n.t('noSePuedeEditarCancionListaNegra')); return; }
    modalEditarCancion = cancion;
    elModalEditarNombre.value = cancion.nombre || "";
    elModalEditarArtista.value = cancion.artista || "";

    // Poblar chips de álbumes disponibles
    const albumes = albumesExistentes();
    const chipsContenedor = $("modalEditarAlbumChips");
    if (chipsContenedor) {
      chipsContenedor.innerHTML = albumes.map(a => `<span class="album-chip" data-album="${esc(a)}">${esc(a)}</span>`).join("");
      chipsContenedor.querySelectorAll('.album-chip').forEach(chip => {
        chip.addEventListener("click", () => {
          elModalEditarAlbum.value = chip.dataset.album;
        });
      });
    }
    elModalEditarAlbum.value = cancion.album || "";

    elModalEditarTags.value = (cancion.tags || []).join(", ");
    elModalEditarNota.value = cancion.nota || "";

    // Cargar géneros (soporta array nuevo o string legacy)
    const generosCancion = Array.isArray(cancion.generos) ? cancion.generos : (cancion.genero ? [cancion.genero] : []);
    const generosComunes = ["Rock","Pop","Jazz","Clásica","Electrónica","Hip Hop","R&B","Country","Reggae","Blues","Metal","Folk"];
    const generosComunesSet = new Set(generosComunes);

    elModalEditar.classList.add("open");
    elModalEditarNombre.focus();

    const datos = await new Promise((resolve) => { modalEditarResolve = resolve; });
    if (!datos) return;

    cancion.nombre = datos.nombre;
    cancion.artista = datos.artista;
    cancion.album = datos.album;
    cancion.tags = datos.tags;
    cancion.nota = datos.nota;
    cancion.generos = datos.generos;
    try {
      await guardarCancion(cancion.id, {
        nombre: cancion.nombre,
        artista: cancion.artista,
        album: cancion.album,
        generos: cancion.generos,
        tags: cancion.tags,
        nota: cancion.nota,
      });
      if (currentTrack?.id === cancion.id) currentTrack = cancion;
      toast(i18n.t('cambiosGuardados'));
      render();
    } catch (e) {
      console.warn("No se pudo guardar los cambios de la canción", e);
      toast(i18n.t('noSePudieronGuardarCambios'));
    }
  }

  async function editarTagsPlaylist(playlist) {
    playlistTagsId = playlist.id;
    el.modalEditarTagsInput.value = (playlist.tags || []).join(", ");
    el.modalEditarPlaylistNota.value = playlist.nota || "";
    el.modalEditarTagsInput.focus();
    el.modalEditarTagsPlaylist.classList.add("open");
  }

  // ---------- Toast ----------
  // ---------- Barra de escaneo (feedback visual sutil) ----------
  function actualizarBarraEscaneo(activa, progreso, texto) {
    if (!el.barraEscaneo) return;
    if (activa) {
      el.barraEscaneo.classList.add("activa");
      if (progreso !== undefined) el.barraProgreso.style.width = progreso + "%";
      if (texto !== undefined) el.textoEscaneo.textContent = texto;
    } else {
      el.barraEscaneo.classList.remove("activa");
      el.barraProgreso.style.width = "0%";
      el.textoEscaneo.textContent = i18n.t('actualizandoBiblioteca');
    }
  }

  function toast(msg, btnLabel, onBtnClick) {
    el.toastMsg.textContent = msg;
    el.toastBtn.hidden = !btnLabel;
    if (btnLabel) {
      el.toastBtn.textContent = btnLabel;
      el.toastBtn.onclick = () => {
        if (onBtnClick) onBtnClick();
        el.toast.hidden = true;
      };
    }
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, 4000);
  }

  // ---------- Overlay de carga bloqueante ----------
  function mostrarCargando(msg = i18n.t('procesando')) {
    if (el.overlayCargaMsg) el.overlayCargaMsg.textContent = msg;
    el.overlayCarga.hidden = false;
  }
  function ocultarCargando() {
    if (el.overlayCarga) el.overlayCarga.hidden = true;
  }

  // ---------- Eventos ----------
  // Mini player
  el.miniPlay.addEventListener("click", toggle);
  el.miniNext.addEventListener("click", () => skip(1));
  el.miniOpen.addEventListener("click", () => {
    if (view === "now") return back();
    if (!currentTrack) return;
    nowReturn = view;
    nowReturnScroll = el.scroll.scrollTop;
    view = "now";
    render();
  });

  // Cerrar sheet
  el.closeSheet.addEventListener("click", closeSheet);
  el.dialog.addEventListener("click", (e) => { if (e.target === el.dialog) closeSheet(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (drawerOpen) {
        cerrarDrawer();
        return;
      }
      if (el.dialog.classList.contains("open")) closeSheet();
      else if (view !== "home") back();
      if (el.modalUsers.classList.contains("open")) el.modalUsers.classList.remove("open");
      if (el.modalCrear.classList.contains("open")) el.modalCrear.classList.remove("open");
      if (el.modalCarpeta.classList.contains("open")) el.modalCarpeta.classList.remove("open");
      if (el.modalRenombrarPlaylist.classList.contains("open")) { el.modalRenombrarPlaylist.classList.remove("open"); playlistRenombrarId = null; }
      if (el.modalEditarTagsPlaylist.classList.contains("open")) { el.modalEditarTagsPlaylist.classList.remove("open"); playlistTagsId = null; }
      if (el.modalTagsCrearPlaylist.classList.contains("open")) { el.modalTagsCrearPlaylist.classList.remove("open"); crearPlaylistNombre = null; }
      if (el.modalEliminarCancion.classList.contains("open")) { el.modalEliminarCancion.classList.remove("open"); cancionEliminarId = null; }
      if (el.contextMenu.classList.contains("open")) cerrarContextMenu();
    }
  });

  // Perfil - abrir drawer lateral
  el.profile.addEventListener("click", () => {
    abrirDrawer();
  });

  // Drawer: click en scrim para cerrar
  el.drawerScrim.addEventListener("click", cerrarDrawer);

  // Drawer: delegación de clicks en acciones
  el.profileDrawer.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-drawer-action]');
    if (!btn) return;
    const action = btn.dataset.drawerAction;
    handleDrawerAction(action);
  });

  // Drawer: dropdown "Escanear en teléfono"
  const btnDropdown = document.getElementById("btnDropdownEscaneo");
  const submenuEscaneo = document.getElementById("submenuEscaneoTelefono");
  if (btnDropdown && submenuEscaneo) {
    let dropdownAbierto = false;
    btnDropdown.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropdownAbierto = !dropdownAbierto;
      submenuEscaneo.classList.toggle("open", dropdownAbierto);
      const arrow = btnDropdown.querySelector(".dropdown-arrow");
      if (arrow) arrow.classList.toggle("open", dropdownAbierto);
    });
    // Cerrar dropdown al hacer clic en cualquier otra parte del drawer
    el.profileDrawer.addEventListener("click", (e) => {
      if (!dropdownAbierto) return;
      const dentroDelDropdown = btnDropdown.contains(e.target) || submenuEscaneo.contains(e.target);
      if (!dentroDelDropdown) {
        dropdownAbierto = false;
        submenuEscaneo.classList.remove("open");
        const arrow = btnDropdown.querySelector(".dropdown-arrow");
        if (arrow) arrow.classList.remove("open");
      }
    });
  }

  // Drawer: seleccionar tema de la app
  el.profileDrawer.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-tema]');
    if (!btn) return;
    const claveTema = btn.dataset.tema;
    temaUsuario = claveTema;
    aplicarTema(claveTema);
    guardarTemaUsuario(currentUser.id, claveTema);
    toast(i18n.t('temaCambiado', {tema: claveTema.charAt(0).toUpperCase() + claveTema.slice(1)}));
  });

  // Drawer: click en "Ver perfil"
  el.drawerViewProfile.addEventListener("click", () => {
    cerrarDrawer();
    mostrarPerfilUsuario();
  });

  // Drawer: click en "Agregar cuenta"
  el.drawerAddAccount.addEventListener("click", () => {
    cerrarDrawer();
    el.modalUsers.classList.add("open");
    el.newUserName.focus();
  });

  // Drawer: click en "Cambiar foto"
  el.drawerChangeAvatar.addEventListener("click", () => {
    cerrarDrawer();
    el.inputAvatar.click();
  });

  // Avatar input change handler
  el.inputAvatar.addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const avatarDataUrl = reader.result;
      currentUser.avatar = avatarDataUrl;
      await actualizarAvatarUsuario(currentUser.id, avatarDataUrl);
      actualizarDrawerPerfil();
      // Update profile button in header
      if (currentUser.avatar) {
        el.profile.innerHTML = `<img src="${esc(currentUser.avatar)}" alt="" style="width:100%;height:100%;object-fit:cover;">`;
        el.profile.style.background = "transparent";
      } else {
        el.profile.textContent = (currentUser.nombre || "?").charAt(0).toUpperCase();
        el.profile.style.background = colorParaUsuario(currentUser.id);
      }
      toast(i18n.t('fotoActualizada'));
    };
    reader.readAsDataURL(file);
    el.inputAvatar.value = "";
  });

  // Nav
  [el.navInicio, el.navOperaciones, el.navBiblioteca, el.navCrear].forEach(b => {
    b.addEventListener("click", async (e) => {
      e.stopPropagation();
      cerrarPlaylistDetalle();
      if (!requiereUsuario()) return;
      pushNav(); // Registrar en historial para el botón atrás
      if (b === el.navInicio) { limpiarSeleccion(); view = "home"; tab = "all"; render(); }
      else if (b === el.navOperaciones) {
        el.modalOperaciones.classList.add("open");
      }
      else if (b === el.navBiblioteca) { limpiarSeleccion(); view = "library"; render(); }
      else if (b === el.navCrear) {
        el.modalCrearNav.classList.add("open");
      }
    });
  });

  // Botón Buscar (por tags con @)
  el.btnBuscar.addEventListener("click", (e) => {
    e.stopPropagation();
    cerrarPlaylistDetalle();
    pushNav(); // Registrar en historial para el botón atrás
    view = "buscar";
    tab = "buscar";
    terminoBusqueda = terminoBusqueda || "";
    updateGradientSelected();
    render();
  });

  // Modal sheet: Operaciones — acciones Importar / Descargar
  el.modalOperaciones.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-op]");
    if (!btn) return;
    const op = btn.dataset.op;
    el.modalOperaciones.classList.remove("open");
    if (op === "descargar") {
      if (yaAceptoDescargar()) {
        el.modalDescargarServicio.classList.add("open");
      } else {
        el.chkDescargarConfirmar.checked = false;
        el.btnDescargarConfirmarAceptar.disabled = true;
        el.modalDescargarConfirmar.classList.add("open");
      }
    } else if (op === "importar") {
      el.inputArchivos.click();
    }
  });

  // Modal sheet: Crear — acciones
  el.modalCrearNav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-op]");
    if (!btn) return;
    const op = btn.dataset.op;
    el.modalCrearNav.classList.remove("open");
    if (op === "escanearTelefono") {
      escanearAudiosTelefono();
    } else if (op === "importar") {
      el.inputArchivos.click();
    } else if (op === "crearPlaylist" || op === "crearAlbum") {
      const tipo = op === "crearAlbum" ? "album" : "playlist";
      const sel = $("crearTipo");
      const nom = $("crearNombre");
      const tags = $("crearTags");
      const nota = $("crearNota");
      if (!sel || !nom) return;
      editandoAlbumId = null;
      sel.disabled = false;
      sel.value = tipo;
      nom.value = "";
      tags.value = "";
      nota.value = "";
      $("modalCrearEntidadTitulo").textContent = tipo === "album" ? i18n.t('crearAlbumModal') : i18n.t('crearPlaylistModal');
      nom.placeholder = tipo === "album" ? i18n.t('placeholderCrearEntidad').split(" / ")[0] : i18n.t('placeholderCrearEntidad').split(" / ")[1];
      el.modalCrearEntidad.classList.add("open");
      nom.focus();
    }
  });

  // Cerrar modals sheet al hacer clic fuera del panel (en el fondo)
  el.modalOperaciones.addEventListener("click", (e) => {
    if (e.target === el.modalOperaciones) el.modalOperaciones.classList.remove("open");
  });
  el.modalCrearNav.addEventListener("click", (e) => {
    if (e.target === el.modalCrearNav) el.modalCrearNav.classList.remove("open");
  });

  function cerrarPlaylistDetalle() {
    playlistAbierta = null;
    shuffle = false;
    sort = false;
    sortKey = "nombre";
    sortInverted = false;
  }

  // Tabs
  document.querySelectorAll("[data-tab]").forEach(b => {
    on(b, "click", () => {
      tab = b.dataset.tab;
      view = "home";
      playlistAbierta = null;
      albumAbierta = null;
      cancionesMostradas = 10;
      updateGradientSelected();
      render();
    });
  });

  // Gradiente deslizante entre pestañas (efecto compartido entre los 4 tabs principales)
  const gradientGroup = document.querySelector(".gradient-group");
  const tabIndexMap = { all: 0, music: 1, playlists: 2, albums: 3, buscar: 4 };
  function updateGradientSelected() {
    if (!gradientGroup) return;
    gradientGroup.classList.add("has-selection");
    gradientGroup.style.setProperty("--selected", String(tabIndexMap[tab] ?? 0));
  }
  updateGradientSelected();

  // Click delegación en screen
  // Verifica que exista al menos un usuario antes de permitir cualquier acción.
  // Si no hay usuario, muestra un modal de advertencia y bloquea la acción.
  function requiereUsuario() {
    if (!dbLista) return true; // BD aún no lista: no se puede verificar
    if (currentUser) return true; // Ya hay usuario activo
    el.modalSinUsuario.classList.add("open");
    return false;
  }

  async function handleAction(e) {
    // No verificar dentro de los modales de usuario ni del modal de advertencia
    if (e.target.closest("#modalSinUsuario") || e.target.closest("#modalUsers")) return;
    if (!requiereUsuario()) return;
    // Pin de playlist: puede estar dentro del botón tile (como span), así que
    // hay que comprobarlo antes del closest("button") para no confundirlo con data-playlist.
    const pin = e.target.closest("[data-playlist-pin]");
    if (pin) {
      const id = +pin.dataset.playlistPin;
      if (!isNaN(id)) { await togglePlaylistPin(id); }
      return;
    }
    // Pin de selección (playlist): es un svg dentro del tile, no un button.
    const select = e.target.closest("[data-playlist-select]");
    if (select) {
      const id = +select.dataset.playlistSelect;
      if (!isNaN(id)) { toggleSeleccionPlaylist(id); }
      return;
    }
    const more = e.target.closest("[data-playlist-more]");
    if (more) {
      const id = +more.dataset.playlistMore;
      if (!isNaN(id)) { return openPlaylistMenu(id); }
    }
    const albumMore = e.target.closest("[data-album-more]");
    if (albumMore) {
      closeSheet();
      return abrirMenuAlbum();
    }

    // -------- Clic en género (desde vista now) --------
    const elGen = e.target.closest("[data-genero]");
    if (elGen) {
      const g = elGen.dataset.genero;
      if (noPreguntarBusqueda) {
        abrirBusquedaConTermino(g);
        return;
      }
      generoABuscar = g;
      tagABuscar = null;
      elModalConfirmarTexto.textContent = `¿Buscar canciones con el género "${esc(g)}"?`;
      elModalConfirmarBusqueda.classList.add("open");
      return;
    }
    // -------- Clic en tag (desde vista now) --------
    const elTag = e.target.closest("[data-tag]");
    if (elTag) {
      const t = elTag.dataset.tag;
      if (noPreguntarBusqueda) {
        abrirBusquedaConTermino("@" + t);
        return;
      }
      tagABuscar = t;
      generoABuscar = null;
      elModalConfirmarTexto.textContent = `¿Buscar canciones con el tag "@${esc(t)}"?`;
      elModalConfirmarBusqueda.classList.add("open");
      return;
    }
    // -------- Clic en +N de géneros (desde vista now) --------
    const elGenMas = e.target.closest("[data-genero-mas]");
    if (elGenMas) {
      const generosStr = elGenMas.dataset.generoMas;
      if (generosStr) {
        const generos = generosStr.split(",").map(g => g.trim()).filter(Boolean);
        mostrarListaGenerosTags("género", generos);
        return;
      }
    }
    // -------- Clic en +N de tags (desde vista now) --------
    const elTagMas = e.target.closest("[data-tag-mas]");
    if (elTagMas) {
      const tagsStr = elTagMas.dataset.tagMas;
      if (tagsStr) {
        const tags = tagsStr.split(",").map(t => t.trim()).filter(Boolean);
        mostrarListaGenerosTags("tag", tags);
        return;
      }
    }

    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;

    if (d.tab) { limpiarSeleccion(); tab = d.tab; view = "home"; playlistAbierta = null; albumAbierta = null; return render(); }
    if (d.action === "buscar") { limpiarSeleccion(); view = "buscar"; terminoBusqueda = ""; render(); return; }
    if (d.nav) {
      limpiarSeleccion();
      if (d.nav === "home") { view = "home"; playlistAbierta = null; render(); }
      else if (d.nav === "library") { view = "library"; render(); }
      return;
    }
    // -------- Selección múltiple --------
    if (d.songSelect) {
      toggleSeleccionCancion(+d.songSelect);
      return;
    }
    if (d.playlistSelect) {
      toggleSeleccionPlaylist(+d.playlistSelect);
      return;
    }
    // -------- Corazón directo (favorito) --------
    if (d.songFav) {
      await toggleFavorito(+d.songFav);
      render();
      return;
    }
    // -------- Nav de edición masiva --------
    if ("editFav" in d) {
      if (tipoSeleccion === 'playlist') {
        await accionMasivaPin();
      } else {
        await accionMasivaFavoritos();
      }
      return;
    }
    if ("editDetalles" in d) {
      await abrirEdicionMasiva();
      return;
    }
    if ("editEliminar" in d) {
      await accionMasivaEliminar();
      return;
    }
    if ("editQuitarPlaylist" in d) {
      await quitarCancionesDePlaylistMasivo(playlistAbierta);
      return;
    }
    if ("editCancelar" in d) {
      cancelarSeleccion();
      const scroller = el.scroll;
      if (scroller) scroller.scrollTop = 0;
      return;
    }
    if (d.album) return openAlbum(d.album);
    if (d.go) return go(d.go);
    if (d.cargarMas) {
      cancionesMostradas = Math.min(canciones.length, cancionesMostradas + CANCIONES_POR_LOTE);
      render();
      return;
    }
    if (d.playlist) {
      if (modoSeleccion) { toggleSeleccionPlaylist(+d.playlist); return; }
      return openPlaylist(+d.playlist);
    }
    if ("back" in d) return back();
    if (d.play) {
      if (modoSeleccion) {
        toggleSeleccionCancion(+d.play);
        return;
      }
      const ids = view === "playlist" ? playlistSongs().map(s => s.id)
        : view === "collection" ? collection(lastCollection).map(s => s.id)
        : view === "album" ? canciones.filter(s => s.album === albumAbierta).map(s => s.id)
        : canciones.map(s => s.id);
      return await start(+d.play, ids);
    }
    if (d.more) {
      if (modoSeleccion) return;
      return openSongMenu(+d.more);
    }
    if (d.playlistMore) {
      if (modoSeleccion) return;
      return openPlaylistMenu(+d.playlistMore);
    }
    if (d.playlistPin) {
      const id = +d.playlistPin;
      await togglePlaylistPin(id);
      render();
      return;
    }
    if (d.fav) {
      const id = +d.fav;
      await toggleFavorito(id);
      closeSheet();
      toast(i18n.t('favoritosActualizados'));
      return;
    }
    if (d.pick) {
      const id = +d.pick;
      const items = playlists.map(p => sheetItem("add", p.nombre + ((p.canciones || []).includes(id) ? " " + i18n.t('yaAgregada') : ''), `data-pick-target="${p.id}" data-pick-song="${id}"`)).join("");
      openSheet(i18n.t('agregarAPlaylist'), items || `<p class="empty">${i18n.t('noHayPlaylists')}</p>`);
      return;
    }
    if (d.pickTarget) {
      const pid = +d.pickTarget;
      const cid = +d.pickSong;
      b.disabled = true;
      try { await agregarCancionPlaylist(pid, cid); closeSheet(); await render(); toast(i18n.t('cancionAgregada')); }
      catch (e) { console.error("agregarCancionPlaylist:", e); toast(i18n.t('noSePudoAgregarCancion')); } finally { b.disabled=false; }
      return;
    }
    if (d.remove) {
      await quitarCancionDePlaylist(playlistAbierta, +d.remove);
      closeSheet();
      render();
      return;
    }
    if ("add" in d) return abrirSelectorCancionesParaPlaylist(playlistAbierta);
    if ("editPlaylist" in d) {
      if (tipoSeleccion !== 'song') return;
      abrirSelectorPlaylistParaSeleccion();
      return;
    }
    if (d.pickplTarget) {
      const pid = +d.pickplTarget;
      const ids = [...seleccionados].filter(id => !isNaN(id));
      if (!ids.length) { closeSheet(); return; }
      closeSheet();
      mostrarCargando(i18n.t('agregandoAPlaylist'));
      let agregadas = 0;
      try {
        for (const id of ids) { try { await agregarCancionPlaylist(pid, id); agregadas++; } catch (e) { console.error("agregarCancionPlaylistMasiva:", e); } }
        await render();
        toast(agregadas + " " + i18n.t('agregadoAPlaylist'));
      } finally {
        ocultarCargando();
      }
      return;
    }
    if (d.nowFav) { await toggleFavorito(+d.nowFav); updateNowControls(); return; }
    if ("nowShuffle" in d) return togglePlaybackShuffle();
    if ("nowRepeat" in d) { repeatMode=({off:'all',all:'one',one:'off'})[repeatMode]; precargarSiguiente(); updateNowControls(); return; }
    if ("nowQueue" in d) return openQueue();
    if (d.queueTrack) { const s=getSong(+d.queueTrack); closeSheet(); if (s) reproducirLocal(s); return; }
    if (d.songEdit) { const s=getSong(+d.songEdit); closeSheet(); if(s) await editarDetallesCancion(s); return; }
    if (d.songCover) { closeSheet(); cancelarSeleccion(); return cambiarPortada(+d.songCover); }
    if ("sort" in d) {
      abrirModalOrdenarPlaylist();
      return;
    }
    if (d.blacklistAdd) { closeSheet(); return toggleBlacklist(+d.blacklistAdd); }
    if (d.blacklistRemove) { closeSheet(); return toggleBlacklist(+d.blacklistRemove); }
    if ("playlistPlay" in d) {
      const ids = playlistSongs().map(s => s.id);
      if (ids.length) await start(ids[0], ids);
      return;
    }
    if ("albumPlay" in d) {
      const ids = canciones.filter(s => s.album === albumAbierta).map(s => s.id);
      const first = shuffle ? ids[Math.floor(Math.random()*ids.length)] : ids[0];
      if (ids.length) await start(first, ids);
      return;
    }
    if ("prev" in d) return skip(-1);
    if ("next" in d) return skip(1);
    if ("toggle" in d) return toggle();

    // Playlist actions from context menu / long press
    if (d.playlistTagEdit) { const p=playlists.find(x=>x.id===+d.playlistTagEdit); closeSheet(); if(p) await editarTagsPlaylist(p); return; }
    if (d.rename) {
      const p = playlists.find(x => x.id === +d.rename);
      if (!p) return;
      if (p.favoritos === true) { toast(i18n.t('playlistFavoritosNoSePuedeRenombrar')); return; }
      playlistRenombrarId = p.id;
      el.modalRenombrarNombre.value = p.nombre;
      el.modalRenombrarNombre.focus();
      el.modalRenombrarPlaylist.classList.add("open");
      closeSheet();
      return;
    }
    if (d.cover) {
      const p = playlists.find(x => x.id === +d.cover);
      if (!p) return;
      if (p.favoritos === true) { toast(i18n.t('portadaFavoritosNoSePuedeCambiar')); return; }
      closeSheet();
      cambiarPortada(+d.cover);
      return;
    }
    if (d.deletePlaylist) {
      const p = playlists.find(x => x.id === +d.deletePlaylist);
      if (!p) return;
      if (p.favoritos === true) {
        toast(i18n.t('playlistFavoritosNoSePuedeEliminar'));
        return;
      }
      if (confirm(i18n.t('eliminarPlaylistConfirmacion', {nombre: p.nombre}))) {
        await new Promise((resolve) => {
          const tx = db.transaction("canciones", "readwrite");
          const req = tx.objectStore("canciones").delete(p.id);
          req.onsuccess = resolve;
        });
        closeSheet();
        toast(i18n.t('playlistEliminada'));
        if (playlistAbierta === p.id) { playlistAbierta = null; view = "home"; }
        render();
      }
      return;
    }

    // Profile actions
    if (d.profileAction) {
      const action = d.profileAction;
      closeSheet();
      if (action === "usuarios") el.modalUsers.classList.add("open");
      if (action === "carpeta") configurarCarpeta();
      if (action === "refrescar") { caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => { toast(i18n.t('cacheLimpiada')); location.reload(); }); }
      if (action === "hardRefresh") { location.reload(); }
      if (action === "paypal") {
        // Abre el modal de PayPal si existe
        mostrarDialogoPaypal();
      }
      return;
    }
  }
  el.screen.addEventListener("click", handleAction);
  el.sheetContent.addEventListener("click", handleAction);
  // Nav de edición masiva (está fuera de #screen, necesita listener propio)
  if (el.navEditContainer) el.navEditContainer.addEventListener("click", handleAction);
  // Nav principal (también fuera de #screen, necesita listener propio)
  const bottomNav = document.querySelector(".bottom-nav");
  if (bottomNav) bottomNav.addEventListener("click", handleAction);

  // ---------- Swipe horizontal en portadas con efecto flip (carátula <-> artista) ----------
  let swipeStartX = 0;
  let swipeStartY = 0;
  let flipTarget = null;
  const SWIPE_UMBRAL = 50;

  el.screen.addEventListener("touchstart", (e) => {
    const flip = e.target.closest(".cover-flip");
    if (!flip) return;
    flipTarget = flip;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
  }, { passive: true });

  el.screen.addEventListener("touchend", (e) => {
    if (!flipTarget) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - swipeStartX;
    const dy = touch.clientY - swipeStartY;
    // Solo swipe horizontal: el movimiento X debe ser mayor que el Y y superar el umbral
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_UMBRAL) {
      flipTarget.classList.toggle("flipped");
    }
    flipTarget = null;
    swipeStartX = 0;
    swipeStartY = 0;
  }, { passive: true });

  // Modal Crear
  on(el.btnCrearPlaylist, "click", async () => {
    await crearPlaylist(el.nuevaPlaylist.value);
    el.nuevaPlaylist.value = "";
    el.modalCrear.classList.remove("open");
  });

  on(el.btnSubirCancionModal, "click", () => {
    el.modalCrear.classList.remove("open");
    el.inputArchivos.click();
  });

  on(el.modalCrear, "click", (e) => {
    if (e.target === el.modalCrear) el.modalCrear.classList.remove("open");
  });

  // Modal Usuarios
  on(el.btnCreateUser, "click", async () => await crearUsuario(el.newUserName.value));
  on(el.modalUsers, "click", (e) => {
    if (e.target === el.modalUsers) el.modalUsers.classList.remove("open");
  });

  // Modal advertencia: no hay usuario creado
  on(el.btnSinUsuarioCerrar, "click", () => {
    el.modalSinUsuario.classList.remove("open");
  });
  on(el.btnSinUsuarioCrear, "click", () => {
    el.modalSinUsuario.classList.remove("open");
    el.modalUsers.classList.add("open");
  });
  on(el.modalSinUsuario, "click", (e) => {
    if (e.target === el.modalSinUsuario) el.modalSinUsuario.classList.remove("open");
  });

  // Subida de archivos
  on(el.inputArchivos, "change", subirCanciones);
  on(el.inputCarpetaMasiva, "change", importarCarpetaMasiva);

  // Modal carpeta
  on(el.btnCarpetaOk, "click", () => el.modalCarpeta.classList.remove("open"));
  on(el.btnCarpetaConfigurar, "click", async () => {
    el.modalCarpeta.classList.remove("open");
    await configurarCarpeta();
  });
  on(el.modalCarpeta, "click", (e) => {
    if (e.target === el.modalCarpeta) el.modalCarpeta.classList.remove("open");
  });


  // Modal renombrar playlist
  on(el.modalRenombrarGuardar, "click", async () => {
    const nuevo = el.modalRenombrarNombre.value.trim();
    const nota = el.modalRenombrarNota.value.trim();
    if (!nuevo) { toast(i18n.t('escribeNombre')); return; }
    if (nuevo === "Favoritos") { toast(i18n.t('playlistNoPuedeLlamarseFavoritos')); return; }
    if (await playlistNombreExistente(nuevo, playlistRenombrarId)) { toast(i18n.t('playlistYaExiste')); return; }
    const p = playlists.find(x => x.id === playlistRenombrarId);
    if (!p) { el.modalRenombrarPlaylist.classList.remove("open"); return; }
    p.nombre = nuevo;
    p.nota = nota.length > 64 ? nota.slice(0, 64) : nota;
    await new Promise((resolve) => {
      const tx = db.transaction("canciones", "readwrite");
      const req = tx.objectStore("canciones").put(p);
      req.onsuccess = resolve;
    });
    el.modalRenombrarPlaylist.classList.remove("open");
    playlistRenombrarId = null;
    toast(i18n.t('playlistRenombrada'));
    invalidarCacheListarTodo();
    datosVersion++;
    render();
  });
  on(el.modalRenombrarCancelar, "click", () => {
    el.modalRenombrarPlaylist.classList.remove("open");
    playlistRenombrarId = null;
  });
  on(el.modalRenombrarPlaylist, "click", (e) => {
    if (e.target === el.modalRenombrarPlaylist) { el.modalRenombrarPlaylist.classList.remove("open"); playlistRenombrarId = null; }
  });

  // Modal editar tags de playlist
  on(el.modalEditarTagsGuardar, "click", async () => {
    const input = el.modalEditarTagsInput.value.trim();
    const tags = input ? input.split(",").map(t => t.trim()).filter(Boolean) : [];
    const nota = el.modalEditarPlaylistNota.value.trim();
    const p = playlists.find(x => x.id === playlistTagsId);
    if (!p) { el.modalEditarTagsPlaylist.classList.remove("open"); return; }
    p.tags = tags;
    p.nota = nota.length > 64 ? nota.slice(0, 64) : nota;
    await new Promise((resolve) => {
      const tx = db.transaction("canciones", "readwrite");
      const req = tx.objectStore("canciones").put(p);
      req.onsuccess = resolve;
    });
    el.modalEditarTagsPlaylist.classList.remove("open");
    playlistTagsId = null;
    toast(i18n.t('tagsActualizados'));
    invalidarCacheListarTodo();
    datosVersion++;
    render();
  });
  on(el.modalEditarTagsCancelar, "click", () => {
    el.modalEditarTagsPlaylist.classList.remove("open");
    playlistTagsId = null;
  });
  on(el.modalEditarTagsPlaylist, "click", (e) => {
    if (e.target === el.modalEditarTagsPlaylist) { el.modalEditarTagsPlaylist.classList.remove("open"); playlistTagsId = null; }
  });

  // Modal tags al crear playlist
  on(el.modalTagsGuardar, "click", async () => {
    const input = el.modalTagsInput.value.trim();
    const tags = input ? input.split(",").map(t => t.trim()).filter(Boolean) : [];
    const p = playlists.find(x => x.nombre === crearPlaylistNombre && x.tipo === "playlist" && x.usuarioId === currentUser?.id);
    if (!p) { el.modalTagsCrearPlaylist.classList.remove("open"); crearPlaylistNombre = null; return; }
    p.tags = tags;
    await new Promise((resolve) => {
      const tx = db.transaction("canciones", "readwrite");
      const req = tx.objectStore("canciones").put(p);
      req.onsuccess = resolve;
    });
    el.modalTagsCrearPlaylist.classList.remove("open");
    crearPlaylistNombre = null;
    render();
  });
  on(el.modalTagsCancelar, "click", () => {
    el.modalTagsCrearPlaylist.classList.remove("open");
    crearPlaylistNombre = null;
  });
  on(el.modalTagsCrearPlaylist, "click", (e) => {
    if (e.target === el.modalTagsCrearPlaylist) { el.modalTagsCrearPlaylist.classList.remove("open"); crearPlaylistNombre = null; }
  });

  // Modal eliminar canción
  on(el.modalEliminarAceptar, "click", async () => {
    const id = cancionEliminarId;
    if (!id) { el.modalEliminarCancion.classList.remove("open"); return; }
    try {
      await new Promise((resolve,reject)=>{
        const tx=db.transaction(['canciones','favoritos'],'readwrite'); const store=tx.objectStore('canciones');
        store.delete(id);
        for(const p of playlists) if((p.canciones||[]).includes(id)) store.put({...p,canciones:p.canciones.filter(x=>x!==id)});
        const req=tx.objectStore('favoritos').openCursor(); req.onsuccess=()=>{const cursor=req.result;if(cursor){if(cursor.value.cancionId===id) cursor.delete();cursor.continue();}};
        tx.oncomplete=resolve;tx.onerror=reject;tx.onabort=reject;
      });
      if(currentTrack?.id===id){++playbackToken;cancelarReloj();detenerAudio();if(view==='now')view=nowReturn;}
      else {if(playlistActiva)playlistActiva=playlistActiva.filter(x=>x!==id);queueOriginal=queueOriginal.filter(x=>x!==id);clearPreload();}
      recientesIds=recientesIds.filter(x=>x!==id);
      el.modalEliminarCancion.classList.remove("open");
      cancionEliminarId = null;
      invalidarCacheListarTodo();
      datosVersion++;
      await render();
      toast(i18n.t('cancionEliminadaDeAuralis'));
    } catch (e) { console.error("eliminarCancion:", e); toast(i18n.t('noSePudoEliminarCancion')); el.modalEliminarCancion.classList.remove("open"); cancionEliminarId = null; }
  });
  on(el.modalEliminarCancelar, "click", () => {
    el.modalEliminarCancion.classList.remove("open");
    cancionEliminarId = null;
  });
  on(el.modalEliminarCancion, "click", (e) => {
    if (e.target === el.modalEliminarCancion) { el.modalEliminarCancion.classList.remove("open"); cancionEliminarId = null; }
  });

  // FAB: crear playlist o álbum según el tab activo
  on(el.fabCrearPlaylist, "click", async () => {
    const tipo = tab === "albums" ? "album" : "playlist";
    const sel = $("crearTipo");
    const nom = $("crearNombre");
    const tags = $("crearTags");
    if (!sel || !nom) return;
    editandoAlbumId = null;
    sel.disabled = false;
    sel.value = tipo;
    nom.value = "";
    tags.value = "";
    $("modalCrearEntidadTitulo").textContent = tipo === "album" ? i18n.t('crearAlbumModal') : i18n.t('crearPlaylistModal');
    nom.placeholder = tipo === "album" ? i18n.t('placeholderCrearEntidad').split(" / ")[0] : i18n.t('placeholderCrearEntidad').split(" / ")[1];
    el.modalCrearEntidad.classList.add("open");
    nom.focus();
  });
  on($("btnCrearEntidadCancelar"), "click", () => el.modalCrearEntidad.classList.remove("open"));
  on(el.modalCrearEntidad, "click", (e) => { if (e.target === el.modalCrearEntidad) el.modalCrearEntidad.classList.remove("open"); });
  on($("btnCrearEntidad"), "click", async () => {
    const sel = $("crearTipo");
    const nom = $("crearNombre");
    const tags = $("crearTags");
    const nota = $("crearNota");
    const tipo = sel.value;
    const nombre = nom.value.trim();
    const tagsLista = tags.value.split(",").map(t => t.trim()).filter(Boolean);
    const notaTexto = nota.value.trim();
    if (!nombre) { toast(i18n.t('escribeNombre')); return; }
    el.modalCrearEntidad.classList.remove("open");
    if (editandoAlbumId && tipo === "album") {
      await editarAlbum(editandoAlbumId, nombre, tagsLista, notaTexto);
      editandoAlbumId = null;
      const sel2 = $("crearTipo");
      if (sel2) sel2.disabled = false;
    } else if (tipo === "playlist") await crearPlaylistConTags(nombre, tagsLista, notaTexto);
    else await crearAlbum(nombre, tagsLista, notaTexto);
    nom.value = "";
    tags.value = "";
    nota.value = "";
  });

  // ---------- Configurar carpeta (File System Access API) ----------
  let directorioConfigurado = null; // FileSystemDirectoryHandle | { name, _safUri } | { name, _nativePath } | { name, _pickerFiles }
  let escaneoEnProgreso = false; // Guardia para evitar escaneos concurrentes

  async function cargarDirectorioConfigurado() {
    if (!dbLista || !currentUser) return;
    try {
      const tx = db.transaction("usuarios", "readonly");
      const store = tx.objectStore("usuarios");
      const user = await new Promise((resolve) => {
        const req = store.get(currentUser.id);
        req.onsuccess = () => resolve(req.result);
      });
      // Restaurar datos de carpeta (puede ser File System Access API, SAF URI o legacy)
      if (user) {
        currentUser.nombreCarpetaConfigurada = user.nombreCarpetaConfigurada;
        currentUser.carpetaConfigurada = user.carpetaConfigurada;
        // Si hay SAF URI guardado (nuevo sistema persistente Android), restaurar para UI y reescaneo
        if (user._safUri) {
          // Refrescar nombre desde la URI SAF para corregir nombres basura guardados previamente
          let folderName = user.nombreCarpetaConfigurada;
          if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SafFs) {
            try {
              const dirResult = await window.Capacitor.Plugins.SafFs.listDirectory({ uri: user._safUri });
              if (dirResult.dirName && !dirResult.dirName.includes("%3A")) {
                folderName = dirResult.dirName;
                console.log("[cargarDirectorioConfigurado] Nombre refrescado desde SAF:", folderName);
              }
            } catch (e) {
              console.warn("[cargarDirectorioConfigurado] No se pudo refrescar nombre:", e);
            }
          }
          directorioConfigurado = { name: folderName, _safUri: user._safUri };
          // Actualizar también en currentUser e IndexedDB si cambió
          if (folderName !== user.nombreCarpetaConfigurada) {
            currentUser.nombreCarpetaConfigurada = folderName;
            try {
              const txW = db.transaction("usuarios", "readwrite");
              const storeW = txW.objectStore("usuarios");
              user.nombreCarpetaConfigurada = folderName;
              storeW.put(user);
            } catch (e) { console.warn("No se pudo guardar carpeta configurada", e); }
          }
        }
        // Si hay path nativo guardado (legacy), restaurar directorioConfigurado para UI
        else if (user._nativePath) {
          directorioConfigurado = { name: user.nombreCarpetaConfigurada, _nativePath: user._nativePath };
        }
      }
    } catch (e) {
      console.warn("No se pudo cargar directorio configurado", e);
    }
  }

  async function guardarDirectorioConfigurado(handle) {
    if (!dbLista || !currentUser) return;

    const tx = db.transaction("usuarios", "readwrite");
    const store = tx.objectStore("usuarios");
    const user = await new Promise((resolve) => {
      const req = store.get(currentUser.id);
      req.onsuccess = () => resolve(req.result);
    });
    if (user) {
      user.nombreCarpetaConfigurada = handle.name;
      user.carpetaConfigurada = true;
      // Guardar SAF URI si existe (nuevo sistema persistente Android)
      if (handle._safUri) {
        user._safUri = handle._safUri;
      }
      // Guardar path nativo si existe (para picker nativo Android legacy)
      if (handle._nativePath) {
        user._nativePath = handle._nativePath;
      }
      // Actualizar también currentUser para reflejo inmediato en UI
      currentUser.nombreCarpetaConfigurada = handle.name;
      currentUser.carpetaConfigurada = true;
      if (handle._safUri) {
        currentUser._safUri = handle._safUri;
      }
      if (handle._nativePath) {
        currentUser._nativePath = handle._nativePath;
      }
      await new Promise((resolve) => {
        const req = store.put(user);
        req.onsuccess = resolve;
      });
    }
  }

  async function solicitarPermisoDirectorio(handle, modo = "read") {
    try {
      const estado = await handle.queryPermission({ mode: modo });
      if (estado === "granted") return true;
      const nuevoEstado = await handle.requestPermission({ mode: modo });
      return nuevoEstado === "granted";
    } catch (e) {
      console.warn("Error solicitando permiso", e);
      return false;
    }
  }

  // Escanear directorio configurado (SAF, File System Access API, o legacy)
  // Devuelve number (legacy) u object con stats { nuevos, duplicados, incompatibles, errores, totalEncontrados, ... }
  async function escanearDirectorioConfigurado() {
    console.log("[escanearDirectorioConfigurado] INICIO, directorioConfigurado:", directorioConfigurado ? { name: directorioConfigurado.name, hasSafUri: !!directorioConfigurado._safUri, hasNativePath: !!directorioConfigurado._nativePath } : null);
    if (!directorioConfigurado) return 0;

    actualizarBarraEscaneo(true, 0, "Escaneando biblioteca…");

    // Si es SAF URI (nuevo sistema persistente Android), usar plugin SafFs
    if (directorioConfigurado._safUri) {
      return await escanearDirectorioSaf(directorioConfigurado._safUri);
    }

    // Si es picker nativo con archivos (_pickerFiles), abrir picker para agregar más
    if (directorioConfigurado._pickerFiles) {
      // configurarCarpetaNativo ya muestra toast internamente
      await configurarCarpetaNativo();
      actualizarBarraEscaneo(false);
      return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 0, totalEncontrados: 0 };
    }

    // Si es picker nativo legacy (tiene _nativePath), ya no soportado
    if (directorioConfigurado._nativePath) {
      toast("Reescaneo no disponible para carpeta legacy. Use 'Cambiar carpeta'.");
      actualizarBarraEscaneo(false);
      return 0;
    }

    // File System Access API (desktop/Chrome)
    const tienePermiso = await solicitarPermisoDirectorio(directorioConfigurado, "read");
    if (!tienePermiso) {
      toast("Permiso denegado para acceder a la carpeta configurada");
      actualizarBarraEscaneo(false);
      return 0;
    }

    // Guardia anti-concurrencia para FSA API también
    if (escaneoEnProgreso) {
      console.warn("[escanearDirectorioConfigurado] Escaneo ya en progreso");
      actualizarBarraEscaneo(false);
      return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 0, totalEncontrados: 0, yaEnProgreso: true };
    }
    escaneoEnProgreso = true;

    try {
      let nuevos = 0;
      let duplicados = 0;
      let incompatibles = 0;
      let errores = 0;
      let totalEncontrados = 0;

      // Cargar canciones existentes UNA SOLA VEZ antes del bucle (no dentro de cada iteración)
      const existingSongs = await new Promise((resolve, reject) => {
        const tx = db.transaction("canciones", "readonly");
        const req = tx.objectStore("canciones").getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      const existingKeys = new Set(existingSongs.map(c => c.nombre.replace(/\.[^/.]+$/, "")));
      console.log("[escanearDirectorioConfigurado] Canciones existentes en BD:", existingKeys.size);

      try {
        for await (const [name, entry] of directorioConfigurado.entries()) {
          totalEncontrados++;
          if (totalEncontrados % 10 === 0) {
            actualizarBarraEscaneo(true, undefined, `Escaneando… (${totalEncontrados} archivos)`);
          }
          if (entry.kind === "file" && name.match(/\.(mp3|flac|wav|ogg|m4a|aac)$/i)) {
            const nombreSinExt = name.replace(/\.[^/.]+$/, "");
            // Verificar duplicado usando Set (O(1) en lugar de O(n) por archivo)
            if (existingKeys.has(nombreSinExt)) {
              duplicados++;
              continue;
            }

            const file = await entry.getFile();
            try {
              const dur = await obtenerDuracion(file);
              const archivoGuardado = await prepararArchivoParaGuardar(file);
              const tx = db.transaction("canciones", "readwrite");
              await new Promise((res, rej) => {
                const req = tx.objectStore("canciones").add({
                  nombre: nombreSinExt,
                  artista: "Desconocido",
                  album: null,
                  duracion: dur,
                  tipo: "cancion",
                  ...archivoGuardado,
                  fechaAgregado: Date.now(),
                  tamano: file.size,
                });
                req.onsuccess = () => {
                  existingKeys.add(nombreSinExt); // Actualizar Set para siguientes iteraciones
                  res();
                };
                req.onerror = rej;
              });
              nuevos++;
            } catch (e) {
              console.warn("Error agregando", name, e);
              errores++;
            }
          } else if (entry.kind === "file") {
            incompatibles++;
          }
        }
      } catch (e) {
        console.error("Error escaneando directorio", e);
        errores++;
      }

      return { nuevos, duplicados, incompatibles, errores, totalEncontrados };
    } finally {
      escaneoEnProgreso = false;
      actualizarBarraEscaneo(false);
    }
  }

  async function configurarCarpeta() {
    if (!dbLista) { toast("BD no lista"); return; }

    // Verificar soporte File System Access API
    // En Android nativo (Capacitor), usar SAF explícitamente via plugin nativo
    // No depender de showDirectoryPicker que no tiene UI en WebView
    const isCapacitor = window.Capacitor && window.Capacitor.isNativePlatform();
    if (isCapacitor) {
      console.log("[configurarCarpeta] Plataforma nativa detectada, usando picker SAF nativo");
      return await configurarCarpetaNativo();
    }

    const tieneAPI = "showDirectoryPicker" in window;
    console.log("[configurarCarpeta] showDirectoryPicker in window:", tieneAPI);

    if (!tieneAPI) {
      toast("Tu navegador no soporta selección de carpeta persistente.");
      console.log("[configurarCarpeta] API no soportada, usando fallback legacy");
      return configurarCarpetaLegacy();
    }

    try {
      toast("Selecciona la carpeta de tu biblioteca musical…");
      console.log("[configurarCarpeta] Llamando showDirectoryPicker...");
      const handle = await window.showDirectoryPicker({ mode: "read" });
      console.log("[configurarCarpeta] Handle obtenido:", handle);
      const tienePermiso = await solicitarPermisoDirectorio(handle, "read");
      console.log("[configurarCarpeta] Permiso:", tienePermiso);
      if (!tienePermiso) {
        toast("Permiso denegado. No se puede configurar la carpeta.");
        return;
      }

      directorioConfigurado = handle;
      await guardarDirectorioConfigurado(handle);

      // Escanear inmediatamente
      toast(`Escaneando "${handle.name}"…`);
      const resultado = await escanearDirectorioConfigurado();
      await render();

      // Manejar resultado (number legacy u object stats)
      if (typeof resultado === 'object' && resultado !== null) {
        const stats = resultado;
        if (stats.yaEnProgreso) {
          toast(i18n.t('escaneoEnCurso'));
          return;
        }

        const partes = [];
        if (stats.nuevos > 0) partes.push(`${stats.nuevos} nueva(s)`);
        if (stats.duplicados > 0) partes.push(`${stats.duplicados} ya existía(n)`);
        if (stats.incompatibles > 0) partes.push(`${stats.incompatibles} incompatible(s)`);
        if (stats.errores > 0) partes.push(`${stats.errores} con error`);

        const mensaje = partes.length > 0
          ? `Carpeta configurada: "${handle.name}". ${partes.join(", ")}.`
          : `Carpeta configurada: "${handle.name}". Sin cambios.`;
        toast(mensaje);
      } else {
        // Formato legacy (number) - mantener compatibilidad
        const count = resultado;
        toast(`Carpeta configurada: "${handle.name}". ${count} canción(es) nueva(s) agregada(s).`);
      }
    } catch (e) {
      // Distinguir cancelación del usuario de error real
      if (e.name === "AbortError") {
        console.log("[configurarCarpeta] Usuario canceló selección (AbortError)");
        return;
      }
      console.error("Error configurando carpeta", e);
      toast("Error al configurar la carpeta: " + e.message);
    }
  }

  // Picker nativo via Capacitor plugin (@capawesome/capacitor-file-picker) + plugin custom SafFs
  // Usa pickDirectory para obtener URI SAF persistente de una CARPETA real
  async function configurarCarpetaNativo() {
    try {
      console.log("[Auralis][SAF] Build:", BUILD_ID);
      const { FilePicker } = window.Capacitor.Plugins;
      console.log("[configurarCarpetaNativo] Abriendo selector de CARPETA (pickDirectory)...");
      const result = await FilePicker.pickDirectory();
      if (!result?.path) {
        toast("No se seleccionó carpeta");
        return;
      }
      console.log("[configurarCarpetaNativo] SAF URI obtenida:", result.path);

      // Obtener nombre legible de la carpeta usando el plugin
      let folderName = "Carpeta";
      try {
        const dirResult = await window.Capacitor.Plugins.SafFs.listDirectory({ uri: result.path });
        folderName = dirResult.dirName || "Carpeta";
      } catch (e) {
        console.warn("[configurarCarpetaNativo] No se pudo obtener nombre de carpeta:", e);
        // Fallback: decodificar del URI
        try {
          const decoded = decodeURIComponent(result.path.split("/").pop() || "");
          folderName = decoded.split(":").pop() || decoded;
        } catch (e) { console.warn("No se pudo decodificar ruta de carpeta", e); }
      }

      // Obtener permiso persistente ANTES de guardar la configuración
      const permisoOk = await obtenerPermisoSaf(result.path);
      if (!permisoOk) {
        toast("No se pudo obtener permiso de lectura persistente. Vuelve a intentarlo.");
        return;
      }

      // Guardar la URI SAF para uso futuro (persistente) solo si el permiso se obtuvo
      directorioConfigurado = { name: folderName, _safUri: result.path };
      await guardarDirectorioConfigurado({ name: folderName, _safUri: result.path });

      const stats = await escanearDirectorioSaf(result.path);

      await render();

      // Manejar resultado del escaneo con mensajes precisos
      if (stats.yaEnProgreso) {
        toast(i18n.t('escaneoEnCurso'));
        return;
      }

      if (stats.error === "plugin_no_disponible") {
        toast("El plugin de almacenamiento nativo no está disponible");
        return;
      }

      if (stats.error === "permiso_expirado") {
        // toast ya se mostró dentro de la función
        return;
      }

      if (stats.totalEncontrados === 0) {
        toast("La carpeta no contiene archivos");
        return;
      }

      if (stats.totalEncontrados > 0 && stats.nuevos === 0 && stats.duplicados === 0 && stats.incompatibles === stats.totalEncontrados) {
        toast("La carpeta no contiene archivos de audio compatibles");
        return;
      }

      const partes = [];
      if (stats.nuevos > 0) partes.push(`${stats.nuevos} nueva(s)`);
      if (stats.duplicados > 0) partes.push(`${stats.duplicados} ya existía(n)`);
      if (stats.incompatibles > 0) partes.push(`${stats.incompatibles} incompatible(s)`);
      if (stats.errores > 0) partes.push(`${stats.errores} con error`);

      const mensaje = partes.length > 0
        ? `Carpeta: "${folderName}". ${partes.join(", ")}.`
        : `Carpeta configurada: "${folderName}". Sin cambios.`;

      toast(mensaje);
    } catch (e) {
      console.error("[configurarCarpetaNativo] Error:", e);
      toast("Error con picker nativo: " + e.message);
      return configurarCarpetaLegacy();
    }
  }

  // Obtener permiso persistente para URI SAF
  // Devuelve true si el permiso se obtuvo correctamente, false en caso contrario
  async function obtenerPermisoSaf(safUri) {
    try {
      console.log("[Auralis][SAF] Solicitando permiso persistente para:", safUri);
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SafFs) {
        const result = await window.Capacitor.Plugins.SafFs.getUriPermission({ uri: safUri });
        // Verificar explícitamente la propiedad success devuelta por el plugin nativo
        if (result && result.success === true) {
          console.log("[Auralis][SAF] Permiso de lectura: true");
          console.log("[Auralis][SAF] Permiso persistente: true");
          return true;
        } else {
          console.warn("[Auralis][SAF] Plugin no devolvió success=true:", result);
          console.log("[Auralis][SAF] Permiso persistente: false");
          return false;
        }
      } else {
        console.warn("[Auralis][SAF] Plugin SafFs no disponible al solicitar permiso");
        return false;
      }
    } catch (e) {
      console.error("[Auralis][SAF] Error obteniendo permiso persistente:", e);
      return false;
    }
  }

  // Escanear directorio SAF usando plugin custom
  // Devuelve objeto con estadísticas detalladas: { nuevos, duplicados, incompatibles, errores, totalEncontrados }
  async function escanearDirectorioSaf(safUri) {
    if (!dbLista) {
      console.log("[Auralis][SAF] BD no lista");
      return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 0, totalEncontrados: 0 };
    }

    // Guardia anti-concurrencia
    if (escaneoEnProgreso) {
      console.warn("[Auralis][SAF] Escaneo ya en progreso, ignorando solicitud duplicada");
      return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 0, totalEncontrados: 0, yaEnProgreso: true };
    }
    escaneoEnProgreso = true;
    actualizarBarraEscaneo(true, 0, "Eliminando duplicados de la biblioteca…");

    // Eliminar duplicados antes de escanear (consistencia con escanearAudiosTelefono)
    try {
      const res = await eliminarDuplicadosDeBiblioteca();
      console.log("[Auralis][SAF] Duplicados eliminados:", res.eliminadas, "canciones");
    } catch (e) {
      console.error("[Auralis][SAF] Error eliminando duplicados:", e);
    }

    actualizarBarraEscaneo(true, 0, "Escaneando biblioteca…");

    try {
      console.log("[Auralis][SAF] Build:", BUILD_ID);
      console.log("[Auralis][SAF] Inicio de escaneo");
      console.log("[Auralis][SAF] URI recibida:", safUri);

      // Verificar disponibilidad real del plugin
      const plugin = window.Capacitor?.Plugins?.SafFs;
      console.log("[Auralis][SAF] Plugin disponible:", !!plugin);
      if (!plugin) {
        console.error("[Auralis][SAF] Plugin SafFs no disponible");
        toast("El plugin nativo de almacenamiento no está disponible");
        return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 1, totalEncontrados: 0, error: "plugin_no_disponible" };
      }

      // Listar archivos recursivamente
      let result;
      try {
        result = await plugin.listDirectory({ uri: safUri, recursive: true });
        console.log("[Auralis][SAF] Directorio accesible: true");
        console.log("[Auralis][SAF] Plugin version:", result?.pluginVersion || "desconocida");
      } catch (e) {
        console.error("[Auralis][SAF] Error listando directorio:", e);
        // Verificar si es error de permisos
        const msg = String(e?.message || e).toLowerCase();
        if (msg.includes("permission") || msg.includes("permiso") || msg.includes("security")) {
          console.log("[Auralis][SAF] Permiso de lectura: EXPIRADO");
          toast("El permiso de lectura ha expirado. Vuelve a configurar la carpeta.");
          return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 1, totalEncontrados: 0, error: "permiso_expirado" };
        }
        toast("No se pudo leer la carpeta: " + (e?.message || e));
        return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 1, totalEncontrados: 0, error: String(e) };
      }

      const files = result?.files || [];
      console.log("[Auralis][SAF] Archivos encontrados:", files.length);
      console.log("[Auralis][SAF] Muestra:", files.slice(0, 10).map(f => ({ name: f.name, mimeType: f.mimeType, uri: f.uri ? 'sí' : 'no', size: f.size })));

      if (files.length === 0) {
        toast("La carpeta no contiene archivos");
        return { nuevos: 0, duplicados: 0, incompatibles: 0, errores: 0, totalEncontrados: 0 };
      }

      // Filtrar solo archivos de audio por extensión Y MIME type
      const audioExtensions = /\.(mp3|flac|wav|ogg|m4a|aac)$/i;
      const audioMimeTypes = /^audio\/(mpeg|flac|wav|ogg|mp4|aac|x-m4a)$/i;
      const audioFiles = files.filter(f =>
        f.name?.match(audioExtensions) || f.mimeType?.match(audioMimeTypes)
      );
      const incompatibles = files.length - audioFiles.length;
      console.log("[Auralis][SAF] Archivos de audio:", audioFiles.length, "Incompatibles:", incompatibles);

      if (audioFiles.length === 0) {
        toast("La carpeta no contiene archivos de audio compatibles");
        return { nuevos: 0, duplicados: 0, incompatibles, errores: 0, totalEncontrados: files.length };
      }

      // Cargar canciones existentes UNA SOLA VEZ para detectar duplicados (evita getAll() por archivo)
      const existingSongs = await new Promise((resolve, reject) => {
        const tx = db.transaction("canciones", "readonly");
        const req = tx.objectStore("canciones").getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      const existingKeys = new Set(existingSongs.map(c => {
        const nombreSinExt = c.nombre.replace(/\.[^/.]+$/, "");
        return nombreSinExt; // solo nombre, sin tamano (canciones pre-existentes pueden no tenerlo)
      }));
      console.log("[Auralis][SAF] Canciones existentes en BD:", existingKeys.size);

      let nuevos = 0;
      let duplicados = 0;
      let errores = 0;
      const erroresDetalle = [];

      const totalAudio = audioFiles.length;
      let procesados = 0;

      for (const file of audioFiles) {
        if (!file.uri) {
          console.warn("[Auralis][SAF] Archivo sin URI, saltando:", file.name);
          errores++;
          erroresDetalle.push({ archivo: file.name, error: "sin_uri" });
          procesados++;
          const pct = Math.round((procesados / totalAudio) * 100);
          actualizarBarraEscaneo(true, pct, `Escaneando ${procesados} de ${totalAudio}…`);
          continue;
        }

        // Verificar duplicado usando Set (O(1) en lugar de O(n) por archivo)
        const key = file.name.replace(/\.[^/.]+$/, "");
        if (existingKeys.has(key)) {
          duplicados++;
          continue;
        }

        let tempFileUri = null;
        try {
          const fileUri = file.uri;
          console.log("[Auralis][SAF] Leyendo archivo:", file.name, "(" + file.size + " bytes)");

          // Leer archivo via plugin custom → devuelve file:// URI temporal
          const readResult = await plugin.readFile({ uri: fileUri });
          tempFileUri = readResult?.fileUri;
          const fileSize = readResult?.size;
          if (!tempFileUri) throw new Error("Sin URI de archivo temporal");

          // MIME type según extensión
          const ext = file.name.toLowerCase().split('.').pop();
          const mimeMap = { mp3: 'audio/mpeg', flac: 'audio/flac', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', aac: 'audio/aac' };
          const mimeType = mimeMap[ext] || 'audio/mpeg';

          // Convertir file:// URI usando Capacitor.convertFileSrc() antes de fetch
          const fetchUri = window.Capacitor?.convertFileSrc
            ? window.Capacitor.convertFileSrc(tempFileUri)
            : tempFileUri;
          console.log("[Auralis][SAF] Fetch URI:", fetchUri);

          const response = await fetch(fetchUri);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const blob = await response.blob();

          // Validar tamaño del blob contra tamaño original
          if (fileSize && blob.size !== fileSize) {
            console.warn("[Auralis][SAF] Tamaño mismatch:", file.name, "original:", fileSize, "blob:", blob.size);
          }
          // Validar MIME type básico
          if (!blob.type.startsWith("audio/")) {
            console.warn("[Auralis][SAF] MIME inesperado:", file.name, blob.type);
          }

          const dur = await obtenerDuracion(blob);

          // Guardar en IndexedDB solo el URI SAF del archivo en el teléfono.
          // No se copia al almacenamiento privado ni se guarda el Blob completo.
          await new Promise((res, rej) => {
            const tx = db.transaction("canciones", "readwrite");
            const req = tx.objectStore("canciones").add({
              nombre: file.name.replace(/\.[^/.]+$/, ""),
              artista: "Desconocido",
              album: null,
              duracion: dur,
              tamano: file.size,
              tipo: "cancion",
              _safUri: fileUri,
              _safDirUri: safUri,
              _origen: "automatico"
            });
            req.onsuccess = () => {
              console.log("[Auralis][SAF] Registrado en IndexedDB:", file.name);
              existingKeys.add(key); // Actualizar Set para siguientes iteraciones
              res(req.result);
            };
            req.onerror = () => rej(req.error);
          });
          nuevos++;
          procesados++;
          const pct = Math.round((procesados / totalAudio) * 100);
          actualizarBarraEscaneo(true, pct, `Escaneando ${procesados} de ${totalAudio}…`);
        } catch (e) {
          errores++;
          erroresDetalle.push({ archivo: file.name, error: String(e?.message || e) });
          console.warn("[Auralis][SAF] Error agregando:", file.name, e);
          procesados++;
          const pct = Math.round((procesados / totalAudio) * 100);
          actualizarBarraEscaneo(true, pct, `Escaneando ${procesados} de ${totalAudio}…`);
        } finally {
          // Liberar archivo temporal SIEMPRE (éxito o error)
          if (tempFileUri && plugin.releaseTempFile) {
            try {
              await plugin.releaseTempFile({ uri: tempFileUri });
              console.log("[Auralis][SAF] Temp file liberado:", tempFileUri);
            } catch (cleanupErr) {
              console.warn("[Auralis][SAF] Error limpiando temp file:", cleanupErr);
            }
          }
        }
      }

      const totalEncontrados = files.length;
      const resumen = { nuevos, duplicados, incompatibles, errores, totalEncontrados, erroresDetalle };
      console.log("[Auralis][SAF] Archivos descartados (incompatibles):", incompatibles);
      console.log("[Auralis][SAF] Canciones importadas:", nuevos);
      console.log("[Auralis][SAF] Canciones duplicadas:", duplicados);
      console.log("[Auralis][SAF] Errores de lectura:", errores);
      console.log("[Auralis][SAF] Registros guardados en IndexedDB:", nuevos);
      console.log("[Auralis][SAF] Escaneo finalizado");
      invalidarCacheListarTodo();
      return resumen;

    } finally {
      escaneoEnProgreso = false;
      actualizarBarraEscaneo(false);
    }
  }

  // Escanear automáticamente audios del teléfono (almacenamiento compartido),
  // excluyendo carpetas de apps de terceros (WhatsApp, Facebook, Instagram, etc.)
  async function eliminarDuplicadosDeBiblioteca() {
    if (!dbLista) return { eliminadas: 0, playlistsLimpiadas: 0, albumesLimpiados: 0 };

    // Guardia anti-concurrencia: no hacer dedup mientras un escaneo esté en progreso
    if (escaneoEnProgreso) {
      console.warn("[Auralis][Dedup] Escaneo en progreso, saltando limpieza de duplicados");
      return { eliminadas: 0, playlistsLimpiadas: 0, albumesLimpiados: 0 };
    }

    // Leer TODOS los registros de la tienda (snapshot consistente)
    const todosRegistros = await new Promise((resolve, reject) => {
      const tx = db.transaction("canciones", "readonly");
      const store = tx.objectStore("canciones");
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });

    // Agrupar registros tipo "cancion" por nombre (sin extensión) para detectar duplicados.
    // Usamos solo nombreSinExt como clave porque canciones pre-existentes pueden no tener
    // el campo tamano (insertadas antes de que se agregara). Dentro de cada grupo se mantiene
    // el primero (ordenado por id ascendente = más antiguo) y se eliminan el resto.
    const grupos = {};
    for (const c of todosRegistros) {
      if (c.tipo !== "cancion") continue;
      if (!c.nombre) continue;
      const nombreSinExt = c.nombre.replace(/\.[^/.]+$/, "");
      if (!grupos[nombreSinExt]) grupos[nombreSinExt] = [];
      grupos[nombreSinExt].push(c);
    }

    const idsAEliminar = new Set();
    for (const [nombre, canciones] of Object.entries(grupos)) {
      if (canciones.length <= 1) continue;
      canciones.sort((a, b) => (a.id || 0) - (b.id || 0));
      for (let i = 1; i < canciones.length; i++) {
        idsAEliminar.add(canciones[i].id);
      }
    }

    if (idsAEliminar.size === 0) return { eliminadas: 0, playlistsLimpiadas: 0, albumesLimpiados: 0 };

    // Paso 1: Eliminar duplicados de la tienda canciones en su propia transacción
    let eliminadasReales = 0;
    await new Promise((resolve, reject) => {
      const tx = db.transaction("canciones", "readwrite");
      const store = tx.objectStore("canciones");
      let pendientes = idsAEliminar.size;
      for (const id of idsAEliminar) {
        const req = store.delete(id);
        req.onsuccess = () => { eliminadasReales++; if (--pendientes === 0) resolve(); };
        req.onerror = () => { if (--pendientes === 0) resolve(); };
      }
      tx.onerror = () => reject(tx.error);
    });

    // Paso 2: Limpiar referencias en playlists en transacción propia
    let playlistsModificadas = 0;
    const playlistsConCanciones = todosRegistros.filter(c => c.tipo === "playlist");
    const txPlaylists = db.transaction("canciones", "readwrite");
    const storePlaylists = txPlaylists.objectStore("canciones");
    let pPendientes = playlistsConCanciones.length;
    for (const p of playlistsConCanciones) {
      if (currentUser && p.usuarioId !== currentUser.id) { if (--pPendientes === 0) { txPlaylists.oncomplete = () => {}; } continue; }
      if (!p.canciones) { if (--pPendientes === 0) { txPlaylists.oncomplete = () => {}; } continue; }
      const originalLength = p.canciones.length;
      p.canciones = p.canciones.filter(id => !idsAEliminar.has(id));
      if (p.canciones.length < originalLength) {
        const req = storePlaylists.put(p);
        req.onsuccess = () => { playlistsModificadas++; if (--pPendientes === 0) { txPlaylists.oncomplete = () => {}; } };
        req.onerror = () => { if (--pPendientes === 0) { txPlaylists.oncomplete = () => {}; } };
      } else {
        if (--pPendientes === 0) { txPlaylists.oncomplete = () => {}; }
      }
    }
    await new Promise((resolve) => { txPlaylists.oncomplete = resolve; });

    // Paso 3: Limpiar referencias en álbumes en transacción propia
    let albumesModificados = 0;
    const albumesConCanciones = todosRegistros.filter(c => c.tipo === "album");
    const txAlbumes = db.transaction("canciones", "readwrite");
    const storeAlbumes = txAlbumes.objectStore("canciones");
    let aPendientes = albumesConCanciones.length;
    for (const a of albumesConCanciones) {
      if (currentUser && a.usuarioId !== currentUser.id) { if (--aPendientes === 0) { txAlbumes.oncomplete = () => {}; } continue; }
      if (!a.canciones) { if (--aPendientes === 0) { txAlbumes.oncomplete = () => {}; } continue; }
      const originalLength = a.canciones.length;
      a.canciones = a.canciones.filter(id => !idsAEliminar.has(id));
      if (a.canciones.length < originalLength) {
        const req = storeAlbumes.put(a);
        req.onsuccess = () => { albumesModificados++; if (--aPendientes === 0) { txAlbumes.oncomplete = () => {}; } };
        req.onerror = () => { if (--aPendientes === 0) { txAlbumes.oncomplete = () => {}; } };
      } else {
        if (--aPendientes === 0) { txAlbumes.oncomplete = () => {}; }
      }
    }
    await new Promise((resolve) => { txAlbumes.oncomplete = resolve; });

    // Invalidar cache y forzar re-render para que la UI refleje los duplicados eliminados
    invalidarCacheListarTodo();
    datosVersion++;

    return { eliminadas: eliminadasReales, playlistsLimpiadas: playlistsModificadas, albumesLimpiados: albumesModificados };
  }

  async function escanearAudiosTelefono() {
    if (!dbLista) {
      toast("Base de datos no lista");
      return;
    }

    // Verificar permiso de almacenamiento antes de escanear
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SafFs) {
        const permiso = await window.Capacitor.Plugins.SafFs.verificarPermisoAlmacenamiento();
        if (permiso && permiso.tienePermiso === false) {
          el.modalPermisosAlmacenamiento.classList.add("open");
          function abrirConfiguracionYCerrarPermisos() {
            try {
              if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SafFs) {
                window.Capacitor.Plugins.SafFs.abrirConfiguracionAlmacenamiento();
              }
            } catch (err) {
              console.error("[AuralisPermisos] Error llamando abrirConfiguracionAlmacenamiento:", err);
            }
            el.modalPermisosAlmacenamiento.classList.remove("open");
            localStorage.setItem("auralis_permisos_almacenamiento_visto", "1");
          }
          on(el.btnPermisosAlmacenamientoCerrar, "click", abrirConfiguracionYCerrarPermisos, { once: true });
          on(el.modalPermisosAlmacenamiento, "click", (e) => {
            if (e.target === el.modalPermisosAlmacenamiento) abrirConfiguracionYCerrarPermisos();
          }, { once: true });
          return;
        }
      }
    } catch (err) {
      console.error("[AuralisPermisos] Error verificando permiso de almacenamiento:", err);
    }

    // Guardia anti-concurrencia
    if (escaneoEnProgreso) {
      console.warn("[Auralis][Telefono] Escaneo ya en progreso");
      return;
    }
    escaneoEnProgreso = true;
    actualizarBarraEscaneo(true, 0, "Eliminando duplicados de la biblioteca…");

    // Eliminar duplicados de la biblioteca antes de escanear
    try {
      const res = await eliminarDuplicadosDeBiblioteca();
      console.log("[Auralis][Telefono] Duplicados eliminados:", res.eliminadas, "canciones,", res.playlistsLimpiadas, "playlists,", res.albumesLimpiados, "álbumes");
      if (res.eliminadas > 0) {
        toast(`Eliminadas ${res.eliminadas} canción(es) duplicada(s) de la biblioteca`);
      }
    } catch (e) {
      console.error("[Auralis][Telefono] Error eliminando duplicados:", e);
    }

    actualizarBarraEscaneo(true, 5, "Escaneando audios del teléfono…");

    try {
      console.log("[Auralis][Telefono] Inicio de escaneo automático");

      const plugin = window.Capacitor?.Plugins?.SafFs;
      if (!plugin) {
        console.error("[Auralis][Telefono] Plugin SafFs no disponible");
        toast("El plugin de almacenamiento nativo no está disponible");
        return;
      }

      // Solicitar escaneo automático al plugin nativo (usa MediaStore, excluye apps de terceros)
      let result;
      try {
        result = await plugin.escanearAudiosAutomatico();
        console.log("[Auralis][Telefono] Plugin respondió, archivos:", result?.total || 0);
      } catch (e) {
        console.error("[Auralis][Telefono] Error llamando al plugin:", e);
        const msg = String(e?.message || e).toLowerCase();
        if (msg.includes("permiso") || msg.includes("permission")) {
          toast("Permiso de lectura de audio no concedido. Otórgalo en Configuración > Aplicaciones > Auralis > Permisos.");
        } else {
          toast("No se pudo escanear el teléfono: " + (e?.message || e));
        }
        return;
      }

      const archivos = result?.archivos || [];
      if (archivos.length === 0) {
        toast("No se encontraron audios en el teléfono");
        return;
      }

      // Filtrar solo extensiones de audio (doble verificación)
      const audioExtensions = /\.(mp3|flac|wav|ogg|m4a|aac)$/i;
      const audioFiles = archivos.filter(f => f.name?.match(audioExtensions));
      const incompatibles = archivos.length - audioFiles.length;
      console.log("[Auralis][Telefono] Archivos de audio:", audioFiles.length, "Incompatibles:", incompatibles);

      if (audioFiles.length === 0) {
        toast("No se encontraron archivos de audio compatibles");
        return;
      }

      // Cargar canciones existentes UNA SOLA VEZ para detectar duplicados
      const existingSongs = await new Promise((resolve, reject) => {
        const tx = db.transaction("canciones", "readonly");
        const req = tx.objectStore("canciones").getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      const existingKeys = new Set(existingSongs.map(c => {
        const nombreSinExt = c.nombre.replace(/\.[^/.]+$/, "");
        return nombreSinExt; // solo nombre, sin tamano (canciones pre-existentes pueden no tenerlo)
      }));
      console.log("[Auralis][Telefono] Canciones existentes en BD:", existingKeys.size);

      let nuevos = 0;
      let duplicados = 0;
      let errores = 0;
      const erroresDetalle = [];

      const totalAudio = audioFiles.length;
      let procesados = 0;

      for (const file of audioFiles) {
        if (!file.uri) {
          console.warn("[Auralis][Telefono] Archivo sin URI, saltando:", file.name);
          errores++;
          erroresDetalle.push({ archivo: file.name, error: "sin_uri" });
          procesados++;
          const pct = Math.round((procesados / totalAudio) * 100);
          actualizarBarraEscaneo(true, pct, `Escaneando ${procesados} de ${totalAudio}…`);
          continue;
        }

        // Verificar duplicado usando Set (O(1) en lugar de O(n) por archivo)
        const key = file.name.replace(/\.[^/.]+$/, "");
        if (existingKeys.has(key)) {
          duplicados++;
          continue;
        }

        let tempFileUri = null;
        try {
          const fileUri = file.uri;
          console.log("[Auralis][Telefono] Leyendo archivo:", file.name, "(" + file.size + " bytes)");

          // Leer archivo via plugin custom → devuelve file:// URI temporal
          const readResult = await plugin.readFile({ uri: fileUri });
          tempFileUri = readResult?.fileUri;
          const fileSize = readResult?.size;
          if (!tempFileUri) throw new Error("Sin URI de archivo temporal");

          // MIME type según extensión
          const ext = file.name.toLowerCase().split('.').pop();
          const mimeMap = { mp3: 'audio/mpeg', flac: 'audio/flac', wav: 'audio/wav', ogg: 'audio/ogg', m4a: 'audio/mp4', aac: 'audio/aac' };
          const mimeType = mimeMap[ext] || 'audio/mpeg';

          // Convertir file:// URI usando Capacitor.convertFileSrc() antes de fetch
          const fetchUri = window.Capacitor?.convertFileSrc
            ? window.Capacitor.convertFileSrc(tempFileUri)
            : tempFileUri;

          const response = await fetch(fetchUri);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const blob = await response.blob();

          // Validar tamaño del blob contra tamaño original
          if (fileSize && blob.size !== fileSize) {
            console.warn("[Auralis][Telefono] Tamaño mismatch:", file.name, "original:", fileSize, "blob:", blob.size);
          }

          const dur = await obtenerDuracion(blob);

          // Guardar en IndexedDB solo el URI del archivo en MediaStore del teléfono.
          // No se copia al almacenamiento privado ni se guarda el Blob completo.
          await new Promise((res, rej) => {
            const tx = db.transaction("canciones", "readwrite");
            const req = tx.objectStore("canciones").add({
              nombre: file.name.replace(/\.[^/.]+$/, ""),
              artista: "Desconocido",
              album: null,
              duracion: dur,
              tamano: file.size,
              tipo: "cancion",
              _safUri: fileUri,
              _safDirUri: null,
              _origen: "automatico"
            });
            req.onsuccess = () => {
              console.log("[Auralis][Telefono] Registrado en IndexedDB:", file.name);
              existingKeys.add(key); // Actualizar Set para siguientes iteraciones
              res(req.result);
            };
            req.onerror = () => rej(req.error);
          });
          nuevos++;
          procesados++;
          const pct = Math.round((procesados / totalAudio) * 100);
          actualizarBarraEscaneo(true, pct, `Escaneando ${procesados} de ${totalAudio}…`);
        } catch (e) {
          errores++;
          erroresDetalle.push({ archivo: file.name, error: String(e?.message || e) });
          console.warn("[Auralis][Telefono] Error agregando:", file.name, e);
          procesados++;
          const pct = Math.round((procesados / totalAudio) * 100);
          actualizarBarraEscaneo(true, pct, `Escaneando ${procesados} de ${totalAudio}…`);
        } finally {
          // Liberar archivo temporal SIEMPRE (éxito o error)
          if (tempFileUri && plugin.releaseTempFile) {
            try {
              await plugin.releaseTempFile({ uri: tempFileUri });
              console.log("[Auralis][Telefono] Temp file liberado:", tempFileUri);
            } catch (cleanupErr) {
              console.warn("[Auralis][Telefono] Error limpiando temp file:", cleanupErr);
            }
          }
        }
      }

      const resumen = { nuevos, duplicados, incompatibles, errores, totalEncontrados: archivos.length, erroresDetalle };
      console.log("[Auralis][Telefono] Canciones importadas:", nuevos);
      console.log("[Auralis][Telefono] Canciones duplicadas:", duplicados);
      console.log("[Auralis][Telefono] Errores de lectura:", errores);

      invalidarCacheListarTodo();
      await render();

      const partes = [];
      if (nuevos > 0) partes.push(`${nuevos} nueva(s)`);
      if (duplicados > 0) partes.push(`${duplicados} ya existía(n)`);
      if (incompatibles > 0) partes.push(`${incompatibles} incompatible(s)`);
      if (errores > 0) partes.push(`${errores} con error`);

      const mensaje = partes.length > 0
        ? `Teléfono: ${partes.join(", ")}.`
        : "Sin cambios.";
      toast(mensaje);

      if (nuevos > 0) {
        view = "library";
        await render();
      }

    } finally {
      escaneoEnProgreso = false;
      actualizarBarraEscaneo(false);
    }
  }

  // Elimina solo los audios importados por escaneo automático (botón "Escanear audios del teléfono").
  // No borra nada del almacenamiento del teléfono, solo de la app (IndexedDB).
  // Tras eliminar, reescanea la carpeta configurada si existe una.
  async function eliminarEscaneoAutomatico() {
    if (!dbLista) {
      toast("Base de datos no lista");
      return;
    }

    if (escaneoEnProgreso) {
      toast(i18n.t('escaneoEnCurso'));
      return;
    }

    const confirma = confirm("¿Eliminar todos los audios importados por escaneo automático?\n\nSe eliminarán solo de la app, no del almacenamiento del teléfono.");
    if (!confirma) return;

    escaneoEnProgreso = true;
    actualizarBarraEscaneo(true, 0, "Eliminando escaneo automático…");

    try {
      const tx = db.transaction("canciones", "readwrite");
      const store = tx.objectStore("canciones");

      let eliminadas = 0;
      await new Promise((resolve, reject) => {
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            if (cursor.value._origen === "automatico") {
              cursor.delete();
              eliminadas++;
            }
            cursor.continue();
          } else {
            resolve();
          }
        };
        cursorReq.onerror = () => reject(cursorReq.error);
      });

      // Esperar a que la transacción se complete
      await new Promise((resolve) => { tx.oncomplete = resolve; });

      toast(`${eliminadas} audio(s) eliminado(s) de la app.`);

      // Reescanea la carpeta configurada si existe
      if (directorioConfigurado && directorioConfigurado._safUri) {
        await escanearDirectorioConfigurado();
        await render();
      } else {
        await render();
      }
    } catch (e) {
      console.error("[Auralis] Error eliminando escaneo automático:", e);
      toast("Error al eliminar el escaneo automático");
    } finally {
      escaneoEnProgreso = false;
      actualizarBarraEscaneo(false);
    }
  }

  // Fallback legacy para navegadores sin File System Access API
  async function configurarCarpetaLegacy() {
    el.inputCarpeta.value = "";
    await new Promise((resolve) => {
      const handler = async () => {
        const files = Array.from(el.inputCarpeta.files);
        const audioFiles = files.filter(f => f.type.startsWith("audio/"));
        if (!audioFiles.length) { toast("No se encontraron archivos de audio"); el.inputCarpeta.value = ""; resolve(); return; }
        for (const file of audioFiles) {
          try {
            const dur = await obtenerDuracion(file);
            const archivoGuardado = await prepararArchivoParaGuardar(file);
            const tx = db.transaction("canciones", "readwrite");
            await new Promise((res, rej) => {
              const req = tx.objectStore("canciones").add({
                nombre: file.name.replace(/\.[^/.]+$/, ""),
                artista: "Desconocido",
                album: null,
                duracion: dur,
                ...archivoGuardado,
                fechaAgregado: Date.now(),
                tamano: file.size,
              });
              req.onsuccess = res;
              req.onerror = rej;
            });
          } catch (e) { logDebug("SCAN", "Error agregando archivo: " + String(e)); }
        }
        invalidarCacheListarTodo();
        if (currentUser) {
          const nombreCarpeta = (audioFiles[0].webkitRelativePath || "").split("/")[0] || "Carpeta";
          const tx = db.transaction("usuarios", "readwrite");
          const user = await new Promise((resolve) => {
            const req = tx.objectStore("usuarios").get(currentUser.id);
            req.onsuccess = () => resolve(req.result);
          });
          if (user) {
            user.nombreCarpetaConfigurada = nombreCarpeta;
            user.carpetaConfigurada = true;
            await new Promise((resolve) => {
              const req = tx.objectStore("usuarios").put(user);
              req.onsuccess = resolve;
            });
          }
        }
        await render();
        toast(`${audioFiles.length} canción(es) cargadas (modo legacy, no persistente)`);
        el.inputCarpeta.value = "";
        resolve();
      };
      el.inputCarpeta.addEventListener("change", handler, { once: true });
      el.inputCarpeta.click();
    });
  }

  // ---------- PayPal ----------
  function mostrarDialogoPaypal() {
    if (window.paypal && window.paypal.HostedButtons) {
      const container = document.createElement("div");
      container.style.cssText = "display:flex;justify-content:center;padding:20px;";
      openSheet("Donar con PayPal", `<div id="paypal-container"></div>`);
      window.paypal.HostedButtons({ hostedButtonId: "DRXREEXKF8PNS" }).render("#paypal-container");
    } else {
      toast("PayPal no disponible");
    }
  }

  // ---------- Pull-to-refresh ----------
  let pullStartY = 0, isPulling = false;
  on(document, "touchstart", (e) => {
    if (e.target.closest(".mini, .bottom-nav, .dialog, .modal")) return;
    pullStartY = e.changedTouches[0].clientY;
    isPulling = true;
  }, { passive: true });

  on(document, "touchend", (e) => {
    if (!isPulling) return;
    isPulling = false;
    const endY = e.changedTouches[0].clientY;
    // Pull-to-refresh solo si estamos en home, sin playlist abierta, y en la parte superior del scroll
    if (endY - pullStartY > 100 && el.scroll.scrollTop <= 0) {
      if (view === "home" && !playlistAbierta) {
        toast("Actualizando biblioteca…");
        if ("caches" in window) caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))));
        render();
      }
    }
  }, { passive: true });

  // ---------- Swipe para abrir drawer (borde izquierdo) ----------
  let touchStartX = 0, touchStartY = 0;
  on(document, "touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  on(document, "touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
    if (!drawerOpen && view !== "now" && !el.dialog.classList.contains("open") && dx > 70 && touchStartX < 50 && dy < 100) {
      el.profile.click();
    }
  }, { passive: true });

  // ---------- Evento ended del audio ----------
  on(el.audioPlayer, "ended", () => {
    cancelarReloj(); isPlaying = false; updateMini(); skip(1, true);
  });
  ['timeupdate','loadedmetadata','durationchange','seeked'].forEach(event => on(el.audioPlayer, event, updateNowProgress));

  // ---------- MediaSession bridge ----------
  // Única fuente de verdad para los comandos de reproducción desde la notificación,
  // auriculares, pantalla de bloqueo y MediaSession. PLAY y PAUSE son idempotentes.
  // Token para serializar operaciones de reproducción y evitar que una PLAY
  // pendiente sobrescriba una PAUSE posterior (condición de carrera).
  let mediaOperationToken = 0;

  async function mediaControl(accion, valor) {
    if (!appIniciada) return;
    const opToken = ++mediaOperationToken;

    switch (accion) {
      case "PLAY":
        console.log("[AuralisMedia] mediaControl PLAY opToken=", opToken, "isPlaying=", isPlaying, "track=", currentTrack?.id);
        if (!currentTrack) return;
        if (isPlaying) return; // Idempotente: ya está reproduciendo
        // Reproducir localmente de inmediato (no bloquear esperando el servicio nativo).
        try {
          el.audioPlayer.play().then(() => {
            console.log("[AuralisMedia] mediaControl PLAY promise resuelta opToken=", opToken, "mediaOperationToken=", mediaOperationToken);
            if (opToken !== mediaOperationToken) return; // Operación obsoleta (llegó PAUSE después)
            if (opToken !== mediaOperationToken) return; // Operación obsoleta (llegó PAUSE después)
            isPlaying = true;
            iniciarReloj();
            updateMini();
            if (window.AuralisMediaSession && currentTrack) {
              const isFav = esCancionFavorita(currentTrack);
              window.AuralisMediaSession.updateMetadata(
                currentTrack.nombre, currentTrack.artista, currentTrack.album || "",
                currentTrack.portadaUrl || "", currentTrack.id, true, isFav);
            }
            // Configurar servicio nativo DESPUÉS de que play() arrancó, sin bloquear.
            try {
              const svc = window.AuralisAudioService;
              if (svc) {
                const isFav = esCancionFavorita(currentTrack);
                logDebug("PLAY", "Llamando a startAudioService para track id=" + currentTrack.id);
                svc.startAudioService(
                  currentTrack.nombre, currentTrack.artista, currentTrack.album || "",
                  currentTrack.portadaUrl || "", currentTrack.id, false, isFav);
                logDebug("PLAY", "Llamando a setAudioServicePlaying(true)");
                svc.setAudioServicePlaying(true);
                logDebug("PLAY", "startAudioService + setAudioServicePlaying(true) ejecutados");
              } else {
                logDebug("PLAY", "AuralisAudioService no disponible, no se iniciará servicio de notificación");
              }
            } catch (err) {
              console.error("[AuralisMedia] Excepción llamando al servicio de audio nativo:", err);
              logDebug("PLAY", "Excepción en servicio nativo, reproducción local continua");
            }
          }).catch(() => toast("No se pudo reproducir"));
        } catch (err) {
          console.error("[AuralisMedia] Excepción síncrona en audioPlayer.play():", err);
          toast("No se pudo reproducir");
        }
        break;
      case "PAUSE":
        console.log("[AuralisMedia] mediaControl PAUSE opToken=", opToken, "isPlaying=", isPlaying, "track=", currentTrack?.id);
        // pause() es síncrono: detiene el audio inmediatamente aunque haya una
        // PLAY pendiente cuya promesa aún no se ha resuelto.
        el.audioPlayer.pause();
        if (opToken !== mediaOperationToken) return; // Operación obsoleta
        isPlaying = false;
        cancelarReloj();
        updateMini();
        if (window.AuralisMediaSession && currentTrack) {
          const isFav = esCancionFavorita(currentTrack);
          window.AuralisMediaSession.updateMetadata(
            currentTrack.nombre, currentTrack.artista, currentTrack.album || "",
            currentTrack.portadaUrl || "", currentTrack.id, false, isFav);
        }
        if (window.AuralisAudioService) {
          logDebug("MEDIA", "PAUSE: llamando a setAudioServicePlaying(false)");
          window.AuralisAudioService.setAudioServicePlaying(false);
          logDebug("MEDIA", "PAUSE: setAudioServicePlaying(false) ejecutado");
        }
        break;
      case "TOGGLE":
        console.log("[AuralisMedia] mediaControl TOGGLE opToken=", opToken, "isPlaying=", isPlaying, "track=", currentTrack?.id);
        if (!currentTrack) return;
        if (isPlaying) mediaControl("PAUSE");
        else mediaControl("PLAY");
        break;
      case "NEXT":
        siguiente();
        break;
      case "PREVIOUS":
        anterior();
        break;
      case "SEEK": {
        if (!currentTrack || !el.audioPlayer) return;
        const posSec = valor / 1000;
        const dur = el.audioPlayer.duration || currentTrack.duracion;
        if (posSec >= 0 && posSec <= dur) el.audioPlayer.currentTime = posSec;
        break;
      }
      default:
        return;
    }
  }

  window.auralisMediaPlay = function() {
    if (!appIniciada) return;
    mediaControl("PLAY");
  };
  window.auralisMediaPause = function() {
    if (!appIniciada) return;
    mediaControl("PAUSE");
  };
  window.auralisMediaToggle = function() {
    if (!appIniciada) return;
    mediaControl("TOGGLE");
  };
  window.auralisMediaNext = function() { if (appIniciada) mediaControl("NEXT"); };
  window.auralisMediaPrev = function() { if (appIniciada) mediaControl("PREVIOUS"); };
  window.auralisMediaToggleShuffle = function() { if (appIniciada) togglePlaybackShuffle(); };
  window.auralisMediaSeek = function(posMs) {
    mediaControl("SEEK", posMs);
  };
  /** Puente nativo para alternar favorito desde la notificación. */
  window.auralisMediaToggleFavorite = function(trackId) {
    console.log("[AuralisMedia] auralisMediaToggleFavorite trackId=", trackId, "appIniciada=", appIniciada);
    if (!appIniciada || !trackId) return;
    const cancion = getSong(trackId);
    if (!cancion) { console.log("[AuralisMedia] auralisMediaToggleFavorite cancion no encontrada para trackId=", trackId); return; }
    const canonicalId = cancion.id;
    console.log("[AuralisMedia] auralisMediaToggleFavorite canonicalId=", canonicalId, "llamando toggleFavorito");
    toggleFavorito(canonicalId);
    // toggleFavorito ya notifica al servicio para actualizar el ícono del corazón
  };
  /** Recibe del servicio nativo el cambio de estado de favorito para sincronizar la UI. */
  window.auralisMediaFavoriteChanged = async function(trackId, isFavorite) {
    console.log("[AuralisMedia] auralisMediaFavoriteChanged trackId=", trackId, "isFavorite=", isFavorite, "dbLista=", dbLista, "currentUser=", !!currentUser);
    if (!trackId || !dbLista || !currentUser) { console.log("[AuralisMedia] auralisMediaFavoriteChanged salida temprana: trackId=", trackId, "dbLista=", dbLista, "currentUser=", !!currentUser); return; }
    const cancion = getSong(trackId);
    if (!cancion) { console.log("[AuralisMedia] auralisMediaFavoriteChanged cancion no encontrada para trackId=", trackId); return; }
    const canonicalId = cancion.id;
    console.log("[AuralisMedia] auralisMediaFavoriteChanged canonicalId=", canonicalId, "currentTrackId=", currentTrack?.id);
    // Si la canción actual cambió mientras se procesaba la petición, no tocar el corazón de la nueva canción.
    if (currentTrack && currentTrack.id === canonicalId && currentTrack.id !== resolveTrackId(trackId)) {
      console.log("[AuralisMedia] auralisMediaFavoriteChanged canción cambió durante procesamiento, ignorando");
      return;
    }
    const tx = db.transaction("favoritos", "readwrite");
    const store = tx.objectStore("favoritos");
    let index;
    try { index = store.index("usuarioId"); } catch { index = null; }
    const existentes = await new Promise((resolve) => {
      if (index) {
        const req = index.getAll(currentUser.id);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve([]);
      } else {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result.filter(f => f.usuarioId === currentUser.id));
        req.onerror = () => resolve([]);
      }
    });
    const existente = existentes.find(f => f.cancionId === canonicalId);
    if (isFavorite && !existente) {
      console.log("[AuralisMedia] auralisMediaFavoriteChanged AGREGANDO a favoritos canonicalId=", canonicalId);
      await new Promise((resolve) => {
        const req = store.add({ usuarioId: currentUser.id, cancionId: canonicalId, fecha: Date.now() });
        req.onsuccess = resolve;
      });
      favoritosUsuario.push({ usuarioId: currentUser.id, cancionId: canonicalId });
      actualizarFavoritosIds();
      // Agregar a la playlist persistente "Favoritos"
      const pfav = await obtenerPlaylistFavoritos();
      if (pfav) {
        await agregarCancionPlaylist(pfav.id, canonicalId);
      }
    } else if (!isFavorite && existente) {
      console.log("[AuralisMedia] auralisMediaFavoriteChanged QUITANDO de favoritos canonicalId=", canonicalId);
      await new Promise((resolve) => {
        const req = store.delete(existente.id);
        req.onsuccess = resolve;
      });
      favoritosUsuario = favoritosUsuario.filter(f => !(f.usuarioId === currentUser.id && f.cancionId === canonicalId));
      actualizarFavoritosIds();
      const pfav = await obtenerPlaylistFavoritos();
      if (pfav && pfav.canciones) {
        await quitarCancionDePlaylist(pfav.id, canonicalId);
      }
    } else {
      console.log("[AuralisMedia] auralisMediaFavoriteChanged sin cambios (isFavorite=", isFavorite, "existente=", !!existente, ")");
    }
    updateNowControls();
    updateMini();
    console.log("[AuralisMedia] auralisMediaFavoriteChanged finalizado, favoritosUsuario.length=", favoritosUsuario?.length);
  };

  // ---------- Service Worker ----------
  // En Android (Capacitor) no registrar SW: los recursos van en el APK
  const isCapacitor = window.Capacitor && window.Capacitor.isNativePlatform();

  if ("serviceWorker" in navigator && !isCapacitor) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Re-leer el inset superior del sistema al recuperar el foco (p.ej. al bajar/subir notificaciones)
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    aplicarSafeTopDesdeAndroid();
  }
});

  // Cleanup on page unload: destruir la notificación multimedia y el servicio
  // de audio de Android para que no quede la notificación en pantalla de bloqueo
  // ni en la barra de notificaciones al cerrar la app.
  window.addEventListener("beforeunload", () => {
    logDebug("UNLOAD", "beforeunload: iniciando cleanup de notificacion multimedia");
    offAll();
    cancelarReloj();
    el.audioPlayer.pause();
    logDebug("UNLOAD", "audioPlayer.pause() ejecutado");
    if (window.AuralisMediaSession) {
      window.AuralisMediaSession.updateMetadata("", "", "", "", "", false, false);
      logDebug("UNLOAD", "AuralisMediaSession.updateMetadata vaciada");
    }
    if (window.AuralisAudioService) {
      window.AuralisAudioService.stopAudioService();
      logDebug("UNLOAD", "AuralisAudioService.stopAudioService() ejecutado");
    }
    if (audioUrlActual) { URL.revokeObjectURL(audioUrlActual); audioUrlActual = null; }
    if (audioUrlPreload) { URL.revokeObjectURL(audioUrlPreload); audioUrlPreload = null; }
    revocarPortadasCache();
    logDebug("UNLOAD", "cleanup de notificacion multimedia finalizado");
  });

  // Valores hardcodeados de build (versión actual v0.5b-1, build 47).
  // Se usan directamente para que el menú swipe siempre muestre la versión correcta,
  // sin depender de que MainActivity inyecte window.AuralisBuildInfo a tiempo.
  window.AuralisBundleId = "com.sparky.auralis";
  window.AuralisVersionCode = 47;
  window.AuralisVersionName = "v0.5b-1";
  window.AuralisCacheCleared = false;

  // Si MainActivity inyectó la info real, usarla en su lugar.
  if (window.AuralisBuildInfo) {
    if (window.AuralisBuildInfo.bundleId) window.AuralisBundleId = window.AuralisBuildInfo.bundleId;
    if (Number.isFinite(window.AuralisBuildInfo.versionCode)) window.AuralisVersionCode = window.AuralisBuildInfo.versionCode;
    if (window.AuralisBuildInfo.versionName) window.AuralisVersionName = window.AuralisBuildInfo.versionName;
    if (typeof window.AuralisBuildInfo.cacheCleared === "boolean") window.AuralisCacheCleared = window.AuralisBuildInfo.cacheCleared;
  }
function esAndroid9Plus() {
  const ua = navigator.userAgent || "";
  const m = ua.match(/Android\s+(\d+)/);
  return m ? parseInt(m[1], 10) >= 9 : false;
}

// ---------- Ajuste de modals cuando aparece el teclado (Android) ----------
function initTecladoModals() {
  const isCapacitor = window.Capacitor && window.Capacitor.isNativePlatform();
  if (!isCapacitor) return;

  const Keyboard = window.Capacitor.Plugins && window.Capacitor.Plugins.Keyboard;
  if (!Keyboard) return;

  function obtenerModalAbiertoConInput() {
    const modals = document.querySelectorAll(".modal.open");
    for (const m of modals) {
      if (m.querySelector("input, textarea")) return m;
    }
    return null;
  }

  Keyboard.addListener("keyboardWillShow", (ev) => {
    const modal = obtenerModalAbiertoConInput();
    if (!modal) return;
    const panel = modal.querySelector(".panel");
    if (!panel) return;
    const activo = document.activeElement;
    if (!activo || !modal.contains(activo)) return;

    document.body.classList.add("keyboard-open");

    // Altura real del teclado reportada por el plugin (puede ser 0 en algunos dispositivos)
    const kbHeight = ev && ev.keyboardHeight ? Number(ev.keyboardHeight) : 0;

    setTimeout(() => {
      // 1) Reducir el max-height del panel para que quepa en el área visible sobre el teclado.
      //    Si no sabemos la altura del teclado, usamos un 60% del viewport como margen seguro.
      const areaVisible = kbHeight > 0
        ? Math.max(window.innerHeight - kbHeight - 40, 300)
        : Math.round(window.innerHeight * 0.6);
      panel.style.maxHeight = `${areaVisible}px`;

      // 2) Hacer scroll del panel para que el input enfocado quede en el tercio superior
      //    del área visible, con margen generoso sobre el teclado.
      const inputRect = activo.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      const inputBottomRel = inputRect.bottom - panelRect.top;
      const panelScroll = panel.scrollTop;
      const nuevoScroll = panelScroll + inputBottomRel - (areaVisible / 3) + 20;
      if (nuevoScroll > 0) {
        panel.scrollTop = nuevoScroll;
      }
    }, 200);
  });

  Keyboard.addListener("keyboardWillHide", () => {
    document.body.classList.remove("keyboard-open");
    const modal = obtenerModalAbiertoConInput();
    if (modal) {
      const panel = modal.querySelector(".panel");
      if (panel) {
        panel.style.maxHeight = ""; // restaurar el CSS original (85%)
        panel.scrollTop = 0;
      }
    }
  });
}

// ---------- Iniciar ----------
logDebug("INIT", "Iniciando secuencia final de arranque");
try {
  logDebug("INIT", "Llamando a initDB()");
  initDB();
  logDebug("INIT", "initDB() retornó");
  initTecladoModals();
  logDebug("INIT", "Llamando a checkForUpdates()");
  checkForUpdates();
  logDebug("INIT", "checkForUpdates() retornó");

  // Espera a que la interfaz JS de Android esté disponible (máximo 3s).
  function esperarAudioService() {
    return new Promise((resolve) => {
      const t0 = Date.now();
      const intenta = () => {
        if (window.AuralisAudioService) {
          resolve(window.AuralisAudioService);
          return;
        }
        if (Date.now() - t0 > 3000) {
          resolve(null);
          return;
        }
        setTimeout(intenta, 200);
      };
      intenta();
    });
  }

  // Opcion C: al abrir la app, si ya hay una cancion activa, mostrar la
  // notificacion multimedia inmediatamente en lugar de esperar a iniciar una cancion.
  setTimeout(async () => {
    const svc = await esperarAudioService();
    if (currentTrack && svc) {
      logDebug("INIT", "Restaurando notificacion al abrir app: track=" + currentTrack.id);
      const isFav = esCancionFavorita(currentTrack);
      svc.startAudioService(
        currentTrack.nombre, currentTrack.artista, currentTrack.album || "",
        currentTrack.portadaUrl || "", currentTrack.id, false, isFav);
      if (isPlaying) {
        svc.setAudioServicePlaying(true);
        logDebug("INIT", "setAudioServicePlaying(true) al restaurar notificacion");
      }
      logDebug("INIT", "Notificacion restaurada al abrir app");
    } else {
      logDebug("INIT", "No hay cancion activa para notificacion al abrir: currentTrack=" + !!currentTrack + " AuralisAudioService=" + !!(svc || window.AuralisAudioService));
    }
  }, 800);
} catch (err) {
  logDebug("FATAL_INIT", "Error fatal durante la inicialización: " + (err.message || String(err)));
  console.error("[Auralis] Error fatal durante la inicialización:", err);
  try {
    toast("Error al iniciar la aplicación");
  } catch { /* toast puede no estar listo */ }
}

logDebug("INIT", "IIFE finalizado, app cargada en el WebView");

})();
