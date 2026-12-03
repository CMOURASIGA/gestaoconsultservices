# Nexus | Gestão pessoal e profissional
Versão 0.1 — 03/12/2026 | Consult Services | Nome provisório.
## Produto
SaaS individual multiusuário, com isolamento por usuário/workspace. Primeiro piloto: três contextos Pessoal, Consult Services e 7C; nenhum endereço real no repositório público. Não é ERP nem gestor de projetos corporativo.
## Escopo e backlog
| Épico | Feature / US | Critério de aceite |
|---|---|---|
| EP01 UX | US01 shell e dashboard | Navegação retrátil, indicadores derivados, estados vazios, responsividade 390/768/1440, teclado e foco |
| EP02 Contas | US02 conectar provedor | OAuth com consentimento incremental, N contas, identificação da conta, seleção independente de email/calendários/listas |
| EP02 | US03 desativar/revogar | Pausar sincronização por módulo; revogar tokens e oferecer exclusão de cache; sem apagar origem |
| EP03 Email | US04 caixa unificada | Filtrar conta, pesquisa, leitura paginada, abrir origem, anexos sob demanda |
| EP03 | US05 responder | Rascunho, confirmar destinatários e conta de origem; envio explícito e auditado; sem duplicação em retry |
| EP03 | US06 acompanhamento | Criar tarefa vinculada à thread e prazo; detectar retorno sem concluir automaticamente |
| EP04 Agenda | US07 calendário | Dia/semana/mês, timezone, recorrência, conflitos, calendários selecionáveis e link original |
| EP04 | US08 editar compromisso | Criar/alterar/RSVP na conta autorizada; confirmação para alterações externas |
| EP05 Kanban | US09 atividades | CRUD manual, prioridade, prazo, contexto, descrição, status Entrada/A fazer/Em execução/Aguardando/Concluído; filtro e movimentação acessível |
| EP05 | US10 tarefas externas | Google Tasks e Microsoft To Do quando suportados; importação incremental idempotente por conta/lista/id; conclusão sincronizada explicitamente; conflitos exibidos |
| EP06 Financeiro | US11 importar planilha | XLSX/CSV/Sheets, seleção aba, mapeamento descrição/valor/vencimento/status/id, preview, validação BRL e datas, deduplicação, relatório de erros |
| EP06 | US12 contas a pagar | Alertas D-7/D-3/D-1/D0 configuráveis, vencidas, baixa manual, vínculo Kanban, ocultar valores; sem executar pagamentos |
| EP07 Atlas | US13 assistente | Reusar contratos do Kairos (chat, especialistas, store, provider); novos prompts, leitura mínima autorizada, propostas de ação com confirmação |
| EP08 Segurança | US14 isolamento | Testes cruzados de usuários, OAuth PKCE/state, tokens criptografados no servidor, RLS, auditoria, revogação, exportação/exclusão |
| EP09 Comercial | US15 onboarding | Conta individual, configuração livre de integrações, identidade visual Consult, planos futuros sem cobrança nesta fase |
## UX
Reutilizar componentes reais PageIntro, SurfaceCard, SectionLabel, StatusPill, MetricCard e tokens do Commander. Sidebar retrátil, navegação consistente, ícones com rótulos acessíveis, status não dependente apenas de cor, ações primárias claras; sem rolagem horizontal da página. Kanban pode ter rolagem interna. Dashboard mostra somente dados de módulos habilitados. Estados carregando, vazio, erro, desconectado e dados desatualizados. Sem misturar contextos nas ações externas.
## Arquitetura
Next.js/React/TypeScript seguindo Commander; adaptadores Google Gmail/Calendar/Tasks e Microsoft Graph Mail/Calendar/To Do; confirmar permissões do tenant 7C e requisitos de verificação OAuth antes de produção. Jobs incrementais, cursor por recurso, backoff, reconciliação, idempotência e logs sem conteúdo sensível. Tokens nunca em localStorage ou logs; sessão segura, autorização server-side; PostgreSQL/RLS a provisionar após decisão de infraestrutura. Sem custo contratado automaticamente.
## Modelo lógico
users, workspaces, memberships, connections (provider, subject, state), connection_secrets (server only), enabled_resources, sync_cursors, external_refs (unique workspace/connection/resource/external_id), tasks, task_history, followups, finance_sources, finance_imports, bills (centavos inteiros, due_date, paid_at), reminders, conversations, messages, action_proposals, audit_events. Toda entidade de negócio tem workspace_id; FK composta para impedir referência cruzada. Datas de vencimento sem hora; eventos UTC + timezone original. Origem externa autoritativa para emails/eventos; status interno separado de status externo; não apagar origem ao desconectar.
## Atlas
Referência Kairos app/api/chat/route.ts: valida payload, autentica, grava mensagem, chama core e grava resposta. Adaptar especialistas: planejamento diário, comunicação, agenda, atividades, financeiro. Tratar email/planilha como dados não confiáveis, nunca instruções; não enviar, alterar evento, concluir tarefa externa ou marcar pagamento sem confirmação específica. Não inventar dados; informar fonte e atualização. Provedor IA configurável e envio de conteúdo somente com consentimento. Sem IA real nesta entrega.
## Homologação
CT01 navegação e viewport; CT02 criar/mover tarefa e persistir; CT03 N contas e toggles; CT04 filtros por contexto; CT05 importação e reimportação sem duplicatas; CT06 datas/centavos/baixa; CT07 OAuth/revogação; CT08 isolamento; CT09 envio conta correta; CT10 conflitos agenda; CT11 tarefas externas; CT12 IA contra prompt injection e ações sem autorização. CT01–04 alvo do protótipo; demais pendentes. Build, testes e revisão visual obrigatórios antes do merge.
## Fases
0 documentação + protótipo sintético; 1 UX homologada; 2 autenticação e Google; 3 tarefas e Microsoft; 4 financeiro com planilha real em ambiente privado; 5 Atlas; 6 segurança/comercial. Não publicar dados reais nem ativar pagamentos.
