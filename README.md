# Têxtil Lab — Landing Page de Conversão

Landing page B2B criada para converter lojistas e donos de marca em pedidos de orçamento.

## O que está incluído

- Hero orientado à conversão.
- Proposta de valor clara.
- Jornada “da ideia à arara”.
- Seção técnica de proteção UV.
- Blocos de confiança: peça-piloto, matéria-prima, garantia e fornecedores homologados.
- Quatro modelos-base.
- Modalidades comerciais.
- Prova de recorrência.
- Qualificação do cliente ideal.
- Formulário de briefing.
- Envio do briefing para WhatsApp.
- FAQ.
- CTA fixo no mobile.
- SEO básico + Organization Schema.
- Responsividade.
- Animações leves sem bibliotecas externas.
- Pronto para GitHub Pages.

## Antes de publicar: configure o WhatsApp

Abra:

```text
config.js
```

Altere:

```js
window.TEXTIL_LAB_CONFIG = {
  WHATSAPP_NUMBER: ""
};
```

para o número comercial real, usando:

```text
código do país + DDD + número
```

somente dígitos.

Exemplo **fictício**:

```js
WHATSAPP_NUMBER: "5581999999999"
```

Sem esse número, o formulário funciona em modo demonstração e copia o briefing para a área de transferência.

## Publicar no GitHub Pages

1. Crie um repositório, por exemplo:
   `textil-lab-landing-page`
2. Envie todos os arquivos deste pacote para a raiz do repositório.
3. Abra:
   **Settings → Pages**
4. Em **Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
5. Salve.

Não existe build, npm ou dependência.

## Estrutura

```text
.
├── index.html
├── styles.css
├── script.js
├── config.js
├── .nojekyll
├── README.md
└── assets/
    ├── textile-pattern.svg
    └── icons/
```

## Conteúdo estratégico

A landing page é diferente do Business Deck:

- O deck explica a empresa.
- A landing page conduz o visitante para **solicitar orçamento**.

A narrativa utilizada é:

```text
Dor
→ Solução
→ Processo
→ Especialização técnica
→ Confiança
→ Produtos
→ Modalidades comerciais
→ Recorrência
→ Qualificação
→ Orçamento
```

## Pontos a personalizar quando houver material real

Para aumentar ainda mais a conversão, substitua gradualmente os visuais abstratos por:

- fotos reais de peças;
- imagem da peça-piloto;
- close do tecido;
- certificado/laudo UV;
- fotos das personalizações;
- depoimentos autorizados de clientes;
- Instagram e canais oficiais;
- número de WhatsApp real.

A estrutura da página já está pronta para receber esses ativos.
