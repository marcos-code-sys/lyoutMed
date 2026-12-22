<?php
session_start();

if (!isset($_SESSION["usuario_id"])) {
    header("Location: index.html");
    exit();
}

$usuarioNome = $_SESSION["usuario_nome"] ?? "Usuário";
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Painel — lyoutMed</title>
  <script>try{var t=localStorage.getItem("lyoutmed-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}</script>
  <link rel="stylesheet" href="style.css" />
  <script src="ui.js" defer></script>
</head>
<body>
  <div class="auth-card auth-card--dashboard">
    <div class="brand" aria-label="lyoutMed">
      <div class="brand__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </div>
      <span class="brand__name">lyout<span>Med</span></span>
    </div>

    <div class="status-pill">
      <span class="status-pill__dot" aria-hidden="true"></span>
      Sessão ativa
    </div>

    <div class="user-avatar" data-user-avatar data-user-name="<?= htmlspecialchars($usuarioNome) ?>">
      U
    </div>

    <h1>Bem-vindo, <?= htmlspecialchars($usuarioNome) ?>!</h1>
    <p class="subtitle">Você entrou com sucesso no sistema.</p>

    <div class="info-grid">
      <div class="info-tile">
        <span class="info-tile__label">Data</span>
        <span class="info-tile__value" data-live-date>--/--/----</span>
      </div>
      <div class="info-tile">
        <span class="info-tile__label">Horário</span>
        <span class="info-tile__value" data-live-clock>--:--</span>
      </div>
    </div>

    <a href="logout.php">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        <polyline points="16 17 21 12 16 7"/>
        <line x1="21" y1="12" x2="9" y2="12"/>
      </svg>
      Sair
    </a>
  </div>
</body>
</html>
