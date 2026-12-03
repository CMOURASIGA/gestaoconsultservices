# Financeiro 001
CSV de teste com cabeçalho `descricao;valor;vencimento`. Exemplo sintético:
```csv
descricao;valor;vencimento
Conta fictícia A;150,00;05/01/2027
Conta fictícia B;200,50;10/01/2027
```
LocalStorage apenas para demonstração, limite 1 MiB e 1000 registros. Duplicidade por descrição normalizada, data e centavos; para dados reais será necessário identificador estável de origem, inclusive para contas idênticas legítimas. XLSX/Sheets e mapeamento flexível não implementados. Não usar planilha pessoal no ambiente público.
