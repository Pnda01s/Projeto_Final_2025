import { conexaoBanco } from './db';

export async function criarRegistroDoPedido(idCliente: number, endereco: string, dataEntrega: string, valorTotal: number, lucro: number) {
    const banco = await conexaoBanco;
    const resultado = await banco.run(`
        INSERT INTO pedido (cliente_id, endereco_entrega, data_entrega, valor_total, lucro) 
        VALUES (?, ?, ?, ?, ?)`, 
        [idCliente, endereco, dataEntrega, valorTotal, lucro]
    );
    return resultado.lastID; // Retorna o número do pedido
}

export async function adicionarItemAoPedido(idDoPedido: number, nomeProduto: string, quantidade: number, precoNaEpoca: number) {
    const banco = await conexaoBanco;
    await banco.run('INSERT INTO item_pedido (pedido_id, produto_nome, quantidade, preco_unitario) VALUES (?, ?, ?, ?)',
        [idDoPedido, nomeProduto, quantidade, precoNaEpoca]);
}

export async function buscarDadosParaRelatorio() {
    const banco = await conexaoBanco;
    
    return await banco.all(`
        SELECT strftime('%m/%Y', data_criacao) as mes, COUNT(*) as qtd, SUM(valor_total) as fat, SUM(lucro) as luc
        FROM pedido GROUP BY mes ORDER BY data_criacao DESC
    `); // Agrupa as vendas por mês
}


export async function deletarPedido(id: number) {
    const banco = await conexaoBanco;
    await banco.run('DELETE FROM pedido WHERE id = ?', [id]);
}