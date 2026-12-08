(() => {
  "use strict";

  // ---------- Elementos del DOM ----------
  const el = {
    feed: document.getElementById("feed"),
    buscadorTop: document.getElementById("buscadorTop"),
    tabTodas: document.getElementById("tabTodas"),
    tabMusica: document.getElementById("tabMusica"),

    // Sesión / usuarios
    userChip: document.getElementById("userChip"),
    userAvatar: document.getElementById("userAvatar"),
    userName: document.getElementById("userName"),
    modalUsers: document.getElementById("modalUsers"),
    newUserName: document.getElementById("newUserName"),
    btnCreateUser: document.getElementById("btnCreateUser"),
    userList: document.getElementById("userList"),

    // Modal Crear
    modalCrear: document.getElementById("modalCrear"),
    nuevaPlaylist: document.getElementById("nuevaPlaylist"),
    btnCrearPlaylist: document.getElementById("btnCrearPlaylist"),
    btnSubirCancionModal: document.getElementById("btnSubirCancionModal"),

    // Subida de música local
    btnSubirCancion: document.getElementById("btnSubirCancion"),
    inputArchivos: document.getElementById("inputArchivos"),
    btnImportarCarpeta: document.getElementById("btnImportarCarpeta"),
    inputCarpetaMasiva: document.getElementById("inputCarpetaMasiva"),

    // Audio
    audioPlayer: document.getElementById("audioPlayer"),

    // Mini player inferior
    miniPlayer: document.getElementById("miniPlayer"),
    miniCover: document.getElementById("miniCover"),
    miniTitle: document.getElementById("miniTitle"),
    miniArtist: document.getElementById("miniArtist"),
    miniTime: document.getElementById("miniTime"),
    miniProgressBar: document.getElementById("miniProgressBar"),
    miniPlay: document.getElementById("miniPlay"),
    miniNext: document.getElementById("miniNext"),
    miniAbrirNP: document.getElementById("miniAbrirNP"),

    // Panel Ahora suena (se abre sobre el contenido)
    btnCerrarNP: document.getElementById("btnCerrarNP"),
    npCover: document.getElementById("npCover"),
    npTitle: document.getElementById("npTitle"),
    npArtist: document.getElementById("npArtist"),
    npTime: document.getElementById("npTime"),
    npDuration: document.getElementById("npDuration"),
    npProgress: document.getElementById("npProgress"),
    npVolume: document.getElementById("npVolume"),
    npPlay: document.getElementById("npPlay"),
    npPrev: document.getElementById("npPrev"),
    npNext: document.getElementById("npNext"),
    npLike: document.getElementById("npLike"),
    nowPlayingPanel: document.getElementById("nowPlayingPanel"),

    // Barra de navegación inferior
    navInicio: document.getElementById("navInicio"),
    navBuscar: document.getElementById("navBuscar"),
    navBiblioteca: document.getElementById("navBiblioteca"),
    navCrear: document.getElementById("navCrear"),
    iconInicio: document.getElementById("iconInicio"),
    iconBuscar: document.getElementById("iconBuscar"),
    iconBiblioteca: document.getElementById("iconBiblioteca"),
    iconCrear: document.getElementById("iconCrear"),

    // Toasts
    toast: document.getElementById("toast"),

    // Drawer / menú hamburguesa
    btnHamburguesa: document.getElementById("btnHamburguesa"),
    drawerMenu: document.getElementById("drawerMenu"),
    drawerOverlay: document.getElementById("drawerOverlay"),
    btnCerrarDrawer: document.getElementById("btnCerrarDrawer"),
    drawerOpciones: document.getElementById("drawerOpciones"),
    submenuOpciones: document.getElementById("submenuOpciones"),
    btnConfigurarCarpeta: document.getElementById("btnConfigurarCarpeta"),
    inputCarpeta: document.getElementById("inputCarpeta"),
    drawerRefrescar: document.getElementById("drawerRefrescar"),

    // Modal carpeta predeterminada
    modalCarpeta: document.getElementById("modalCarpeta"),
    btnCarpetaOk: document.getElementById("btnCarpetaOk"),
    btnCarpetaConfigurar: document.getElementById("btnCarpetaConfigurar"),
    folderPathSection: document.getElementById("folderPathSection"),
    folderPathTexto: document.getElementById("folderPathTexto"),
  };

  // ---------- Estado ----------
  let db = null;
  let dbLista = false;
  let currentUser = null;
  let currentTrack = null;
  let isPlaying = false;
  let animationFrame = null;
  let canciones = [];
  let playlists = [];
  let terminoBusqueda = "";
  let vistaActual = "todas"; // "todas" | "musica" | "buscar"
  let submenuAbierto = false;
  let playlistActiva = null; // array de canciones de la playlist en reproducción
  let favoritoLock = Promise.resolve();

  function escapeHtml(texto) {
    const div = document.createElement("div");
    div.textContent = texto || "";
    return div.innerHTML;
  }

  // ---------- IndexedDB ----------
  function openDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("AuralisDB", 5);
      request.onupgradeneeded = (event) => {
        const database = event.target.result;
        if (!database.objectStoreNames.contains("usuarios")) {
          const store = database.createObjectStore("usuarios", { keyPath: "id", autoIncrement: true });
          store.createIndex("nombre", "nombre", { unique: false });
        }
        if (!database.objectStoreNames.contains("canciones")) {
          const store = database.createObjectStore("canciones", { keyPath: "id", autoIncrement: true });
          store.createIndex("tipo", "tipo", { unique: false });
        }
        if (!database.objectStoreNames.contains("reproducciones")) {
          database.createObjectStore("reproducciones", { keyPath: "id", autoIncrement: true });
        }
        if (!database.objectStoreNames.contains("favoritos")) {
          database.createObjectStore("favoritos", { keyPath: "id", autoIncrement: true });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function asignarIconosNav() {
    el.iconInicio.src = ICON_AURALIS_LOGO;
    el.iconBuscar.src = "./lupa.png";
    el.iconBiblioteca.src = ICON_MUSIC_LIBRARY;
    el.iconCrear.src = ICON_PLAYLISTS;

    const estiloImg = 'style="width:100%;height:100%;display:block;"';
    el.miniPlay.innerHTML = `<img src="${ICON_PLAY}" ${estiloImg}>`;
    el.npPlay.innerHTML = `<img src="${ICON_PLAY}" ${estiloImg}>`;
    el.npPrev.innerHTML = `<img src="${ICON_PREVIOUS_TRACK}" ${estiloImg}>`;
    el.npNext.innerHTML = `<img src="${ICON_NEXT_TRACK}" ${estiloImg}>`;
    el.miniNext.innerHTML = `<img src="${ICON_NEXT_TRACK}" ${estiloImg}>`;
    el.npLike.innerHTML = `<img src="${ICON_FAVORITES}" ${estiloImg}>`;
  }

  async function initDB() {
    try {
      db = await openDB();
      dbLista = true;
      await cargarUsuario();
      await renderBiblioteca();
      renderUsuarios();
      asignarIconosNav();
      if (!currentUser) {
        el.modalUsers.classList.add("open");
      }
    } catch (err) {
      console.error("Auralis: no se pudo abrir IndexedDB", err);
      mostrarToast("No se pudo iniciar la base de datos local");
    }
  }

  // ---------- Usuarios ----------
  async function cargarUsuario() {
    const tx = db.transaction("usuarios", "readonly");
    const store = tx.objectStore("usuarios");
    const users = await new Promise((resolve) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
    });
    if (users.length > 0) {
      await setCurrentUser(users[0]);
    }
  }

  async function setCurrentUser(user) {
    currentUser = user;
    el.userName.textContent = user.nombre;
    el.userAvatar.textContent = (user.avatar || user.nombre.charAt(0).toUpperCase()).slice(0, 1);
    el.userAvatar.style.background = colorParaUsuario(user.id);
    renderBiblioteca();
    renderUsuarios();
    if (user.defaultFolder) {
      el.folderPathSection.style.display = "block";
      el.folderPathTexto.textContent = `Carpeta predeterminada: ${user.defaultFolder}`;
    } else {
      el.folderPathSection.style.display = "none";
    }
  }

  function colorParaUsuario(id) {
    const colores = ["#7c3aed", "#0ea5e9", "#ef4444", "#10b981", "#eab308", "#a855f7", "#14b8a6"];
    return colores[(id || 1) % colores.length];
  }

  async function crearUsuario(nombre) {
    if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
    if (!nombre.trim()) {
      mostrarToast("Escribe un nombre");
      return;
    }
    const tx = db.transaction("usuarios", "readwrite");
    const store = tx.objectStore("usuarios");
    await new Promise((resolve) => {
      const req = store.add({
        nombre: nombre.trim(),
        avatar: nombre.trim().charAt(0).toUpperCase(),
        fechaCreacion: Date.now(),
      });
      req.onsuccess = resolve;
    });
    el.newUserName.value = "";
    const tx2 = db.transaction("usuarios", "readonly");
    const store2 = tx2.objectStore("usuarios");
    const users = await new Promise((resolve) => {
      const req = store2.getAll();
      req.onsuccess = () => resolve(req.result);
    });
    const nuevo = users[users.length - 1];
    await setCurrentUser(nuevo);
    mostrarToast(`Sesión: ${nuevo.nombre}`);
    if (!nuevo.defaultFolder) {
      el.modalCarpeta.classList.add("open");
    }
  }

  async function listarUsuarios() {
    const tx = db.transaction("usuarios", "readonly");
    const store = tx.objectStore("usuarios");
    return await new Promise((resolve) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
    });
  }

  async function renderUsuarios() {
    el.userList.innerHTML = "";
    const users = await listarUsuarios();
    for (const user of users) {
      const node = document.createElement("div");
      node.className = "user-item";
      const nombreUsuario = escapeHtml(user.nombre);
      const inicialUsuario = (user.nombre || "").charAt(0).toUpperCase();
      node.innerHTML = `
        <div class="avatar" style="background:${colorParaUsuario(user.id)}">${inicialUsuario}</div>
        <div class="name">${nombreUsuario}</div>
        <button class="icon-btn" data-id="${user.id}" title="Seleccionar">✓</button>
      `;
      node.querySelector("button").addEventListener("click", async () => {
        await setCurrentUser(user);
        mostrarToast(`Sesión: ${user.nombre}`);
        el.modalUsers.classList.remove("open");
      });
      el.userList.appendChild(node);
    }
  }

  // ---------- Biblioteca local ----------
  function colorParaNombre(nombre) {
    let hash = 0;
    for (let i = 0; i < nombre.length; i++) {
      hash = ((hash << 5) - hash) + nombre.charCodeAt(i);
      hash |= 0;
    }
    const h = Math.abs(hash) % 360;
    return `hsl(${h}, 65%, 45%)`;
  }

  function portadaHTML(nombre, portadaUrl) {
    if (portadaUrl) {
      return `
        <img src="${portadaUrl}" alt="Portada" style="width:100%;height:100%;object-fit:cover;display:block;">
      `;
    }
    const color = colorParaNombre(nombre);
    const letra = (nombre || "?").charAt(0).toUpperCase();
    return `
      <div class="card-cover" style="background:${color}; color:#000">${letra}</div>
    `;
  }

  function obtenerDuracion(blob) {
    return new Promise((resolve) => {
      const audio = new Audio();
      const url = URL.createObjectURL(blob);
      audio.onloadedmetadata = () => {
        URL.revokeObjectURL(url);
        resolve(Math.floor(audio.duration) || 0);
      };
      audio.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(0);
      };
      audio.src = url;
    });
  }

  async function guardarCancion(archivo, portadaBlob) {
    return new Promise((resolve, reject) => {
      const lector = new FileReader();
      lector.onload = async () => {
        const arrayBuffer = lector.result;
        const blob = new Blob([arrayBuffer], { type: archivo.type });
        const duracion = await obtenerDuracion(blob);
        const cancion = {
          nombre: archivo.name.replace(/\.[^/.]+$/, ""),
          artista: "Desconocido",
          album: "Local",
          duracion,
          archivo: blob,
          fechaAgregado: Date.now(),
        };
        if (portadaBlob) {
          cancion.portadaUrl = URL.createObjectURL(portadaBlob);
        }
        const tx = db.transaction("canciones", "readwrite");
        const store = tx.objectStore("canciones");
        const req = store.add(cancion);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => {
          const err = req.error;
          if (err && err.name === "QuotaExceededError") {
            reject(new Error("QuotaExceededError: almacenamiento local lleno"));
          } else {
            reject(err);
          }
        };
      };
      lector.onerror = () => reject(lector.error);
      lector.readAsArrayBuffer(archivo);
    });
  }

  async function subirCanciones() {
    if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
    const files = Array.from(el.inputArchivos.files);
    if (files.length === 0) return;
    const audioFiles = files.filter((f) => f.type.startsWith("audio/"));
    const resultados = await Promise.allSettled(
      audioFiles.map((file) => guardarCancion(file))
    );
    const exitosos = resultados.filter((r) => r.status === "fulfilled").length;
    const fallidos = resultados.filter((r) => r.status === "rejected").length;
    const ignorados = files.length - audioFiles.length;
    el.inputArchivos.value = "";
    await renderBiblioteca();
    let msg = `${exitosos} canción(es) subida(s)`;
    if (ignorados > 0) msg += `, ${ignorados} no son de audio`;
    if (fallidos > 0) msg += `, ${fallidos} fallaron`;
    mostrarToast(msg);
  }

  const PORTADA_NOMBRES = ["cover.jpg", "cover.jpeg", "cover.png", "folder.jpg", "folder.jpeg", "folder.png", "art.jpg", "art.jpeg", "art.png"];

  function esImagenDePortada(archivo) {
    const nombre = archivo.name.toLowerCase();
    return PORTADA_NOMBRES.includes(nombre) && archivo.type.startsWith("image/");
  }

  function carpetaDe(archivo) {
    const rel = archivo.webkitRelativePath || "";
    const partes = rel.split("/");
    partes.pop();
    return partes.join("/");
  }

  async function importarCarpetaMasiva() {
    if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
    const files = Array.from(el.inputCarpetaMasiva.files);
    if (files.length === 0) return;
    const audioFiles = files.filter((f) => f.type.startsWith("audio/"));
    if (audioFiles.length === 0) {
      mostrarToast("No se encontraron archivos de audio en la carpeta");
      el.inputCarpetaMasiva.value = "";
      return;
    }
    const imagenes = files.filter(esImagenDePortada);
    const portadasPorCarpeta = {};
    for (const img of imagenes) {
      const carpeta = carpetaDe(img);
      if (!portadasPorCarpeta[carpeta]) {
        portadasPorCarpeta[carpeta] = img;
      }
    }
    const total = audioFiles.length;
    let exitosos = 0;
    let fallidos = 0;
    for (let i = 0; i < total; i++) {
      try {
        const carpeta = carpetaDe(audioFiles[i]);
        const portadaBlob = portadasPorCarpeta[carpeta] || null;
        await guardarCancion(audioFiles[i], portadaBlob);
        exitosos++;
        if (total <= 10 || (i + 1) % 5 === 0 || (i + 1) === total) {
          mostrarToast(`Importando ${i + 1} de ${total}…`);
        }
      } catch (err) {
        fallidos++;
        console.warn("Auralis: no se pudo importar", audioFiles[i].name, err);
      }
    }
    el.inputCarpetaMasiva.value = "";
    await renderBiblioteca();
    let msg = `${exitosos} canción(es) importada(s)`;
    if (fallidos > 0) msg += `, ${fallidos} fallaron`;
    mostrarToast(msg);
  }

  async function listarCanciones() {
    const tx = db.transaction("canciones", "readonly");
    const store = tx.objectStore("canciones");
    return await new Promise((resolve) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
    });
  }

  // ---------- Playlists (mismas filas que las canciones, solo agrupaciones) ----------
