# Checklist de Otimização para Landing Page "Byecupins"

Este documento resume as ações necessárias para corrigir e otimizar elementos-chave da landing page, com base nas análises realizadas.

---

### ✅ Tarefa 1: Corrigir o Tamanho e a Nitidez da Logo

**Problema:** A logo "Byecupins" aparece pequena e com baixa nitidez (borrada) em dispositivos móveis e telas de alta resolução.

**Diagnóstico:**
1.  **Formato do Arquivo:** A logo estava em um formato de pixel (JPG/PNG), que perde qualidade ao ser redimensionado.
2.  **Tamanho no CSS:** Os valores de altura definidos no CSS eram insuficientes para garantir boa visibilidade.
3.  **Espaço Interno do SVG (ViewBox):** O arquivo SVG vetorizado continha uma "área de respiro" (espaço em branco) excessiva, fazendo com que a imagem parecesse menor do que o espaço que ela de fato ocupava.

**Solução (Passo a Passo):**

1.  **Vetorizar a Imagem:**
    *   Pegue o arquivo original da logo (JPG ou PNG).
    *   Use a ferramenta [**Vectorizer.AI**](https://vectorizer.ai/ ) para converter a imagem para o formato **SVG**. O resultado será um arquivo `logo.svg` perfeitamente nítido.

2.  **Corrigir o ViewBox do SVG (Remover Espaço Extra):**
    *   Pegue o arquivo `logo.svg` gerado no passo anterior.
    *   Acesse a ferramenta [**SVGOMG**](https://jakearchibald.github.io/svgomg/ ).
    *   Clique em "Open SVG" e carregue seu arquivo `logo.svg`.
    *   As configurações padrão da ferramenta já otimizam e ajustam o `viewBox`. Apenas confirme que o resultado visual está correto (sem espaços em branco nas bordas).
    *   Baixe o arquivo SVG otimizado.

3.  **Atualizar o HTML:**
    *   Substitua o arquivo de imagem antigo no seu servidor pelo novo `logo.svg` otimizado.
    *   No seu código HTML, certifique-se de que a tag `<img>` da logo aponta para o novo arquivo:
      ```html
      <!-- Garanta que o caminho (src) aponta para o arquivo .svg -->
      <img src="caminho/para/seu/logo.svg" alt="Byecupins Logo" class="logo-image">
      ```

4.  **Ajustar o CSS (se necessário):**
    *   Seu código CSS já está bem configurado com os tamanhos responsivos. A troca para um SVG corrigido deve resolver o problema visual. Verifique se os tamanhos estão adequados após a troca. Os valores atuais no seu CSS são:
      *   **Desktop:** `height: 130px;` (Nota: este valor é bem grande, o padrão de `75px` que discutimos pode ser mais harmonioso).
      *   **Tablet (`max-width: 768px`):** `height: 100px;`
      *   **Smartphone (`max-width: 480px`):** `height: 80px;`

---

### ✅ Tarefa 2: Reduzir Espaço em Branco Entre Seções

**Problema:** Existe um espaço vertical excessivo entre o final da seção principal verde ("Hero") e o início da seção seguinte ("Identifique seu Problema").

**Diagnóstico:** O espaço é resultado da soma do `padding-bottom` (preenchimento inferior) da seção de cima com o `padding-top` (preenchimento superior) da seção de baixo.
*   `section.hero` tem `padding-bottom: 2rem;`
*   A `section` seguinte tem `padding-top: 2.5rem;` (ou `3rem` na versão mobile).

**Solução (Passo a Passo):**

1.  **Adicionar Classes Utilitárias ao CSS:**
    *   Copie e cole o código abaixo no final do seu arquivo CSS. Isso cria classes reutilizáveis para controlar o espaçamento sem alterar as regras padrão.
      ```css
      /* ===== UTILITY CLASSES (Adicionar ao final do CSS) ===== */

      /* Remove o padding superior */
      .pt-0 {
          padding-top: 0 !important;
      }

      /* Remove o padding inferior */
      .pb-0 {
          padding-bottom: 0 !important;
      }

      /* Adiciona um padding superior menor (opcional) */
      .pt-small {
          padding-top: 1.5rem !important;
      }
      ```

2.  **Aplicar a Classe no HTML:**
    *   Localize a `section` que contém o título "Identifique seu Problema".
    *   Adicione a classe `pt-0` a essa seção para remover seu espaçamento superior.
      ```html
      <!-- ANTES -->
      <section id="tipos-de-cupins" class="termite-types">
          ...
      </section>

      <!-- DEPOIS -->
      <section id="tipos-de-cupins" class="termite-types pt-0">
          ...
      </section>
      ```
    *   Isso irá "puxar" a seção para cima, eliminando o espaço em branco excessivo. Se o resultado ficar muito "colado", você pode usar a classe `pt-small` em vez de `pt-0`.

---

### 📝 Ação Final

Após aplicar todas as alterações de código (HTML e CSS) e substituir os arquivos de imagem, é **essencial limpar o cache** para ver os resultados.

*   **No seu site:** Se você usa algum plugin de cache (ex: WP Rocket, LiteSpeed), limpe o cache por lá.
*   **No seu navegador:** Pressione **`Ctrl + F5`** (no Windows/Linux) ou **`Cmd + Shift + R`** (no Mac) para forçar o recarregamento completo da página.

