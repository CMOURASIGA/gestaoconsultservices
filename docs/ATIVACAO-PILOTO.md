# Ativação do piloto | Google Sheets
Vigente após DEC-004. Substitui integralmente o roteiro PostgreSQL. Nenhum banco, Neon, Supabase ou Apps Script é necessário.
## Preparação do produto, uma única vez
1. Projeto Google Cloud para Nexus, APIs Drive, Sheets, Gmail, Calendar e Tasks habilitadas.
2. Tela de consentimento OAuth de teste, usuários de teste autorizados e cliente Web com callback exatamente NEXUS_ORIGIN/api/oauth/callback. Se o app estiver em teste externo, refresh tokens podem expirar em sete dias conforme as condições do Google. Comercialização com escopos Gmail pode exigir verificação adicional.
3. Variáveis exclusivamente no servidor: NEXUS_ORIGIN, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXUS_TOKEN_KEY (32 bytes aleatórios base64). Não enviar segredos em chat, planilhas ou Git. NEXUS_LIVE_ENABLED=false até revisão e homologação em conta de teste. NEXUS_EXTERNAL_WRITES=false. NEXUS_ATLAS_GENERATIVE=false por padrão, sem custo de API.
4. A origem será o ambiente privado de homologação escolhido quando o responsável autorizar um marco funcional. Não reativar deploy automático.
## Validação integrada
- Login principal Google e autorização drive.file/appdata; criação de arquivo privado exclusivo e recuperação após novo login.
- Vincular contas adicionais, conceder módulos independentemente e conferir dados no Google de origem.
- Criar atividade, alterar etapa, arquivar, importar novamente tarefa externa, reabrir em outro navegador, verificar conflitos de versão.
- Importar CSV/XLSX sintético, conferir deduplicação, vencimentos, baixa e reabertura.
- Consultar Atlas; verificar falhas/limites por provedor e que IA externa permanece desligada.
- Testar duas identidades Google sem acesso cruzado; verificar rejeição de planilha compartilhada, logout, desconexão e expiração. Não compartilhar arquivos de persistência. Verificar inicialização interrompida e criação concorrente.
- Envio de e-mails e criação de eventos permanecem bloqueados até mecanismo seguro de confirmação durável.
Sem contas pessoais ou financeiros reais antes do GO técnico. Sem publicação nesta etapa.
