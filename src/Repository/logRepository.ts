import { conexaoBanco } from './db';

export async function gravarAcaoNoLog(textoDaAcao: string) {
    const banco = await conexaoBanco;
    await banco.run('INSERT INTO log (acao) VALUES (?)', [textoDaAcao]);
}

export async function lerTodosOsLogs() {
    const banco = await conexaoBanco;
    return await banco.all('SELECT * FROM log ORDER BY id DESC');
}