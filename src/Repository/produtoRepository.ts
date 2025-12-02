import { conexaoBanco } from './db';

export async function adicionarProdutoAoCardapio(nome: string, preco: number, custo: number) {
    const banco = await conexaoBanco;
    await banco.run('INSERT OR IGNORE INTO produto (nome, preco, custo) VALUES (?, ?, ?)', [nome, preco, custo]);
}

export async function buscarDetalhesDoProduto(nome: string) {
    const banco = await conexaoBanco;
    return await banco.get('SELECT * FROM produto WHERE nome = ?', [nome]);
}