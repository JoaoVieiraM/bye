# ByeCupim - Landing Page

Landing page moderna e responsiva para a empresa ByeCupim, especializada em controle permanente de cupins.

## 🚀 Características

- **Design Moderno**: Interface limpa com cores verde e branco
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **SEO Otimizado**: Meta tags, schema markup e sitemap incluídos
- **Integração WhatsApp**: Botões diretos para contato via WhatsApp
- **Performance**: Código otimizado e carregamento rápido
- **Acessibilidade**: Navegação por teclado e semântica adequada

## 📁 Estrutura dos Arquivos

```
byecupim/
├── index.html          # Página principal
├── styles.css          # Estilos e design
├── script.js           # Funcionalidades JavaScript
├── sitemap.xml         # Mapa do site para SEO
├── robots.txt          # Instruções para buscadores
├── info.MD            # Informações da empresa (fonte)
└── README.md          # Este arquivo
```

## 🎨 Design

### Paleta de Cores
- **Verde Principal**: #2E7D32
- **Verde Claro**: #4CAF50
- **Verde Escuro**: #1B5E20
- **Verde Accent**: #81C784
- **WhatsApp**: #25D366
- **Branco**: #FFFFFF

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Hierarquia**: Títulos grandes, subtítulos e texto corpo bem definidos

## 📱 Funcionalidades

### Integração WhatsApp
- Botão flutuante sempre visível
- Mensagens contextuais baseadas na seção atual
- Formulário que envia dados via WhatsApp
- Números configurados: (11) 91974-9856

### Formulário de Contato
- Validação em tempo real
- Envio direto para WhatsApp
- Campos: Nome, Telefone, Email (opcional), Mensagem
- Feedback visual para usuário

### Navegação
- Menu responsivo com hambúrguer no mobile
- Scroll suave entre seções
- Links de ancoragem funcionais

## 🔧 Customização

### Alterar Números do WhatsApp
No arquivo `script.js`, linha 65:
```javascript
const phoneNumber = '5511919749856'; // Altere aqui
```

### Modificar Cores
No arquivo `styles.css`, seção `:root`:
```css
:root {
    --primary-green: #2E7D32; /* Cor principal */
    --whatsapp-green: #25D366; /* Cor WhatsApp */
    /* ... outras cores */
}
```

### Atualizar Informações
Edite o arquivo `index.html` para alterar:
- Textos e descrições
- Informações de contato
- Serviços oferecidos
- Depoimentos

## 📈 SEO Otimizações Incluídas

- Meta tags completas (title, description, keywords)
- Open Graph para redes sociais
- Schema.org markup para LocalBusiness
- Sitemap.xml configurado
- Robots.txt otimizado
- URLs semânticas
- Alt texts em elementos visuais
- Estrutura de headings hierárquica

## 🚀 Como Publicar

### 1. Hospedagem Simples
- Envie todos os arquivos para seu servidor
- Configure o domínio para apontar para a pasta
- Teste todas as funcionalidades

### 2. GitHub Pages (Gratuito)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seuusuario/byecupim.git
git push -u origin main
```
Ative GitHub Pages nas configurações do repositório.

### 3. Netlify (Recomendado)
- Conecte o repositório GitHub ao Netlify
- Deploy automático a cada commit
- SSL gratuito incluído

## 📱 Testes Recomendados

### Antes de Publicar
- [ ] Testar em diferentes navegadores (Chrome, Firefox, Safari, Edge)
- [ ] Verificar responsividade em dispositivos móveis
- [ ] Testar todos os links do WhatsApp
- [ ] Validar formulário de contato
- [ ] Verificar carregamento de fontes e ícones
- [ ] Testar navegação por teclado

### Ferramentas de Teste
- **PageSpeed Insights**: Velocidade e performance
- **Google Search Console**: SEO e indexação
- **GTmetrix**: Performance detalhada
- **Responsinator**: Teste em múltiplos dispositivos

## 🔄 Melhorias Futuras

### Analytics
Adicione Google Analytics 4 no `<head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Chatbot
- Implementar chat automático
- Respostas automáticas baseadas em horário
- Integração com sistemas de CRM

### Funcionalidades Extras
- Galeria de antes/depois dos serviços
- Blog com artigos sobre controle de pragas
- Sistema de agendamento online
- Calculadora de orçamento
- Mapa interativo da área de atendimento

## 📞 Suporte

Para dúvidas sobre o código ou customizações:
- Documente as alterações necessárias
- Teste em ambiente local primeiro
- Mantenha backup dos arquivos originais

## 📄 Licença

Este projeto foi desenvolvido especificamente para a ByeCupim.
Todos os direitos reservados à empresa ByeCupim.

---

**ByeCupim** - Sistema de Controle Permanente de Cupins  
📍 Rua Tenente Azevedo, 199 - Aclimação - São Paulo  
📞 (11) 3277-1288 | 📱 (11) 91974-9856  
✉️ contato@byecupim.com.br