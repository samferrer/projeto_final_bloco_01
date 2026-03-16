import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;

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

                break;
            case 2:
                console.log("\n\nListar todos os Produtos\n\n");

                break;
            case 3:
                console.log("\n\nBuscar produto por código\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar dados do produto\n\n");

                break;
            case 5:
                console.log("\n\nApagar produto\n\n");

                break;
            case 6:
                console.log("\n\nSair do sistema\n\n");

                break;
            default:
                console.log("\nOpção Inválida!\n");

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

main();

