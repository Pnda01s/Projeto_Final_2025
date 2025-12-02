import * as clienteRepo from '../Repository/clienteRepository';
import * as produtoRepo from '../Repository/produtoRepository';
import * as pedidoRepo from '../Repository/pedidoRepository';
import * as logRepo from '../Repository/logRepository';
import { ItemEscolhido } from '../Models/ItemPedido';

export async function realizarVendaCompleta(
    nomeDoCliente: string,
    telefone: string,
    rua: string, numero: string, bairro: string,
    dataDaEntrega: string,
    listaDeItens: ItemEscolhido[]
) {
    
    let idDoCliente: number;
    //Verificar Cliente
    const clienteEncontrado = await clienteRepo.buscarClientePeloTelefone(telefone);

    if (clienteEncontrado) {
        console.log(`[Service] Cliente já existe: ${clienteEncontrado.nome}`);
        idDoCliente = clienteEncontrado.id;
        await clienteRepo.salvarOuAtualizarEndereco(idDoCliente, rua, numero, bairro);   // Atualiza o endereço caso ele tenha mudado
    } else {
        console.log(`[Service] Criando novo cliente: ${nomeDoCliente}`);
        
        idDoCliente = (await clienteRepo.salvarNovoClienteNoBanco(nomeDoCliente, telefone)) as number;
        await clienteRepo.salvarOuAtualizarEndereco(idDoCliente, rua, numero, bairro);
    }


    let precoTotalDoPedido = 0;
    let lucroTotalDoPedido = 0;
    const itensValidados: any[] = [];


    for (const item of listaDeItens) {
        const produtoNoBanco = await produtoRepo.buscarDetalhesDoProduto(item.nomeDoProduto);
        
        if (!produtoNoBanco) throw new Error(`O produto '${item.nomeDoProduto}' não existe no cardápio!`);



        const precoItem = produtoNoBanco.preco * item.quantidade;
        precoTotalDoPedido += precoItem;


        const lucroItem = (produtoNoBanco.preco - produtoNoBanco.custo) * item.quantidade;
        lucroTotalDoPedido += lucroItem;
        
        
        
        // Guardar os itens validados
        itensValidados.push({ ...item, precoReal: produtoNoBanco.preco });
    }

        //Salvar o Pedido 
    const enderecoCompleto = `${rua}, ${numero} - ${bairro}`;

    const idDoPedido = (await pedidoRepo.criarRegistroDoPedido(idDoCliente, enderecoCompleto, dataDaEntrega, precoTotalDoPedido, lucroTotalDoPedido)) as number;
        // identificação  



        // Salvar cada item do pedido
    for (const item of itensValidados) {
        await pedidoRepo.adicionarItemAoPedido(idDoPedido, item.nomeDoProduto, item.quantidade, item.precoReal);
    }

        //Log
    const resumoDosItens = listaDeItens.map(i => `${i.quantidade}x ${i.nomeDoProduto}`).join(', ');
    await logRepo.gravarAcaoNoLog(`Pedido #${idDoPedido} criado. Entrega: ${dataDaEntrega}. Cliente: ${nomeDoCliente}`);

    return { idDoPedido, total: precoTotalDoPedido, resumo: resumoDosItens };
}
