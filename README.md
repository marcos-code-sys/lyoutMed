# lyoutMed

Sistema web full stack de autenticação (**login**, **cadastro**, **redefinição de senha** e **painel protegido por sessão**), construído com **PHP 8**, **Firebird SQL** e interface responsiva com suporte a tema claro/escuro.

> **Demo online:** [suporteti.webmedsoft.com.br](https://suporteti.webmedsoft.com.br/) · **Espelho GitHub Pages:** [marcos-code-sys.github.io/lyoutMed](https://marcos-code-sys.github.io/lyoutMed/)

## Arquitetura & Tecnologias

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
├── style.css           # Design system compartilhado
├── ui.js               # Microinterações e tema claro/escuro
└── sistema-php/        # Aplicação real (PHP 8 + PDO + Firebird + database.sql)
Como Executar Localmente
Crie um banco Firebird (ex.: C:\Projetos\Sistema\dados\banco.fdb) e execute o script database.sql dentro de sistema-php/.

Confira o caminho do .fdb em index.php, cadastro.php e redefinir.php para que todos apontem para o mesmo banco.

No terminal, dentro de sistema-php/, suba o servidor embutido:

Bash
php -S localhost:8000
Acesse http://localhost:8000/index.html.

Observação de Segurança
A raiz do repositório serve apenas a demonstração estática no GitHub Pages (sem expor execução de .php). Em ambientes de produção, mova credenciais como SYSDBA para variáveis de ambiente (.env) fora do controle de versão.
