# Brainstorm de Design — Chatbot Ortodoc Radiologia

## Contexto
Chatbot de atendimento automático para clínica de radiologia odontológica. Deve transmitir confiança, profissionalismo médico e acessibilidade. O público-alvo são pacientes de clínica odontológica — pessoas comuns que precisam de um atendimento rápido e intuitivo.

---

<response>
## Ideia 1 — "Clinical Warmth" (Calor Clínico)
<probability>0.07</probability>

**Design Movement:** Organic Modernism — inspirado em clínicas premium escandinavas que combinam limpeza clínica com acolhimento humano.

**Core Principles:**
1. Superfícies suaves e orgânicas que remetem a um ambiente clínico acolhedor
2. Hierarquia visual clara para guiar o paciente sem confusão
3. Micro-interações que simulam a presença de um atendente real
4. Acessibilidade como prioridade (fontes legíveis, contraste adequado)

**Color Philosophy:**
- Primária: Verde-azulado suave (#0D9488 / teal-600) — transmite saúde, confiança e calma
- Secundária: Bege rosado quente (#FDF2F0) — acolhimento e humanidade
- Acentos: Coral suave (#F97066) para CTAs e alertas
- Neutros: Cinza-esverdeado escuro (#1C3A3A) para texto

**Layout Paradigm:** Interface de chat centralizada com painel lateral contextual que mostra informações da clínica. O chat ocupa 60% da tela em desktop, com sidebar informativa à esquerda.

**Signature Elements:**
1. Balões de mensagem com bordas orgânicas (não perfeitamente arredondadas, mas com curvas naturais)
2. Avatar animado da "atendente virtual" com expressões sutis
3. Indicador de digitação com ondas suaves

**Interaction Philosophy:** Cada interação deve sentir como uma conversa real — botões de opção aparecem como "sugestões" flutuantes, não como formulários rígidos.

**Animation:** Mensagens entram com fade-in + slide suave de baixo. Botões de opção aparecem em cascata com delay de 100ms entre cada. Transições entre telas com morph suave.

**Typography System:**
- Display: DM Serif Display (serif elegante para o nome da clínica)
- Body: DM Sans (sans-serif humanista, legível e amigável)
- Hierarquia: 3 pesos (Regular 400, Medium 500, Bold 700)
</response>

---

<response>
## Ideia 2 — "WhatsApp Native" (Nativo do WhatsApp)
<probability>0.08</probability>

**Design Movement:** Skeuomorphic Messaging — replicar a experiência familiar do WhatsApp para que o usuário se sinta imediatamente confortável.

**Core Principles:**
1. Familiaridade instantânea — o usuário já sabe como usar
2. Fidelidade visual ao WhatsApp com identidade própria da Ortodoc
3. Fluxo conversacional natural sem curva de aprendizado
4. Responsividade mobile-first (maioria dos pacientes acessa pelo celular)

**Color Philosophy:**
- Primária: Verde WhatsApp adaptado (#128C7E → #0F766E) — familiaridade
- Background do chat: Padrão sutil de ícones odontológicos em tom claro (#ECE5DD)
- Balão do bot: Branco (#FFFFFF) com sombra sutil
- Balão do usuário: Verde claro (#DCF8C6)
- Header: Verde escuro (#075E54 → #134E4A)

**Layout Paradigm:** Tela cheia estilo app de mensagens. Header fixo com info da clínica, área de chat scrollável, input fixo no rodapé. Em desktop, moldura de smartphone centralizada com background decorativo.

**Signature Elements:**
1. Background do chat com padrão de doodles odontológicos (dentes, aparelhos, raio-x)
2. Checkmarks de leitura estilo WhatsApp
3. Timestamp em cada mensagem

**Interaction Philosophy:** Botões de resposta rápida aparecem como chips abaixo da última mensagem do bot, desaparecem após seleção. Simula digitação com delay realista.

**Animation:** Typing indicator com três pontos pulsantes. Mensagens entram com slide da direita (bot) e esquerda (usuário). Scroll automático suave para última mensagem.

**Typography System:**
- Primary: Segoe UI / Roboto (sistema, como WhatsApp real)
- Mono: Para horários e códigos
- Hierarquia: Regular para mensagens, Semibold para nomes e headers
</response>

---

<response>
## Ideia 3 — "Dental Futurism" (Futurismo Odontológico)
<probability>0.05</probability>

**Design Movement:** Neo-Brutalism meets Healthcare — interfaces ousadas com personalidade forte, quebrando o padrão genérico de chatbots médicos.

**Core Principles:**
1. Personalidade marcante que diferencia a Ortodoc de chatbots genéricos
2. Blocos visuais claros e bem definidos para cada etapa do fluxo
3. Feedback visual imediato e satisfatório para cada ação
4. Design que funciona como ferramenta de branding

**Color Philosophy:**
- Primária: Azul profundo (#1E3A5F) — confiança e tecnologia
- Secundária: Amarelo vibrante (#FBBF24) — energia e destaque
- Background: Off-white texturizado (#FAFAF9)
- Bordas: Preto com 2px (#18181B) — definição neo-brutal
- Acentos: Rosa coral (#FB7185) para estados de erro/atenção

**Layout Paradigm:** Layout assimétrico com chat à direita (70%) e painel de status/navegação à esquerda (30%) com cards empilhados mostrando etapa atual do atendimento.

**Signature Elements:**
1. Cards com bordas grossas e sombras offset (3px 3px) estilo neo-brutal
2. Ícones odontológicos customizados em estilo line-art bold
3. Progress bar visual mostrando em qual etapa do atendimento o paciente está

**Interaction Philosophy:** Cada opção é um card clicável com ícone e descrição, não apenas texto. Feedback tátil com scale + shadow change no hover/tap.

**Animation:** Cards entram com spring animation (bounce sutil). Hover causa elevação com sombra crescente. Transição entre etapas com slide horizontal. Progress bar anima suavemente.

**Typography System:**
- Display: Space Grotesk (geométrica moderna com personalidade)
- Body: IBM Plex Sans (técnica e legível)
- Hierarquia: Bold 700 para títulos, Regular 400 para corpo, Medium 500 para labels
</response>
