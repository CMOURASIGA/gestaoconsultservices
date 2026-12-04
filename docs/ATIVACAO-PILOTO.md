# Ativação do piloto | Google Sheets
Vigente após DEC-004. Substitui integralmente o roteiro PostgreSQL. Nenhum banco, Neon, Supabase ou Apps Script é necessário.
## Preparação do produto, uma única vez
1. Projeto Google Cloud para Nexus, APIs Drive, Sheets, Gmail, Calendar e Tasks habilitadas.
2. Tela de consentimento OAuth de teste, usuários de teste autorizados e cliente Web com callback exatamente NEXUS_ORIGIN/api/oauth/callback. Se o app estiver em teste externo, refresh tokens podem expirar em sete dias conforme as condições do Google. Comercialização com escopos Gmail pode exigir verificação adicional.
3. Variáveis exclusivamente no servidor: NEXUS_ORIGIN, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXUS_TOKEN_KEY (32 bytes aleatórios base64). Não enviar segredos em chat, planilhas ou Git. NEXUS_LIVE_ENABLED=false até revisão e homologação em conta de teste. NEXUS_EXTERNAL_WRITES=false. NEXUS_ATLAS_GENERATIVE=false por padrão, sem custo de API.
4. Origem estável de develop confirmada na Vercel: https://nexus-gestao-git-develop-christians-projects-4954426e.vercel.app. Callback: https://nexus-gestao-git-develop-christians-projects-4954426e.vercel.app/api/oauth/callback. Preservar proteção do preview, confirmar acesso no navegador do testador e não reativar deploy automático.
## Validação integrada
- Login principal Google e autorização drive.file/appdata; criação de arquivo privado exclusivo e recuperação após novo login.
- Vincular contas adicionais, conceder módulos independentemente e conferir dados no Google de origem.
- Criar atividade, alterar etapa, arquivar, importar novamente tarefa externa, reabrir em outro navegador, verificar conflitos de versão.
- Importar CSV/XLSX sintético, conferir deduplicação, vencimentos, baixa e reabertura.
- Consultar Atlas; verificar falhas/limites por provedor e que IA externa permanece desligada.
- Testar duas identidades Google sem acesso cruzado; verificar rejeição de planilha compartilhada, logout, desconexão e expiração. Não compartilhar arquivos de persistência. Verificar inicialização interrompida e criação concorrente.
- Envio, criação, edição e cancelamento permanecem bloqueados até validar o mecanismo de confirmação por ID pré-gerado no Drive e o comportamento dos provedores. Testar somente com mensagens e compromissos sintéticos.
Sem contas pessoais ou financeiros reais antes do GO técnico. Sem publicação nesta etapa.

## Preparação opcional do Picker
Habilitar Google Picker API e criar chave de navegador restrita às origens https://nexus-gestao-git-develop-christians-projects-4954426e.vercel.app/* e https://docs.google.com/*, e às APIs Google Picker e Drive. Configurar a origem JavaScript autorizada no cliente OAuth. GOOGLE_PICKER_API_KEY e GOOGLE_CLOUD_PROJECT_NUMBER na Vercel. Nenhuma chave por conta. A primeira homologação pode começar sem Picker, usando arquivos sintéticos Excel/CSV.
## Gate
CI do commit dcdef9e: 51 testes unitários aprovados e build completo. Execução de navegador bloqueada por incompatibilidade do runner ubuntu-latest (26.04) com Playwright 1.52; fixado ubuntu-24.04 para reteste. Não confundir aprovação do build com homologação real.