async function listarTodo() {
  const tx = db.transaction("canciones", "readonly");
  const store = tx.objectStore("canciones");
  return await new Promise((resolve) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result);
  });
}

async function crearPlaylist(nombre) {
  if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
  if (!nombre.trim()) {
    mostrarToast("Escribe un nombre");
    return;
  }
  const tx = db.transaction("canciones", "readwrite");
  const store = tx.objectStore("canciones");
  await new Promise((resolve) => {
    const req = store.add({
      nombre: nombre.trim(),
      tipo: "playlist",
      canciones: [],
      fechaCreacion: Date.now(),
    });
    req.onsuccess = resolve;
  });
  await renderBiblioteca();
  mostrarToast(`Playlist "${nombre.trim()}" creada`);
}

async function agregarCancionPlaylist(playlistId, cancionId) {
  if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
  const tx = db.transaction("canciones", "readwrite");
  const store = tx.objectStore("canciones");
  const playlist = await new Promise((resolve) => {
    const req = store.get(playlistId);
    req.onsuccess = () => resolve(req.result);
  });
  if (!playlist || playlist.tipo !== "playlist") return;
  if (!playlist.canciones) playlist.canciones = [];
  if (!playlist.canciones.includes(cancionId)) {
    playlist.canciones.push(cancionId);
    return new Promise((resolve, reject) => {
      const req = store.put(playlist);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }
}

function abrirSelectorPlaylist(cancionId) {
  if (!playlists || playlists.length === 0) {
    mostrarToast("Crea una playlist primero");
    return;
  }
  const previo = document.getElementById("modalSelectorPlaylist");
  if (previo) previo.remove();

  const modal = document.createElement("div");
  modal.className = "modal open";
  modal.id = "modalSelectorPlaylist";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Elegir playlist");

  const lista = playlists.map((p) => `
    <div class="user-item" style="cursor:pointer;">
      <div class="name">${escapeHtml(p.nombre)}</div>
      <button class="icon-btn" data-id="${p.id}" title="Seleccionar">✓</button>
    </div>
  `).join("");

  modal.innerHTML = `
    <div class="panel">
      <h3>Agregar a playlist</h3>
      <div class="user-list">${lista}</div>
      <button class="btn-outline" id="btnCerrarSelector" style="margin-top:1rem;">Cancelar</button>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll('[data-id]').forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const pid = btn.getAttribute("data-id");
      agregarCancionPlaylist(pid, cancionId).then(() => {
        const nombre = playlists.find((p) => p.id === pid)?.nombre || "playlist";
        mostrarToast(`Agregado a "${escapeHtml(nombre)}"`);
        modal.remove();
      }).catch(() => {
        mostrarToast("No se pudo agregar a la playlist");
        modal.remove();
      });
    });
  });

  modal.querySelector("#btnCerrarSelector").addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) modal.remove();
  });
}

// ---------- Render ----------
async function renderBiblioteca() {
  if (!dbLista) return;
  el.feed.innerHTML = "";

  const todo = await listarTodo();

  const listaPlaylists = todo.filter((item) => item.tipo === "playlist");
  let listaCanciones = todo.filter((item) => item.tipo !== "playlist");

  playlists = listaPlaylists;

  if (terminoBusqueda.trim()) {
    const q = terminoBusqueda.toLowerCase();
    listaCanciones = listaCanciones.filter(
      (c) =>
        c.nombre.toLowerCase().includes(q) ||
        c.artista.toLowerCase().includes(q) ||
        c.album.toLowerCase().includes(q)
    );
  }
  canciones = listaCanciones;

  // Cargar favoritos del usuario actual una sola vez (evita lecturas N+1)
  let favoritosUsuario = [];
  if (currentUser) {
    favoritosUsuario = await new Promise((resolve) => {
      const tx = db.transaction("favoritos", "readonly");
      const store = tx.objectStore("favoritos");
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
    });
  }

  const hayPlaylists = vistaActual !== "musica" && playlists.length > 0;
  const hayCanciones = canciones.length > 0;

  if (!hayPlaylists && !hayCanciones) {
    if (terminoBusqueda.trim()) {
      el.feed.innerHTML = `
        <div class="empty-state">
          <div class="icon"><img src="./auriculares.gif" alt="Buscar" style="width:120px;height:120px;object-fit:contain;filter:brightness(1.15);"></div>
          <h3>No se encontraron resultados</h3>
          <p>Prueba con otro nombre de canción, artista o álbum.</p>
        </div>
      `;
    } else {
      el.feed.innerHTML = `
        <div class="empty-state">
          <div class="icon"><img src="./auriculares.gif" alt="Auriculares" style="width:120px;height:120px;object-fit:contain;filter:brightness(1.15);"></div>
          <h3>Biblioteca vacía</h3>
          <p>Haz clic en <img src="./carpeta-musica.png" alt="carpeta" style="width:20px;height:20px;object-fit:contain;vertical-align:middle;margin-right:4px;"> para subir tu música local (MP3, WAV, etc.).</p>
        </div>
      `;
    }
    return;
  }

  // Sección Playlists
  if (hayPlaylists) {
    const seccionPlaylists = document.createElement("div");
    seccionPlaylists.className = "seccion";
    seccionPlaylists.innerHTML = `
      <h3 class="seccion-titulo">Playlists</h3>
      <div class="grid" id="grid-playlists"></div>
    `;
    el.feed.appendChild(seccionPlaylists);
    const gridPlaylists = seccionPlaylists.querySelector("#grid-playlists");

    for (const playlist of playlists) {
      const node = document.createElement("article");
      node.className = `song-card playlist-card ${currentTrack && currentTrack.id === playlist.id ? "active" : ""}`;
      node.setAttribute("tabindex", "0");
      node.setAttribute("role", "button");
      node.setAttribute("aria-label", `Reproducir playlist ${escapeHtml(playlist.nombre)}`);
      node.innerHTML = `
        ${portadaHTML(playlist.nombre)}
        <div class="card-info">
          <div class="card-title">${escapeHtml(playlist.nombre)}</div>
          <div class="card-artist">${playlist.canciones ? playlist.canciones.length : 0} canción(es)</div>
        </div>
        <div class="card-actions">
          <button class="icon-btn" data-id="${playlist.id}" title="Reproducir playlist" aria-label="Reproducir playlist">▶</button>
        </div>
      `;
      node.querySelector(".icon-btn").addEventListener("click", (ev) => {
        ev.stopPropagation();
        reproducirPlaylist(playlist);
      });
      node.addEventListener("click", () => reproducirPlaylist(playlist));
      node.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          reproducirPlaylist(playlist);
        }
      });
      gridPlaylists.appendChild(node);
    }
  }

  // Sección Música
  if (hayCanciones) {
    const seccionMusica = document.createElement("div");
    seccionMusica.className = "seccion";
    seccionMusica.innerHTML = `
      <h3 class="seccion-titulo">Música</h3>
      <div class="grid" id="grid-canciones"></div>
    `;
    el.feed.appendChild(seccionMusica);
    const gridCanciones = seccionMusica.querySelector("#grid-canciones");

    for (const cancion of canciones) {
      const fav = favoritosUsuario.some(
        (f) => f.usuarioId === currentUser.id && f.cancionId === cancion.id
      );
      const node = document.createElement("article");
      node.className = `song-card ${currentTrack && currentTrack.id === cancion.id ? "active" : ""}`;
      node.setAttribute("tabindex", "0");
      node.setAttribute("role", "button");
      node.setAttribute("aria-label", `Canción ${escapeHtml(cancion.nombre)} de ${escapeHtml(cancion.artista)}`);
      node.innerHTML = `
        ${portadaHTML(cancion.nombre, cancion.portadaUrl)}
        <div class="card-info">
          <div class="card-title">${escapeHtml(cancion.nombre)}</div>
          <div class="card-artist">${escapeHtml(cancion.artista)} · ${escapeHtml(cancion.album)}</div>
        </div>
        <div class="card-actions">
          <button class="icon-btn like-btn ${fav ? "liked" : ""}" data-id="${cancion.id}" aria-label="${fav ? "Quitar me gusta" : "Me gusta"}"><img src="${ICON_FAVORITES}" style="width:100%;height:100%;display:block;"></button>
          <button class="icon-btn" data-id="${cancion.id}" title="Agregar a playlist" aria-label="Agregar a playlist">⊕</button>
        </div>
      `;
      node.querySelector(".like-btn").addEventListener("click", (ev) => {
        ev.stopPropagation();
        toggleFavorito(cancion.id);
      });
      node.querySelector('[title="Agregar a playlist"]').addEventListener("click", (ev) => {
        ev.stopPropagation();
        abrirSelectorPlaylist(cancion.id);
      });
      node.addEventListener("click", () => {
        playlistActiva = null;
        reproducirLocal(cancion);
      });
      node.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          playlistActiva = null;
          reproducirLocal(cancion);
        }
      });
      gridCanciones.appendChild(node);
    }
  }
}

async function reproducirPlaylist(playlist) {
  if (!playlist.canciones || playlist.canciones.length === 0) {
    mostrarToast("Esta playlist está vacía");
    return;
  }
  playlistActiva = [];
  for (const id of playlist.canciones) {
    let c = canciones.find((t) => t.id === id);
    if (!c) {
      const todo = await listarTodo();
      c = todo.find((t) => t.id === id);
    }
    if (c) playlistActiva.push(c);
  }
  if (playlistActiva.length === 0) {
    mostrarToast("No se encontraron canciones de la playlist");
    return;
  }
  reproducirLocal(playlistActiva[0]);
}

// ---------- Reproductor local ----------
  let audioUrlActual = null;

  async function reproducirLocal(cancion) {
    if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
    currentTrack = cancion;
    isPlaying = false;
    pausarAudio();
    cancelarReloj();

    // Revoca la URL del objeto anterior para no fugar memoria
    if (audioUrlActual) {
      URL.revokeObjectURL(audioUrlActual);
      audioUrlActual = null;
    }

    // Mini player inferior
    el.miniCover.innerHTML = portadaHTML(cancion.nombre, cancion.portadaUrl);
    el.miniTitle.textContent = cancion.nombre;
    el.miniArtist.textContent = `${cancion.artista} · ${cancion.album}`;
    el.miniTime.textContent = "0:00";
    el.miniProgressBar.style.width = "0%";
    el.miniPlay.querySelector("img").src = ICON_PAUSE;
    el.miniPlay.classList.add("playing");

    // Panel Ahora suena
    el.npCover.innerHTML = portadaHTML(cancion.nombre, cancion.portadaUrl);
    el.npTitle.textContent = cancion.nombre;
    el.npArtist.textContent = `${cancion.artista} · ${cancion.album}`;
    el.npTime.textContent = "0:00";
    el.npDuration.textContent = formatearTiempo(cancion.duracion);
    el.npProgress.max = cancion.duracion;
    el.npProgress.value = 0;
    el.npPlay.querySelector("img").src = ICON_PAUSE;
    el.npPlay.classList.add("playing");

    renderBiblioteca();
    el.miniPlayer.classList.remove("hidden");

    const url = URL.createObjectURL(cancion.archivo);
    audioUrlActual = url;
    el.audioPlayer.src = url;

    try {
      await el.audioPlayer.play();
      isPlaying = true;
      await registrarReproduccion(cancion.id);
      iniciarReloj();
    } catch (err) {
      console.warn("Auralis: no se pudo reproducir", err);
      mostrarToast("No se pudo reproducir la canción");
      isPlaying = false;
      [el.miniPlay, el.npPlay].forEach((btn) => {
        btn.querySelector("img").src = ICON_PLAY;
        btn.classList.remove("playing");
      });
    }
  }

  function pausarAudio() {
    if (el.audioPlayer) el.audioPlayer.pause();
  }

  function detenerAudio() {
    if (audioUrlActual) {
      URL.revokeObjectURL(audioUrlActual);
      audioUrlActual = null;
    }
    pausarAudio();
    isPlaying = false;
    currentTrack = null;
    [el.miniPlay, el.npPlay].forEach((btn) => {
      btn.querySelector("img").src = ICON_PLAY;
      btn.classList.remove("playing");
    });
    el.npProgress.value = 0;
    el.npTime.textContent = "0:00";
    el.miniProgressBar.style.width = "0%";
    el.miniTime.textContent = "0:00";
    renderBiblioteca();
  }

  function togglePlay() {
    if (!currentTrack) return;
    if (!isPlaying) {
      el.audioPlayer
        .play()
        .then(() => {
          isPlaying = true;
          [el.miniPlay, el.npPlay].forEach((btn) => {
            btn.querySelector("img").src = ICON_PAUSE;
            btn.classList.add("playing");
          });
          iniciarReloj();
        })
        .catch(() => {
          mostrarToast("No se pudo reproducir la canción");
        });
    } else {
      pausarAudio();
      isPlaying = false;
      [el.miniPlay, el.npPlay].forEach((btn) => {
        btn.querySelector("img").src = ICON_PLAY;
        btn.classList.remove("playing");
      });
    }
  }

  function siguiente() {
    if (!currentTrack) return;
    const lista = playlistActiva || canciones;
    const idx = lista.findIndex((t) => t.id === currentTrack.id);
    const next = lista[(idx + 1) % lista.length];
    reproducirLocal(next);
  }

  function anterior() {
    if (!currentTrack) return;
    const lista = playlistActiva || canciones;
    const idx = lista.findIndex((t) => t.id === currentTrack.id);
    const prev = lista[(idx - 1 + lista.length) % lista.length];
    reproducirLocal(prev);
  }

  function iniciarReloj() {
    cancelarReloj();
    const tick = () => {
      if (!isPlaying) return;
      const audio = el.audioPlayer;
      el.npProgress.max = audio.duration || currentTrack.duracion;
      el.npProgress.value = audio.currentTime;
      el.npProgress.setAttribute("aria-valuenow", Math.floor(audio.currentTime));
      el.npTime.textContent = formatearTiempo(audio.currentTime);
      el.npDuration.textContent = formatearTiempo(audio.duration || currentTrack.duracion);
      el.miniProgressBar.style.width = `${(audio.currentTime / (audio.duration || currentTrack.duracion)) * 100}%`;
      el.miniTime.textContent = formatearTiempo(audio.currentTime);
      if (audio.duration && audio.currentTime >= audio.duration) {
        detenerAudio();
      } else {
        animationFrame = requestAnimationFrame(tick);
      }
    };
    animationFrame = requestAnimationFrame(tick);
  }

  function cancelarReloj() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  // ---------- Favoritos e historial ----------
  async function registrarReproduccion(trackId) {
    if (!currentUser) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("reproducciones", "readwrite");
      const store = tx.objectStore("reproducciones");
      const req = store.add({ usuarioId: currentUser.id, cancionId: trackId, fecha: Date.now() });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function toggleFavorito(trackId) {
    if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
    if (!currentUser) return;
    favoritoLock = favoritoLock.then(async () => {
      if (!currentUser) return;
      const tx = db.transaction("favoritos", "readwrite");
      const store = tx.objectStore("favoritos");
      const existentes = await new Promise((resolve, reject) => {
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      const miFavorito = existentes.find(
        (f) => f.usuarioId === currentUser.id && f.cancionId === trackId
      );
      await new Promise((resolve, reject) => {
        if (miFavorito) {
          const req = store.delete(miFavorito.id);
          req.onsuccess = () => resolve();
          req.onerror = () => reject(req.error);
        } else {
          const req = store.add({ usuarioId: currentUser.id, cancionId: trackId, fecha: Date.now() });
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        }
      });
      renderBiblioteca();
      actualizarLikeBtn();
    });
    return favoritoLock;
  }

  async function esFavorito(trackId) {
    if (!currentUser || !db) return false;
    const tx = db.transaction("favoritos", "readonly");
    const store = tx.objectStore("favoritos");
    const lista = await new Promise((resolve) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
    });
    return lista.some(
      (f) => f.usuarioId === currentUser.id && f.cancionId === trackId
    );
  }

  async function actualizarLikeBtn() {
    if (!currentTrack) return;
    const fav = await esFavorito(currentTrack.id);
    el.npLike.querySelector("img").src = ICON_FAVORITES;
    el.npLike.classList.toggle("liked", fav);
    el.npLike.setAttribute("aria-pressed", fav ? "true" : "false");
    renderBiblioteca();
  }

  // ---------- Utilidades ----------
  function formatearTiempo(segundos) {
    const m = Math.floor(segundos / 60);
    const s = Math.floor(segundos % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  // ---------- Drawer (menú hamburguesa) ----------
  function abrirDrawer() {
    el.drawerMenu.classList.add("open");
    el.drawerOverlay.classList.add("open");
    el.drawerMenu.setAttribute("aria-hidden", "false");
    el.btnHamburguesa.setAttribute("aria-expanded", "true");
  }

  function cerrarDrawer() {
    el.drawerMenu.classList.remove("open");
    el.drawerOverlay.classList.remove("open");
    el.submenuOpciones.classList.remove("open");
    submenuAbierto = false;
    el.drawerMenu.setAttribute("aria-hidden", "true");
    el.btnHamburguesa.setAttribute("aria-expanded", "false");
    el.drawerOpciones.setAttribute("aria-expanded", "false");
  }

  function toggleSubmenuOpciones() {
    submenuAbierto = !submenuAbierto;
    el.submenuOpciones.classList.toggle("open", submenuAbierto);
    el.submenuOpciones.setAttribute("aria-hidden", !submenuAbierto);
    el.drawerOpciones.setAttribute("aria-expanded", submenuAbierto);
    const chevron = document.getElementById("chevronOpciones");
    if (chevron) chevron.classList.toggle("girado", submenuAbierto);
  }

  async function configurarCarpeta() {
    if (!dbLista) { mostrarToast("Base de datos aún no está lista"); return; }
    el.inputCarpeta.value = "";
    return new Promise((resolve) => {
      const handler = async () => {
        const files = Array.from(el.inputCarpeta.files);
        const audioFiles = files.filter((f) => f.type.startsWith("audio/"));
        if (audioFiles.length === 0) {
          mostrarToast("No se encontraron archivos de audio en la carpeta");
          el.inputCarpeta.value = "";
          resolve();
          return;
        }
        for (const file of audioFiles) {
          try {
            await guardarCancion(file);
          } catch (err) {
            if (err.message && err.message.includes("QuotaExceededError")) {
              mostrarToast("Almacenamiento lleno: no se guardaron todas las canciones de la carpeta");
              break;
            }
            throw err;
          }
        }
        const nombreCarpeta = (audioFiles[0].webkitRelativePath || "").split("/")[0] || "Carpeta";
        if (currentUser) {
          const tx = db.transaction("usuarios", "readwrite");
          const store = tx.objectStore("usuarios");
          const user = await new Promise((resolveUser) => {
            const req = store.get(currentUser.id);
            req.onsuccess = () => resolveUser(req.result);
          });
          if (user) {
            user.defaultFolder = nombreCarpeta;
            user.carpetaConfigurada = true;
            await new Promise((resolve, reject) => {
              const req = store.put(user);
              req.onsuccess = () => resolve();
              req.onerror = () => reject(req.error);
            });
            currentUser = user;
            el.userName.textContent = user.nombre;
          }
        }
        await renderBiblioteca();
        mostrarToast(`${audioFiles.length} canción(es) cargadas desde "${nombreCarpeta}"`);
        el.inputCarpeta.value = "";
        resolve();
      };
      el.inputCarpeta.addEventListener("change", handler, { once: true });
      el.inputCarpeta.click();
    });
  }

  // ---------- Eventos ----------
  // Mini player
  el.miniPlay.addEventListener("click", togglePlay);
  el.miniNext.addEventListener("click", siguiente);
  el.miniAbrirNP.addEventListener("click", () => {
    el.nowPlayingPanel.classList.add("open");
  });

  // Mini player: al tocar la info se abre el panel Ahora suena
  el.miniPlayer.addEventListener("click", (ev) => {
    if (ev.target.closest(".icon-btn")) return;
    el.nowPlayingPanel.classList.add("open");
  });

  // Panel Ahora suena
  el.btnCerrarNP.addEventListener("click", () => {
    el.nowPlayingPanel.classList.remove("open");
  });

  el.npPlay.addEventListener("click", togglePlay);
  el.npNext.addEventListener("click", siguiente);
  el.npPrev.addEventListener("click", anterior);

  el.npLike.addEventListener("click", async () => {
    if (!currentTrack) return;
    await toggleFavorito(currentTrack.id);
    actualizarLikeBtn();
  });

  el.npProgress.addEventListener("input", () => {
    if (!el.audioPlayer) return;
    const valor = parseFloat(el.npProgress.value);
    el.audioPlayer.currentTime = valor;
    el.npTime.textContent = formatearTiempo(valor);
    el.npProgress.setAttribute("aria-valuenow", Math.floor(valor));
  });

  el.npVolume.addEventListener("input", () => {
    if (!el.audioPlayer) return;
    el.audioPlayer.volume = parseFloat(el.npVolume.value);
    el.npVolume.setAttribute("aria-valuenow", el.npVolume.value);
  });

  // Subida de música
  el.btnSubirCancion.addEventListener("click", () => {
    el.inputArchivos.click();
  });

  el.inputArchivos.addEventListener("change", subirCanciones);

  el.btnImportarCarpeta.addEventListener("click", () => {
    el.inputCarpetaMasiva.click();
  });

  el.inputCarpetaMasiva.addEventListener("change", importarCarpetaMasiva);

  el.btnCreateUser.addEventListener("click", async () => {
    await crearUsuario(el.newUserName.value);
  });

  el.userChip.addEventListener("click", () => {
    el.modalUsers.classList.add("open");
    el.newUserName.focus();
  });

  el.modalUsers.addEventListener("click", (ev) => {
    if (ev.target === el.modalUsers) el.modalUsers.classList.remove("open");
  });

  // Modal Crear
  el.btnCrearPlaylist.addEventListener("click", async () => {
    await crearPlaylist(el.nuevaPlaylist.value);
    el.nuevaPlaylist.value = "";
    el.modalCrear.classList.remove("open");
    el.nuevaPlaylist.focus();
  });

  el.btnSubirCancionModal.addEventListener("click", () => {
    el.modalCrear.classList.remove("open");
    el.inputArchivos.click();
  });

  el.modalCrear.addEventListener("click", (ev) => {
    if (ev.target === el.modalCrear) el.modalCrear.classList.remove("open");
  });

  // Drawer / menú hamburguesa
  el.btnHamburguesa.addEventListener("click", abrirDrawer);
  el.btnCerrarDrawer.addEventListener("click", cerrarDrawer);
  el.drawerOverlay.addEventListener("click", cerrarDrawer);
  el.drawerOpciones.addEventListener("click", (ev) => {
    ev.stopPropagation();
    toggleSubmenuOpciones();
  });

  el.drawerOpciones.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      ev.stopPropagation();
      toggleSubmenuOpciones();
    }
  });

  el.drawerRefrescar.addEventListener("click", async () => {
    cerrarDrawer();
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      mostrarToast("Caché borrado. Recargando…");
    } catch (err) {
      console.warn("Auralis: no se pudo borrar el caché", err);
    }
    location.reload();
  });

  el.drawerRefrescar.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      el.drawerRefrescar.click();
    }
  });
  el.btnConfigurarCarpeta.addEventListener("click", async (ev) => {
    ev.stopPropagation();
    cerrarDrawer();
    await configurarCarpeta().catch((err) => {
      console.error("configurarCarpeta falló", err);
      mostrarToast("No se pudo configurar la carpeta");
    });
  });

  // Modal carpeta predeterminada
  el.btnCarpetaOk.addEventListener("click", () => {
    el.modalCarpeta.classList.remove("open");
  });

  el.btnCarpetaConfigurar.addEventListener("click", async () => {
    el.modalCarpeta.classList.remove("open");
    await configurarCarpeta();
  });

  el.modalCarpeta.addEventListener("click", (ev) => {
    if (ev.target === el.modalCarpeta) el.modalCarpeta.classList.remove("open");
  });

  // Cerrar modales y drawer con la tecla Escape
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (el.modalUsers.classList.contains("open")) el.modalUsers.classList.remove("open");
    if (el.modalCrear.classList.contains("open")) el.modalCrear.classList.remove("open");
    if (el.modalCarpeta.classList.contains("open")) el.modalCarpeta.classList.remove("open");
    if (el.nowPlayingPanel.classList.contains("open")) el.nowPlayingPanel.classList.remove("open");
    if (el.drawerMenu.classList.contains("open")) cerrarDrawer();
  });

  // Barra de navegación inferior (cambio de vista real)
  [el.navInicio, el.navBuscar, el.navBiblioteca, el.navCrear].forEach((item) => {
    item.addEventListener("click", () => {
      [el.navInicio, el.navBuscar, el.navBiblioteca, el.navCrear].forEach((i) => {
        i.classList.remove("active");
        i.setAttribute("aria-pressed", "false");
      });
      item.classList.add("active");
      item.setAttribute("aria-pressed", "true");
      if (item === el.navCrear) {
        el.modalCrear.classList.add("open");
        return;
      }
      if (item === el.navBuscar) {
        vistaActual = "buscar";
        el.buscadorTop.focus();
      } else {
        vistaActual = "todas";
      }
      renderBiblioteca();
    });
  });

  // Pestañas superiores: Todas / Música
  el.tabTodas.addEventListener("click", () => {
    el.tabTodas.classList.add("active");
    el.tabTodas.setAttribute("aria-pressed", "true");
    el.tabMusica.classList.remove("active");
    el.tabMusica.setAttribute("aria-pressed", "false");
    vistaActual = "todas";
    renderBiblioteca();
  });

  el.tabMusica.addEventListener("click", () => {
    el.tabMusica.classList.add("active");
    el.tabMusica.setAttribute("aria-pressed", "true");
    el.tabTodas.classList.remove("active");
    el.tabTodas.setAttribute("aria-pressed", "false");
    vistaActual = "musica";
    renderBiblioteca();
  });

  // Búsqueda con debounce
  let debounceTemporizador = null;
  el.buscadorTop.addEventListener("input", () => {
    terminoBusqueda = el.buscadorTop.value;
    if (debounceTemporizador) clearTimeout(debounceTemporizador);
    debounceTemporizador = setTimeout(() => {
      renderBiblioteca();
    }, 250);
  });

  // ---------- Toast ----------
  function mostrarToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    setTimeout(() => el.toast.classList.remove("show"), 2000);
  }

  // ---------- Service Worker (PWA) ----------
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Auralis: service worker no registrado", err);
    });
  }

  // Swipe de izquierda a derecha para abrir el menú (borde izquierdo)
  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener("touchstart", (ev) => {
    touchStartX = ev.changedTouches[0].clientX;
    touchStartY = ev.changedTouches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchend", (ev) => {
    const diffX = ev.changedTouches[0].clientX - touchStartX;
    const diffY = Math.abs(ev.changedTouches[0].clientY - touchStartY);
    if (diffX > 70 && touchStartX < 50 && diffY < 100) {
      abrirDrawer();
    }
  }, { passive: true });

  // Evento ended del audio para saltar al siguiente de forma fiable
  el.audioPlayer.addEventListener("ended", () => {
    detenerAudio();
    siguiente();
  });

  // ---------- Arranque ----------
  initDB();

})();
