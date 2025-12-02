import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export const conexaoBanco = open({
  filename: 'pizzaria_final.sqlite',
  driver: sqlite3.Database,
});

export async function iniciarBancoDeDados() {
  const banco = await conexaoBanco;
  await banco.exec('PRAGMA foreign_keys = ON;');

  await banco.exec(`
    CREATE TABLE IF NOT EXISTS cliente (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        telefone TEXT UNIQUE
    );
    CREATE TABLE IF NOT EXISTS endereco (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_id INTEGER NOT NULL,
        rua TEXT NOT NULL,
        numero TEXT NOT NULL,
        bairro TEXT NOT NULL,
        FOREIGN KEY (cliente_id) REFERENCES cliente (id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS produto (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL UNIQUE,
        preco REAL NOT NULL,
        custo REAL NOT NULL
    );
    CREATE TABLE IF NOT EXISTS pedido (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_id INTEGER NOT NULL,
        endereco_entrega TEXT NOT NULL,
        data_entrega TEXT NOT NULL,
        data_criacao TEXT DEFAULT (datetime('now', 'localtime')),
        valor_total REAL NOT NULL,
        lucro REAL NOT NULL,
        FOREIGN KEY (cliente_id) REFERENCES cliente (id)
    );
    CREATE TABLE IF NOT EXISTS item_pedido (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pedido_id INTEGER NOT NULL,
        produto_nome TEXT NOT NULL,
        quantidade INTEGER NOT NULL,
        preco_unitario REAL NOT NULL,
        FOREIGN KEY (pedido_id) REFERENCES pedido (id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS log (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        acao TEXT NOT NULL,
        data_hora TEXT DEFAULT (datetime('now', 'localtime'))
    );
  `);
  console.log('Banco de Dados conectado.');
}