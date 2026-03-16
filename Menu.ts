import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { Brinco } from "./src/model/Brinco";
import { Colar } from "./src/model/Colar";
import { Pulseira } from "./src/model/Pulseira";

export function main() {

    let opcao: number;

    //const produto: Produto = new Produto(1, "Brinco de pérolas", 2, 25, 11);
    //produto.visualizar();

    const brinco: Brinco = new Brinco(2, "Brinco de pérolas", 2, 25, 11, "cristal")
    brinco.visualizar();

    const colar: Colar = new Colar(3, "Colar de prata", 3, 37, 9, "curto")
    colar.visualizar();

    const pulseira: Pulseira = new Pulseira(4, "Pulseira de ouro", 1, 40, 5, "M" )
    pulseira.visualizar();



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

                keyPress()
                break;
            case 2:
                console.log("\n\nListar todos os Produtos\n\n");

                keyPress()
                break;
            case 3:
                console.log("\n\nBuscar produto por código\n\n");

                keyPress()
                break;
            case 4:
                console.log("\n\nAtualizar dados do produto\n\n");

                keyPress()
                break;
            case 5:
                console.log("\n\nApagar produto\n\n");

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

