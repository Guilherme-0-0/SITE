# Site pessoal + laboratório de Segurança da Informação

Projeto educacional com:

- página inicial de apresentação pessoal;
- botão para acessar a atividade;
- página de simulação de login;
- redirecionamento para o Google Forms real;
- nenhuma coleta de senha.

## Estrutura

- `index.html` — página principal.
- `login.html` — simulação educacional.
- `style.css` — estilos.
- `script.js` — validação segura e redirecionamento.

## Fluxo

`Página pessoal → Ir para o Forms → Simulação → Google Forms`

## Segurança

A senha informada na simulação:

- não é enviada ao Forms;
- não é salva no navegador;
- não é colocada na URL;
- não é registrada no console;
- é apagada do campo imediatamente.

Use somente credenciais fictícias.

## Publicar no GitHub Pages

1. Crie um repositório.
2. Envie os quatro arquivos.
3. Vá em `Settings → Pages`.
4. Selecione `Deploy from a branch`.
5. Escolha a branch `main` e a pasta `/root`.
6. Salve.

O GitHub fornecerá a URL pública do projeto.
