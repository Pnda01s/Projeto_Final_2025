import { conexaoBanco } from './db';

export async function buscarClientePeloTelefone(telefone: string) {
    const banco = await conexaoBanco;
    
    return await banco.get(`
        SELECT c.id, c.nome, c.telefone, e.rua, e.numero, e.bairro 
        FROM cliente c 
        LEFT JOIN endereco e ON c.id = e.cliente_id 
        WHERE c.telefone = ?
    `, [telefone]);
}

export async function salvarNovoClienteNoBanco(nome: string, telefone: string) {
    const banco = await conexaoBanco;
    const resultado = await banco.run('INSERT INTO cliente (nome, telefone) VALUES (?, ?)', [nome, telefone]);
    return resultado.lastID; // Retorna o ID do cliente criado
}

export async function salvarOuAtualizarEndereco(idCliente: number, rua: string, numero: string, bairro: string) {
    const banco = await conexaoBanco;
 
    await banco.run('DELETE FROM endereco WHERE cliente_id = ?', [idCliente]);
    
    await banco.run('INSERT INTO endereco (cliente_id, rua, numero, bairro) VALUES (?, ?, ?, ?)', [idCliente, rua, numero, bairro]);
}