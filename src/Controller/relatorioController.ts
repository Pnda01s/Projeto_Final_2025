import * as relatorioService from '../Service/relatorioService';

export async function mostrarRelatorioNaTela() {
    console.log("\n--- RELATÓRIO FINANCEIRO MENSAL ---");
    const tabelaFormatada = await relatorioService.prepararRelatorioFinanceiro();
    console.table(tabelaFormatada);
}