<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $usuario = trim($_POST["usuario"] ?? "");
    $senha = trim($_POST["senha"] ?? "");

    try {
        $host = "localhost";
        // CONFIRMAR: troque pelo caminho real do seu .fdb. Precisa ser o MESMO banco usado no cadastro.php,
        // senão o login não encontra os usuários cadastrados.
        $dbname = "C:/Projetos/Sistema/dados/banco.fdb";
        $username = "SYSDBA";
        $password = "masterkey";

      $pdo = new PDO(
            "firebird:dbname=$host:$dbname;charset=UTF8",
            $username,
            $password
        );

        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        // ADICIONADO: o Firebird devolve os nomes das colunas em MAIÚSCULAS (ID, USUARIO, SENHA).
        // Esta linha faz o PDO entregar em minúsculas, para $user["senha"] e $user["id"] funcionarem como você escreveu.
        $pdo->setAttribute(PDO::ATTR_CASE, PDO::CASE_LOWER);

        $stmt = $pdo->prepare("SELECT id, usuario, senha FROM usuarios WHERE usuario = ?");
        $stmt->execute([$usuario]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($senha, $user["senha"])) {
            $_SESSION["usuario_id"] = $user["id"];
            $_SESSION["usuario_nome"] = $user["usuario"];

            header("Location: painel.php");
            exit();
        } else {
            echo "<script>alert('Erro ao tentar acessar as credenciais.'); window.location.href='index.html';</script>";
            exit();
        }
    } catch (PDOException $e) {
        // ADICIONADO: grava o erro real no log do PHP (o usuário continua vendo só a mensagem genérica).
        // Ajuda a descobrir problemas de conexão. Pode apagar quando terminar de testar.
        error_log("Erro no login: " . $e->getMessage());
        echo "<script>alert('Erro no servidor.'); window.location.href='index.html';</script>";
        exit();
    }
} else {
    header("Location: index.html");
    exit();
}