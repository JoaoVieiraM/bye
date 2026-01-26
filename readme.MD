# Protect Insect - Landing Page

Landing page moderna e responsiva para a empresa Protect Insect, especializada em controle permanente de cupins com 18 anos de historia.

## Caracteristicas

- **Design Moderno**: Interface limpa com cores verde e branco
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **SEO Otimizado**: Meta tags, schema markup e sitemap incluidos
- **Integracao WhatsApp**: Botoes diretos para contato via WhatsApp
- **Performance**: Codigo otimizado e carregamento rapido
- **Acessibilidade**: Navegacao por teclado e semantica adequada

## Tecnologias

- HTML5
- CSS3 (vanilla)
- JavaScript (vanilla)
- Font Awesome 6.0.0
- Google Fonts (Inter)

## Estrutura de Pastas

```
protectinsect/
├── index.html                      # Pagina principal
├── styles.css                      # Estilos e design
├── script.js                       # Funcionalidades JavaScript
├── sitemap.xml                     # Mapa do site para SEO
├── robots.txt                      # Instrucoes para buscadores
├── info.MD                         # Informacoes da empresa (fonte)
├── readme.MD                       # Este arquivo
├── LANDING_PAGE_INFO.md            # Documentacao completa
└── assets/
    ├── protect-insect-logo.svg     # Logo da empresa
    └── fotohero.webp               # Imagem hero
```

## Design

### Paleta de Cores

| Cor | Hex |
|-----|-----|
| Verde Principal | #0D3B2E |
| Verde Claro | #1A5743 |
| Verde Escuro | #06241A |
| Verde Accent | #2D7A5F |
| WhatsApp | #25D366 |
| Branco | #FFFFFF |

### Tipografia

- **Fonte**: Inter (Google Fonts)
- **Hierarquia**: Titulos grandes, subtitulos e texto corpo bem definidos

## Funcionalidades

### Integracao WhatsApp
- Botao flutuante sempre visivel
- Mensagens contextuais baseadas na secao atual
- Formulario que envia dados via WhatsApp
- Numero configurado: (11) 91974-9856

### Formulario de Contato
- Validacao em tempo real
- Envio direto para WhatsApp
- Campos: Nome, Telefone, Email (opcional), Mensagem
- Feedback visual para usuario

### Navegacao
- Menu responsivo com hamburguer no mobile
- Scroll suave entre secoes
- Links de ancoragem funcionais

## Como Rodar o Projeto

### Opcao 1: Diretamente no Navegador
Abra o arquivo `index.html` em qualquer navegador moderno.

### Opcao 2: Servidor Local
```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (http-server)
npx http-server

# Com PHP
php -S localhost:8000
```

### Opcao 3: Live Server (VS Code)
Instale a extensao "Live Server" e clique em "Go Live".

## Customizacao

### Alterar Numeros do WhatsApp
No arquivo `script.js`:
```javascript
const phoneNumber = '5511919749856'; // Altere aqui
```

### Modificar Cores
No arquivo `styles.css`, secao `:root`:
```css
:root {
    --primary-green: #0D3B2E;
    --whatsapp-green: #25D366;
    /* ... outras cores */
}
```

## Publicacao

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seuusuario/protectinsect.git
git push -u origin main
```
Ative GitHub Pages nas configuracoes do repositorio.

### Netlify (Recomendado)
- Conecte o repositorio GitHub ao Netlify
- Deploy automatico a cada commit
- SSL gratuito incluido

### Hospedagem Tradicional
- Envie todos os arquivos para seu servidor
- Configure o dominio para apontar para a pasta
- Teste todas as funcionalidades

## Contato

**Protect Insect** - Controle Permanente de Cupins

- **Endereco**: Rua Mazzini, 456 - Aclimacao - Sao Paulo
- **Telefone**: (11) 3277-1288
- **WhatsApp**: (11) 91974-9856
- **Website**: https://protectinsect.com.br
- **Email**: contato@protectinsect.com.br

---

Copyright 2026 Protect Insect. Todos os direitos reservados.
