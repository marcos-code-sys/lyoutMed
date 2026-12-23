/* Só para o GitHub Pages: simula as respostas do PHP no navegador. Não é autenticação de verdade. */
(() => {
  const users = () => JSON.parse(localStorage.getItem("demo-users") || "{}");
  const hash = async (t) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].join("-");
  const reply = (url, html) => ({ ok: true, url: new URL(url, location.href).href, text: async () => html });
  const alerta = (m) => reply(location.href, `<p class="alert">${m}</p>`);

  window.fetch = async (action, { body }) => {
    const user = body.get("usuario").trim(), pass = await hash(body.get("senha").trim()), all = users();
    if (action === "index.php") {
      if (all[user] !== pass) return reply("index.html", "<script>alert('credenciais')</scr" + "ipt>");
      sessionStorage.setItem("demo-user", user);
      return reply("painel.html", "");
    }
    const exists = Object.hasOwn(all, user);
    if (action === "cadastro.php" && exists) return alerta("Esse usuário já existe.");
    if (action === "redefinir.php" && !exists) return alerta("Usuário não encontrado.");
    localStorage.setItem("demo-users", JSON.stringify({ ...all, [user]: pass }));
    return alerta(action === "cadastro.php" ? "Usuário cadastrado com sucesso!" : "Senha redefinida com sucesso!");
  };

  const avatar = document.querySelector("[data-user-avatar]");
  if (avatar) {
    const name = sessionStorage.getItem("demo-user");
    if (!name) return location.replace("index.html");
    avatar.dataset.userName = name;
  }
})();
