# lyoutMed

Sistema web full stack de autenticacao (login, cadastro, redefinicao de senha e painel protegido por sessao) construido com PHP, Firebird SQL e interface responsiva.

## Tecnologias
- **Front-end:** HTML5, CSS3 (variaveis, glassmorphism, modo claro/escuro) e JavaScript vanilla (`ui.js`)
- **Back-end:** PHP 8 com sessoes, PDO e `password_hash` / `password_verify`
- **Banco de dados:** Firebird SQL (generator, tabela `USUARIOS` e trigger `BI_USUARIOS_ID`)

## Como executar localmente
1. Crie um banco Firebird e execute o script `database.sql` (ex.: `C:\Projetos\Sistema\dados\banco.fdb`).
2. Ajuste o caminho do arquivo `.fdb` em `index.php`, `cadastro.php` e `redefinir.php` se necessario.
3. No terminal, dentro da pasta do projeto, execute: `php -S localhost:8000`
4. Acesse `http://localhost:8000/index.html`.


## Estrutura

- Raiz: demonstração das telas para o GitHub Pages (sem banco de dados).
- `sistema-php/`: sistema real; rode em um servidor com PHP e Firebird.
