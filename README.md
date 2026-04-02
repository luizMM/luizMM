# 🚀 Portfólio Pessoal

Portfólio minimalista com estética tech — HTML, CSS e JavaScript puro.
Sem frameworks, sem dependências. Funciona diretamente no VS Code.

---

## 📁 Estrutura

```
portfolio/
├── index.html          ← Página principal
├── css/
│   └── style.css       ← Estilos (não precisa editar)
├── js/
│   ├── data.js         ← ✏️ EDITE AQUI — suas informações
│   └── main.js         ← Lógica (não precisa editar)
└── assets/
    └── (coloque sua foto aqui)
```

---

## ✏️ Como personalizar

**Edite APENAS o arquivo `js/data.js`** — todas as suas informações ficam lá:

| Seção           | O que editar                        |
|-----------------|-------------------------------------|
| `nome`          | Seu nome completo                   |
| `subtitulo`     | Cargo / localização                 |
| `sobre`         | Parágrafos de apresentação          |
| `iniciais`      | Iniciais do avatar (ex: "JS")       |
| `badges`        | Seus destaques pessoais             |
| `habilidades`   | Skills com categorias e % de nível  |
| `projetos`      | Seus projetos com links             |
| `contato`       | Links das suas redes sociais        |
| `terminalLinhas`| Texto do terminal animado no hero   |

---

## 🖼️ Adicionar foto

1. Coloque sua foto em `assets/foto.jpg`
2. No `css/style.css`, encontre `.avatar__placeholder` e adicione:

```css
.avatar__placeholder {
  background-image: url('../assets/foto.jpg');
  background-size: cover;
  background-position: center;
}
```

---

## 🌐 Visualizar no VS Code

### Opção 1: Live Server (recomendado)
1. Instale a extensão **Live Server** no VS Code
2. Clique com botão direito em `index.html`
3. Clique em **"Open with Live Server"**
4. O site abre automaticamente em `http://localhost:5500`

### Opção 2: Abrir direto no navegador
- Dê duplo clique em `index.html`
- O site abre no seu navegador padrão
- *Nota: o cursor personalizado pode não funcionar neste modo*

---

## 📬 Ativar o formulário de contato

O formulário é demonstração por padrão. Para receber mensagens reais:

**Usando Formspree (gratuito):**
1. Crie conta em [formspree.io](https://formspree.io)
2. Crie um novo form e copie seu endpoint (ex: `https://formspree.io/f/xabcdefg`)
3. Em `index.html`, altere a tag `<form>`:
   ```html
   <form class="contato__form" id="contactForm" 
         action="https://formspree.io/f/SEU_ID" method="POST">
   ```
4. Remova o `e.preventDefault()` em `main.js`

---

## 🚀 Deploy gratuito

- **Vercel**: Arraste a pasta em [vercel.com](https://vercel.com)
- **Netlify**: Arraste a pasta em [netlify.com](https://netlify.com)
- **GitHub Pages**: Suba para um repo e ative em Settings → Pages

---

## 🎨 Customizar cores

No `css/style.css`, as variáveis de cor ficam no topo em `:root`:

```css
--accent:  #00e5ff;   /* ciano (cor principal) */
--accent2: #7c3aed;   /* roxo (cor secundária) */
--bg:      #0a0a0f;   /* fundo escuro */
```
