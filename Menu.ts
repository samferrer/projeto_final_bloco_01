import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { Brinco } from "./src/model/Brinco";
import { Colar } from "./src/model/Colar";
import { Pulseira } from "./src/model/Pulseira";
import { ProdutoController } from "./src/controller/ProdutoController";

export function main() {

    //Instância da classe ContaController
    let produtos: ProdutoController = new ProdutoController();

    let opcao, codigo, tipo, preco, estoque: number;
    let nome, pedra, comprimento, tamanho: string;
    const tiposProdutos = ['Brinco', 'Colar', 'Pulseira'];

    //const brinco: Brinco = new Brinco(2, "Brinco de pérolas", 2, 25, 11, "cristal")
    //brinco.visualizar();

    //const colar: Colar = new Colar(3, "Colar de prata", 3, 37, 9, "curto")
    //colar.visualizar();

    //const pulseira: Pulseira = new Pulseira(4, "Pulseira de ouro", 1, 40, 5, "M" )
    //pulseira.visualizar();


    while (true) {

        console.log("                                                     ");
        console.log("                     Brilho Real                     ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Listar todos os produtos             ");
        console.log("            3 - Buscar produto por código            ");
        console.log("            4 - Atualizar dados do produto           ");
        console.log("            5 - Apagar produto                       ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nBrilho Real - Aqui você brilha de verdade!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar produto\n\n");

                console.log("Cadastrar Produto");
 
                let p1: Brinco = new Brinco(2, "Brinco de pérolas", 2, 25, 11, "pérolas");
                produtos.cadastrar(p1);
 
                let p2: Colar = new Colar(3, "Colar de prata", 3, 37, 9, "curto");
                produtos.cadastrar(p2);
 
                let p3: Pulseira = new Pulseira(4, "Pulseira de ouro", 1, 40, 5, "M" );
                produtos.cadastrar(p3);
 
                let p4: Brinco = new Brinco(2, "Brinco de cristal", 2, 35, 8, "cristal");
                produtos.cadastrar(p4);
               
                produtos.listarTodos();
                
                keyPress()
                break;
            case 2:
                console.log("\n\nListar todos os Produtos\n\n");

                produtos.listarTodos();

                keyPress()
                break;
            case 3:
                console.log("\n\nBuscar produto por código\n\n");
                console.log("Digite o código do produto: ");
                codigo = readlinesync.questionInt("");
 
                produtos.procurarPorCodigo(codigo);

                keyPress()
                break;
            case 4:
                console.log("\n\nAtualizar dados do produto\n\n");
                console.log("Digite o código do produto: ");
    codigo = readlinesync.questionInt("");

    let produto = produtos.buscarNoArray(codigo);

    if (produto != null) {

        console.log("Digite o nome do produto: ");
        nome = readlinesync.question("");

        console.log("Digite o tipo do produto:");
        console.log("1 - Brinco");
        console.log("2 - Colar");
        console.log("3 - Pulseira");
        tipo = readlinesync.questionInt("");

        console.log("Digite o preço do produto (R$): ");
        preco = readlinesync.questionFloat("");

        console.log("Digite a quantidade em estoque: ");
        estoque = readlinesync.questionInt("");

        switch (tipo) {
            case 1:
                console.log("Digite o tipo de pedra do brinco: ");
                pedra = readlinesync.question("");

                produtos.atualizar(new Brinco(codigo, nome, tipo, preco, estoque, pedra));
                break;

            case 2:
                console.log("Digite o comprimento do colar: ");
                comprimento = readlinesync.question("");

                produtos.atualizar(new Colar(codigo, nome, tipo, preco, estoque, comprimento));
                break;

            case 3:
                console.log("Digite o tamanho da pulseira: ");
                tamanho = readlinesync.question("");

                produtos.atualizar(new Pulseira(codigo, nome, tipo, preco, estoque, tamanho));
                break;
        }

    } else {
        console.log("\nProduto não encontrado!");
    }
                keyPress()
                break;
            case 5:
                console.log("\n\nApagar produto\n\n");

                console.log("Digite o código do produto ");
                codigo = readlinesync.questionInt("");
                produtos.deletar(codigo);

                keyPress()
                break;
            case 6:
                console.log("\n\nSair do sistema\n\n");

                keyPress()
                break;
            default:
                console.log("\nOpção Inválida!\n");

                keyPress()        
                break;
        }
    }

}

/*Dados da desenvolvedora */
export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Samara Ferreira ");
    console.log("Generation Brasil - Turma JS14");
    console.log("github.com/samferrer");
    console.log("*****************************************************");
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();

}    

main();

