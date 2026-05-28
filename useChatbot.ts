/**
 * useChatbot Hook — Ortodoc Radiologia
 * 
 * Design: Clinical Warmth / Organic Modernism
 * Manages the entire chatbot conversation flow with state machine logic.
 * 
 * Flow states:
 * - welcome: Initial greeting + main menu
 * - main_menu: Waiting for menu selection
 * - orcamentos: Budget sub-flow
 * - orcamentos_tipo: Particular or Convênio
 * - orcamentos_convenio_nome: Asking for convênio name
 * - orcamentos_foto: Asking for dentist prescription photo
 * - agendamento: Scheduling sub-flow
 * - agendamento_confirma: Confirm scheduling
 * - transferindo: Transferring to human agent
 * - encerrado: Conversation ended
 * - aguardando_foto: Waiting for photo upload
 */

import { useState, useCallback, useRef } from "react";

export interface ChatMessage {
  id: string;
  type: "bot" | "user";
  text: string;
  timestamp: Date;
  options?: ChatOption[];
  isTyping?: boolean;
}

export interface ChatOption {
  label: string;
  value: string;
}

type FlowState =
  | "welcome"
  | "main_menu"
  | "orcamentos"
  | "orcamentos_tipo"
  | "orcamentos_convenio_nome"
  | "orcamentos_foto"
  | "agendamento"
  | "agendamento_confirma"
  | "transferindo"
  | "encerrado"
  | "aguardando_foto"
  | "duvidas_gerais"
  | "resultados"
  | "administrativo"
  | "sugestoes";

const ATENDENTES = ["Sara", "Thais", "Sophia"];

