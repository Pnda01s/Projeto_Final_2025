import * as pedidoRepo from '../Repository/pedidoRepository';

export async function prepararRelatorioFinanceiro() {
    const dadosBrutos = await pedidoRepo.buscarDadosParaRelatorio();
    
    
    return dadosBrutos.map(dado => ({
        "Mês": dado.mes,
        "Quantidade de Pedidos": dado.qtd,
        "Faturamento Total": `R$ ${dado.fat.toFixed(2)}`,
        "Lucro Líquido": `R$ ${dado.luc.toFixed(2)}`
    })); // Formata os dados para ficar bonito na tela
    
}