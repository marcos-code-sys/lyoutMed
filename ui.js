/* ui.js — interações do lyoutMed. O PHP continua sendo quem valida e grava. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
  };
  const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const EYE = svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>');
  const EYE_OFF = svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM3 3l18 18"/>');
  const card = $(".auth-card"), form = $("form");
  let monitor, pulse = () => {};

  function theme() {
    const btn = el("button", { type: "button", className: "theme-toggle" });
    const paint = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      btn.innerHTML = svg(dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>' : '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>');
      btn.setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
    };
    btn.onclick = () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      store.set("lyoutmed-theme", next);
      paint();
    };
    paint();
    document.body.append(btn);
  }

  /* Traçado cardíaco: cada tecla gera um batimento */
  function heartMonitor() {
    monitor = el("canvas", { className: "monitor", width: 700, height: 108 });
    monitor.setAttribute("aria-hidden", "true");
    $(".brand").after(monitor);
    const ctx = monitor.getContext("2d");
    const beat = [0, -6, 0, 0, 8, -44, 26, -4, 0, 0, -10, -12, -6, 0];
    const points = Array(100).fill(0);
    let queue = [], frame = 0;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    pulse = () => { if (queue.length < beat.length) queue.push(...beat); };
    const draw = () => {
      if (!still) { points.shift(); points.push(queue.shift() || 0); if (++frame % 100 === 0) pulse(); }
      ctx.clearRect(0, 0, 700, 108);
      ctx.strokeStyle = getComputedStyle(monitor).color;
      ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath();
      (still ? [...Array(40).fill(0), ...beat, ...Array(46).fill(0)] : points)
        .forEach((y, i) => ctx.lineTo(i * 7.07, 68 + y));
      ctx.stroke();
      if (!still) requestAnimationFrame(draw);
    };
    draw();
    document.addEventListener("input", pulse);
  }

  function notify(text, ok) {
    $(".alert")?.remove();
    const box = el("p", { className: `alert ${ok ? "is-success" : "is-error"}`, textContent: text });
    box.setAttribute("role", "alert");
    form.before(box);
    monitor.className = `monitor ${ok ? "is-success" : "is-error"}`;
    pulse();
    if (!ok) { card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); }
  }

  function fields() {
    form.noValidate = true;
    const isNew = !!$('[autocomplete="new-password"]');
    form.querySelectorAll(".field input").forEach((input) => {
      const msg = el("span", { className: "field-msg", id: input.id + "-msg" });
      msg.setAttribute("aria-live", "polite");
      input.closest(".field").append(msg);
      input.setAttribute("aria-describedby", msg.id);
      input.check = () => {
        let error = "";
        if (!input.value.trim()) error = "Preencha este campo.";
        else if (input.name === "confirma" && input.value.trim() !== form.senha.value.trim()) error = "As senhas não conferem.";
        msg.className = "field-msg";
        msg.textContent = error;
        input.setAttribute("aria-invalid", !!error);
        return !error;
      };
      input.addEventListener("blur", () => input.value && input.check());
      input.addEventListener("input", () => input.getAttribute("aria-invalid") === "true" && input.check());

      if (input.type !== "password") return;
      const eye = el("button", { type: "button", className: "toggle-password", innerHTML: EYE });
      eye.setAttribute("aria-label", "Mostrar senha");
      eye.onclick = () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        eye.innerHTML = show ? EYE_OFF : EYE;
        eye.setAttribute("aria-label", show ? "Ocultar senha" : "Mostrar senha");
      };
      input.parentElement.classList.add("has-toggle");
      input.parentElement.append(eye);
      input.addEventListener("keyup", (e) => {
        const caps = e.getModifierState?.("CapsLock");
        if (caps) { msg.className = "field-msg is-warn"; msg.textContent = "Caps Lock está ativado."; }
        else if (msg.classList.contains("is-warn")) msg.textContent = "";
      });
    });

    if (!isNew) return;
    const meter = el("div", { className: "strength-meter", innerHTML: '<div class="strength-bar"><div class="strength-bar__fill"></div></div><div class="strength-label"></div>' });
    form.senha.closest(".field").append(meter);
    form.senha.addEventListener("input", () => {
      const v = form.senha.value;
      const tips = [[v.length >= 8, "8 caracteres"], [/[a-z]/.test(v) && /[A-Z]/.test(v), "maiúsculas e minúsculas"], [/\d/.test(v), "um número"], [/[^A-Za-z0-9]/.test(v), "um símbolo"]];
      const score = tips.filter((t) => t[0]).length;
      const fill = $(".strength-bar__fill", meter);
      meter.classList.toggle("is-visible", !!v);
      fill.style.width = `${score * 25}%`;
      fill.style.background = score < 2 ? "#e03131" : score < 4 ? "#f08c00" : "#1d9a5c";
      $(".strength-label", meter).textContent = score === 4 ? "Senha forte" : "Para fortalecer: " + tips.find((t) => !t[0])[1];
    });
  }

  function remember() {
    if (form.getAttribute("action") !== "index.php") return;
    const label = el("label", { className: "remember", innerHTML: '<input type="checkbox"> Lembrar meu usuário' });
    const box = $("input", label), saved = store.get("lyoutmed-user");
    $('button[type="submit"]', form).before(label);
    if (saved) { form.usuario.value = saved; box.checked = true; form.senha.focus(); }
    else form.usuario.focus();
    form.remember = () => store.set("lyoutmed-user", box.checked ? form.usuario.value.trim() : null);
  }

  /* Envio sem recarregar. Sem JavaScript, o formulário funciona como antes. */
  function submit() {
    const btn = $('button[type="submit"]', form), label = btn.textContent.trim();
    const busy = (on) => {
      btn.disabled = on;
      btn.classList.toggle("is-loading", on);
      btn.innerHTML = on ? '<span class="btn-spinner"></span> Aguarde' : label;
    };
    const errors = { credenciais: "Usuário ou senha incorretos.", servidor: "O servidor não respondeu. Tente novamente em instantes." };
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const invalid = [...form.querySelectorAll(".field input")].filter((i) => !i.check());
      if (invalid.length) return invalid[0].focus();
      form.remember?.();
      busy(true);
      monitor.className = "monitor";
      try {
        const res = await fetch(form.getAttribute("action"), { method: "POST", body: new FormData(form), signal: AbortSignal.timeout(15000) });
        if (!res.ok) throw new Error(res.status);
        const url = new URL(res.url);
        if (url.pathname.endsWith("painel.php")) {
          try { sessionStorage.setItem("lyoutmed-start", Date.now()); } catch {}
          monitor.className = "monitor is-success";
          return location.assign(url);
        }
        const html = await res.text();
        const aviso = html.match(/alert\('([^']*)'\)/); // o PHP responde o erro de login com alert()
        if (aviso) {
          notify(aviso[1].includes("credenciais") ? errors.credenciais : errors.servidor, false);
          busy(false);
          form.senha.select();
          return;
        }
        const box = $(".alert", new DOMParser().parseFromString(html, "text/html"));
        if (!box) throw new Error("resposta inesperada");
        const ok = box.textContent.includes("sucesso");
        notify(box.textContent.trim(), ok);
        if (ok) {
          store.set("lyoutmed-user", form.usuario.value.trim());
          form.reset();
          $(".strength-meter")?.classList.remove("is-visible");
          setTimeout(() => location.assign("index.html"), 2200);
          return;
        }
        busy(false);
      } catch {
        notify("Sem conexão com o servidor. Verifique a rede e tente novamente.", false);
        busy(false);
      }
    });
    addEventListener("pageshow", (e) => e.persisted && busy(false));
  }

  function dashboard() {
    const avatar = $("[data-user-avatar]");
    if (!avatar) return;
    const name = avatar.dataset.userName.trim();
    avatar.textContent = name.charAt(0).toUpperCase();
    const hour = new Date().getHours();
    $("h1").textContent = `${hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite"}, ${name}`;

    let start = Date.now();
    try { start = Number(sessionStorage.getItem("lyoutmed-start")) || start; } catch {}
    const tile = el("div", { className: "info-tile", innerHTML: '<span class="info-tile__label">Conectado há</span><span class="info-tile__value"></span>' });
    $(".info-grid").append(tile);
    const tick = () => {
      const now = new Date(), min = Math.floor((now - start) / 60000);
      $("[data-live-date]").textContent = now.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
      $("[data-live-clock]").textContent = now.toLocaleTimeString("pt-BR");
      $(".info-tile__value", tile).textContent = min < 1 ? "menos de 1 min" : `${min} min`;
    };
    tick();
    setInterval(tick, 1000);

    /* Sair pede um segundo clique para evitar saída acidental */
    const out = $('a[href="logout.php"]'), original = out.innerHTML;
    out.addEventListener("click", (e) => {
      if (out.classList.contains("is-confirm")) return;
      e.preventDefault();
      out.classList.add("is-confirm");
      out.textContent = "Clique de novo para sair";
      setTimeout(() => { out.classList.remove("is-confirm"); out.innerHTML = original; }, 3500);
    });
  }

  theme();
  heartMonitor();
  if (form) { fields(); remember(); submit(); }
  dashboard();
})();