function getRandomAtendente(): string {
  return ATENDENTES[Math.floor(Math.random() * ATENDENTES.length)];
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function isWithinBusinessHours(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  // Monday (1) to Friday (5), 08:00 to 18:00
  return day >= 1 && day <= 5 && hour >= 8 && hour < 18;
}

const MAIN_MENU_OPTIONS: ChatOption[] = [
  { label: "1 - Dúvidas Gerais", value: "1" },
  { label: "2 - Orçamentos", value: "2" },
  { label: "3 - Resultados", value: "3" },
  { label: "4 - Agendamento", value: "4" },
  { label: "5 - Administrativo", value: "5" },
  { label: "6 - Sugestões, reclamações e elogios", value: "6" },
  { label: "0 - Sair", value: "0" },
];

const ORCAMENTO_OPTIONS: ChatOption[] = [
  { label: "1 - Particular", value: "1" },
  { label: "2 - Convênio", value: "2" },
];

const AGENDAMENTO_OPTIONS: ChatOption[] = [
  { label: "1 - Sim, quero agendar", value: "1" },
  { label: "2 - Não, prefiro ser atendido sem horário agendado", value: "2" },
];

const SIM_NAO_OPTIONS: ChatOption[] = [
  { label: "Sim", value: "sim" },
  { label: "Não", value: "nao" },
];

export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [flowState, setFlowState] = useState<FlowState>("welcome");
  const [isTyping, setIsTyping] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const convenioNameRef = useRef<string>("");

  const addBotMessage = useCallback(
    (text: string, options?: ChatOption[], delay = 800) => {
      return new Promise<void>((resolve) => {
        setIsTyping(true);
        timerRef.current = setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: generateId(),
              type: "bot",
              text,
              timestamp: new Date(),
              options,
            },
          ]);
          resolve();
        }, delay);
      });
    },
    []
  );

  const addUserMessage = useCallback((text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: generateId(),
        type: "user",
        text,
        timestamp: new Date(),
      },
    ]);
  }, []);

  const startConversation = useCallback(async () => {
    if (isStarted) return;
    setIsStarted(true);

    const withinHours = isWithinBusinessHours();
    const hoursNote = withinHours
      ? ""
      : "\n\nNosso horário de atendimento é de segunda à sexta-feira, de 08:00 às 18:00 horas. Caso entre em contato conosco fora destes horários, iremos responder assim que possível.";

    await addBotMessage(
      `Olá! É um prazer receber seu contato! Seja bem-vindo ao atendimento automático da **Ortodoc Radiologia**! 😊${hoursNote}`,
      undefined,
      1000
    );

    await addBotMessage(
      "Para agilizar o seu atendimento, responda com o número da opção desejada:",
      MAIN_MENU_OPTIONS,
      1200
    );

    setFlowState("main_menu");
  }, [isStarted, addBotMessage]);

  const showMainMenu = useCallback(async () => {
    await addBotMessage(
      "Como posso ajudá-lo? Escolha uma opção:",
      MAIN_MENU_OPTIONS,
      800
    );
    setFlowState("main_menu");
  }, [addBotMessage]);

  const transferToAgent = useCallback(
    async (department: string) => {
      const atendente = getRandomAtendente();
      await addBotMessage(
        `Entendido! Vou transferir você para o setor de **${department}**. A atendente **${atendente}** irá auxiliá-lo em breve. Por favor, aguarde um momento. 🙏`,
        undefined,
        1000
      );
      await addBotMessage(
        "Obrigado por entrar em contato com a Ortodoc Radiologia! Deseja voltar ao menu principal?",
        [
          { label: "Voltar ao menu", value: "menu" },
          { label: "Encerrar", value: "sair" },
        ],
        1200
      );
      setFlowState("transferindo");
    },
    [addBotMessage]
  );

  const handleUserInput = useCallback(
    async (input: string) => {
      addUserMessage(input);
      const trimmed = input.trim().toLowerCase();

      switch (flowState) {
        case "main_menu": {
          switch (trimmed) {
            case "1":
              await transferToAgent("Dúvidas Gerais");
              break;
            case "2":
              await addBotMessage(
                "Seu atendimento será:",
                ORCAMENTO_OPTIONS,
                800
              );
              setFlowState("orcamentos_tipo");
              break;
            case "3":
              await transferToAgent("Resultados");
              break;
            case "4":
              await addBotMessage(
                "Atendemos por ordem de chegada, exceto para pedidos de escaneamentos.\n\nMas, caso você prefira fazer o agendamento, poderemos marcar para melhor atendê-lo.",
                undefined,
                1000
              );
              await addBotMessage(
                "Você quer agendar?",
                AGENDAMENTO_OPTIONS,
                800
              );
              setFlowState("agendamento_confirma");
              break;
            case "5":
              await transferToAgent("Administrativo");
              break;
            case "6":
              await transferToAgent("Sugestões, Reclamações e Elogios");
              break;
            case "0":
              await addBotMessage(
                "Obrigado pelo contato! A **Ortodoc Radiologia** agradece sua preferência. Até logo! 👋",
                undefined,
                800
              );
              setFlowState("encerrado");
              break;
            default:
              await addBotMessage(
                "Desculpe, não entendi. Por favor, selecione uma das opções abaixo:",
                MAIN_MENU_OPTIONS,
                600
              );
              break;
          }
          break;
        }

        case "orcamentos_tipo": {
          if (trimmed === "1") {
            // Particular
            await addBotMessage(
              "Pode nos enviar a foto do pedido do seu dentista? 📋",
              SIM_NAO_OPTIONS,
              800
            );
            setFlowState("aguardando_foto");
          } else if (trimmed === "2") {
            // Convênio
            await addBotMessage(
              "Qual é o nome do seu convênio?",
              undefined,
              800
            );
            setFlowState("orcamentos_convenio_nome");
          } else {
            await addBotMessage(
              "Por favor, selecione uma opção válida:",
              ORCAMENTO_OPTIONS,
              600
            );
          }
          break;
        }

        case "orcamentos_convenio_nome": {
          convenioNameRef.current = input.trim();
          await addBotMessage(
            `Convênio: **${input.trim()}**. Pode nos enviar a foto do pedido do seu dentista? 📋`,
            SIM_NAO_OPTIONS,
            800
          );
          setFlowState("aguardando_foto");
          break;
        }

        case "aguardando_foto": {
          if (trimmed === "sim") {
            await addBotMessage(
              "Ótimo! Por favor, envie a foto do pedido. Assim que recebermos, encaminharemos para análise. 📸",
              undefined,
              800
            );
            await transferToAgent("Orçamentos");
          } else if (trimmed === "nao" || trimmed === "não") {
            await addBotMessage(
              "Sem problemas! Vou encaminhar você para uma de nossas atendentes que poderá ajudá-lo com o orçamento.",
              undefined,
              800
            );
            await transferToAgent("Orçamentos");
          } else {
            await addBotMessage(
              "Por favor, selecione uma opção:",
              SIM_NAO_OPTIONS,
              600
            );
          }
          break;
        }

        case "agendamento_confirma": {
          if (trimmed === "1" || trimmed === "sim") {
            await addBotMessage(
              "Perfeito! Vou encaminhar você para uma de nossas atendentes para realizar o agendamento. 📅",
              undefined,
              800
            );
            await transferToAgent("Agendamento");
          } else if (trimmed === "2" || trimmed === "não" || trimmed === "nao") {
            await addBotMessage(
              "Tudo bem! Você será atendido por ordem de chegada. Basta comparecer à clínica no horário de funcionamento.",
              undefined,
              800
            );
            await addBotMessage(
              "Posso ajudá-lo com mais alguma coisa?",
              [
                { label: "Voltar ao menu", value: "menu" },
                { label: "Encerrar", value: "sair" },
              ],
              800
            );
            setFlowState("transferindo");
          } else {
            await addBotMessage(
              "Por favor, selecione uma opção:",
              AGENDAMENTO_OPTIONS,
              600
            );
          }
          break;
        }

        case "transferindo": {
          if (trimmed === "menu" || trimmed === "voltar ao menu") {
            await showMainMenu();
          } else if (trimmed === "sair" || trimmed === "encerrar") {
            await addBotMessage(
              "Obrigado pelo contato! A **Ortodoc Radiologia** agradece sua preferência. Até logo! 👋",
              undefined,
              800
            );
            setFlowState("encerrado");
          } else {
            await addBotMessage(
              "Selecione uma opção:",
              [
                { label: "Voltar ao menu", value: "menu" },
                { label: "Encerrar", value: "sair" },
              ],
              600
            );
          }
          break;
        }

        case "encerrado": {
          await addBotMessage(
            "A conversa foi encerrada. Se precisar de algo, é só iniciar uma nova conversa!",
            [{ label: "Iniciar nova conversa", value: "reiniciar" }],
            600
          );
          if (trimmed === "reiniciar") {
            setMessages([]);
            setIsStarted(false);
            setFlowState("welcome");
          }
          break;
        }

        default:
          await showMainMenu();
          break;
      }
    },
    [flowState, addUserMessage, addBotMessage, transferToAgent, showMainMenu]
  );

  const handleOptionClick = useCallback(
    (value: string, label: string) => {
      if (value === "reiniciar") {
        setMessages([]);
        setIsStarted(false);
        setFlowState("welcome");
        return;
      }
      handleUserInput(value);
    },
    [handleUserInput]
  );

  const restartConversation = useCallback(() => {
    setMessages([]);
    setIsStarted(false);
    setFlowState("welcome");
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  return {
    messages,
    isTyping,
    isStarted,
    flowState,
    startConversation,
    handleUserInput,
    handleOptionClick,
    restartConversation,
  };
}
