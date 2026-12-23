# lyoutMed

Sistema web full stack de autenticação (**login**, **cadastro**, **redefinição de senha** e **painel protegido por sessão**), construído com **PHP 8**, **Firebird SQL** e interface responsiva com suporte a tema claro/escuro.

> **Demo online:** [suporteti.webmedsoft.com.br](https://suporteti.webmedsoft.com.br/) · **Espelho GitHub Pages:** [marcos-code-sys.github.io/lyoutMed](https://marcos-code-sys.github.io/lyoutMed/)

## Arquitetura e Tecnologias

| Camada | Stack | Destaques |
| :--- | :--- | :--- |
| **Front-end** | HTML5, CSS3, JavaScript (`ui.js`) | Variáveis CSS, *glassmorphism*, dark mode, mostrar/ocultar senha, medidor de força e relógio ao vivo |
| **Back-end** | PHP 8, PDO | Sessões, `password_hash()` / `password_verify()` e consultas preparadas |
| **Banco de dados** | Firebird SQL | Generator `GEN_USUARIOS_ID`, tabela `USUARIOS` (`PK` + `UNIQUE`) e trigger `BI_USUARIOS_ID` |

## Estrutura do Repositório

```text
lyoutMed/
├── index.html          # Demo estática para GitHub Pages (sem banco)
├── cadastro.html       # Fluxo demonstrativo de cadastro
├── redefinir.html      # Fluxo demonstrativo de redefinição
├── painel.html         # Painel demonstrativo
├── sair.html           # Encerramento demonstrativo
├── demo.js             # Simulação local (localStorage)
├── style.css           # Design system da demo
├── ui.js               # Microinterações e tema claro/escuro
└── sistema-php/        # Aplicação real (PHP 8 + PDO + Firebird + database.sql)
```

## Como executar localmente

É necessário ter o PHP 8 com a extensão `pdo_firebird` habilitada e um servidor Firebird em execução.

1. Crie um banco Firebird (ex.: `C:\Projetos\Sistema\dados\banco.fdb`) e execute o script `sistema-php/database.sql`.
2. Confira o caminho do `.fdb` em `index.php`, `cadastro.php` e `redefinir.php` para que todos apontem para o mesmo banco.
3. No terminal, entre na pasta do sistema e suba o servidor embutido:

   ```bash
   cd sistema-php
   php -S localhost:8000
   ```

4. Acesse `http://localhost:8000/index.html`.
