import * as gestaoService from '../Service/gestaoService';

export async function receberPedidoDoCliente(dadosDoPedido: any) {
    try {
        console.log(`\n Recebendo pedido de ${dadosDoPedido.nome}...`);
        
        const resultado = await gestaoService.realizarVendaCompleta(
            dadosDoPedido.nome, dadosDoPedido.telefone,
            dadosDoPedido.rua, dadosDoPedido.numero, dadosDoPedido.bairro,
            dadosDoPedido.dataEntrega,
            dadosDoPedido.itens
        );

        console.log(`[Controller] Pedido #${resultado.idDoPedido} Agendado! Valor Total: R$ ${resultado.total.toFixed(2)}`);

    } catch (erro: any) {
        console.error(`Erro ao processar: ${erro.message}`);
    }
}