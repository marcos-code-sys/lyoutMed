<?php
$mensagem = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $usuario = trim($_POST["usuario"] ?? "");
    $senha = trim($_POST["senha"] ?? "");

    if ($usuario === "" || $senha === "") {
        $mensagem = "Preencha usuário e senha.";
    } else {
        try {
            // CONFIRMAR: este caminho do .fdb é diferente do que está no index.php.
            // Os dois arquivos precisam apontar para o MESMO banco.
            $pdo = new PDO(
                "firebird:dbname=localhost:C:/Projetos/Sistema/dados/banco.fdb;charset=UTF8","SYSDBA","masterkey");
                
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            // Verifica se o usuário já existe
            $check = $pdo->prepare("SELECT ID FROM USUARIOS WHERE USUARIO = ?");
            $check->execute([$usuario]);

            if ($check->fetch()) {
                $mensagem = "Esse usuário já existe.";
            } else {
                // Gera o hash seguro da senha
                $senhaHash = password_hash($senha, PASSWORD_DEFAULT);

                $insert = $pdo->prepare("INSERT INTO USUARIOS (USUARIO, SENHA) VALUES (?, ?)");
                $insert->execute([$usuario, $senhaHash]);

                $mensagem = "Usuário cadastrado com sucesso! Agora você já pode fazer login.";
            }
        } catch (PDOException $e) {
            $mensagem = "Erro ao cadastrar: " . $e->getMessage();
        }
    }
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cadastrar Usuário — lyoutMed</title>
  <script>try{var t=localStorage.getItem("lyoutmed-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}</script>
  <link rel="stylesheet" href="style.css" />
  <script src="ui.js" defer></script>
</head>
<body>
  <div class="auth-card">
    <div class="brand" aria-label="lyoutMed">
      <div class="brand__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </div>
      <span class="brand__name">lyout<span>Med</span></span>
    </div>

    <h2>Criar conta</h2>
    <p class="subtitle">Cadastre um novo acesso ao sistema</p>

    <?php if ($mensagem !== ""): ?>
      <p class="alert">
        <?= htmlspecialchars($mensagem) ?>
      </p>
    <?php endif; ?>

    <form method="POST" action="cadastro.php">
      <div class="field">
        <label for="usuario">Usuário</label>
        <div class="input-wrap">
          <span class="input-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </span>
          <input type="text" id="usuario" name="usuario" placeholder="Escolha um nome de usuário" required autocomplete="username" />
        </div>
      </div>

      <div class="field">
        <label for="senha">Senha</label>
        <div class="input-wrap">
          <span class="input-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2"/>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
            </svg>
          </span>
          <input type="password" id="senha" name="senha" placeholder="Crie uma senha segura" required autocomplete="new-password" />
        </div>
      </div>

      <button type="submit">
        Cadastrar
      </button>
    </form>

    <div class="divider">ou</div>

    <p>
      <a href="index.html">Voltar para o login</a>
    </p>
  </div>
</body>
</html>
