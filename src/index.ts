import { iniciarBancoDeDados, conexaoBanco } from './Repository/db';
import * as produtoRepo from './Repository/produtoRepository';
import * as logRepo from './Repository/logRepository';
import { receberPedidoDoCliente } from './Controller/pizzariaController';
import { mostrarRelatorioNaTela } from './Controller/relatorioController';
import { deletarPedido } from './Repository/pedidoRepository';


async function main() {

    console.log("🍕 === PIZZARIA CASEIRA === 🍕\n");

   
        //Inicia Banco
    await iniciarBancoDeDados();
    const banco = await conexaoBanco;
   
    await banco.exec("DELETE FROM item_pedido; DELETE FROM pedido; DELETE FROM endereco; DELETE FROM cliente; DELETE FROM log; DELETE FROM sqlite_sequence;");

        //Cadastro do Cardápio
    await produtoRepo.adicionarProdutoAoCardapio('Calabresa', 45.00, 15.00);
    await produtoRepo.adicionarProdutoAoCardapio('Portuguesa', 50.00, 18.00);
    await produtoRepo.adicionarProdutoAoCardapio('Coca-Cola 1L', 12.00, 7.00);

    
        //Cadastro de Pedido 
    await receberPedidoDoCliente({
        nome: "João Silva", telefone: "1199999-1111",
        rua: "Rua A", numero: "10", bairro: "Centro",
        dataEntrega: "14-12-2025:15:00",
        itens: [
            { nomeDoProduto: "Calabresa", quantidade: 1 },
            { nomeDoProduto: "Coca-Cola 1L", quantidade: 2 }
        ]
    });

    
    await receberPedidoDoCliente({
        nome: "João Silva", telefone: "1199999-1111",
        rua: "Rua B", numero: "500", bairro: "Sul",
        dataEntrega: "02-12-2025:18:00",
        itens: [{ nomeDoProduto: "Portuguesa", quantidade: 2 }]
    });

   
    await receberPedidoDoCliente({
        nome: "Maria Teste", telefone: "1198888-2222",
        rua: "Rua X", numero: "1", bairro: "Norte",
        dataEntrega: "Agora",
        itens: [{ nomeDoProduto: "Pizza de Sushi", quantidade: 1 }]
    });


    await receberPedidoDoCliente({
            nome: "Pedro", telefone: "1198888-1000",
            rua: "Rua 259", numero: "2690", bairro: "Jardins",
            dataEntrega: "01-12-2025:14:00",
            itens: [{ nomeDoProduto: "Calabresa", quantidade: 1 }]
        });

      


    // 4. Resultados
    console.log("\n --- LOGS DO SISTEMA ---");
    const logs = await logRepo.lerTodosOsLogs();
    console.table(logs.map(log => ({ "O que aconteceu": log.acao, "Quando": log.data_hora })));



    await mostrarRelatorioNaTela();



}

main();