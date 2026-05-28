# Requisitos do Chatbot - Ortodoc Radiologia

## Empresa
- **Nome:** Ortodoc Radiologia
- **Horário de atendimento:** Segunda a sexta-feira, 08:00 às 18:00

## Atendentes
1. Sara
2. Thais
3. Sophia

## Fluxo do Chatbot

### Mensagem de Boas-vindas
"Olá! É um prazer receber seu contato! Seja bem-vindo ao atendimento automático da Ortodoc Radiologia!
Nosso horário de atendimento é de segunda à sexta-feira, de 08:00 às 18:00 horas. Caso entre em contato conosco fora destes horários, iremos responder assim que possível."

### Menu Principal
"Para agilizar o seu atendimento, responda com o número da opção desejada:"
1. Dúvidas Gerais
2. Orçamentos
3. Resultados
4. Agendamento
5. Administrativo
6. Sugestões, reclamações e elogios
0. Sair

### Subfluxo: Orçamentos (opção 2)
Pergunta: "Seu atendimento será:"
1. Particular
2. Convênio

- **Se Particular:** "Pode nos enviar a foto do pedido do seu dentista?"
- **Se Convênio:** 
  - "Qual é o nome do seu convênio?"
  - "Pode nos enviar a foto do pedido do seu dentista?"

### Subfluxo: Agendamento (opção 4)
Mensagem: "Atendemos por ordem de chegada, exceto para pedidos de escaneamentos. Mas, caso você prefira fazer o agendamento, poderemos marcar para melhor atender."
Pergunta: "Você quer agendar?"
1. Sim
2. Não - prefiro ser atendido sem horário agendado

### Demais opções (1, 3, 5, 6)
Transferir para atendente humano
