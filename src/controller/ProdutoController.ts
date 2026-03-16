import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = new Array<Produto>();
    cadastro: number = 0;

    procurarPorCodigo(codigo: number): void {
 
        let busca = null;
        for (let produto of this.listaProdutos) {
            if (produto.codigo === codigo) {
                busca = produto;
            }
 
        } if (busca != null)
            busca.visualizar();
        else
            console.log("\nProduto não encontrado!");
    }
    listarTodos(): void {
        for (let produto of this.listaProdutos){
            produto.visualizar();
        };
    }
    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto)
        console.log("\nO produto número " + produto.codigo + "foi cadastrado!" )
    }
    atualizar(produto: Produto): void {
                let busca = null;
        for (let p of this.listaProdutos) {
            if (p.codigo === produto.codigo) {
                busca = p;
            }
        }
        if (busca != null) {
            this.listaProdutos[this.listaProdutos.indexOf(busca)] = produto;
            console.log("Produto atualizado com sucesso!");
 
        } else {
            console.log("Produto não encontrado.");
        }
    }
    deletar(codigo: number): void {
        try {
            let busca = null;
            for (let produto of this.listaProdutos) {
                if (produto.codigo === codigo) {
                    busca = produto;
                }
            }
            if (busca != null) {
                this.listaProdutos.splice(this.listaProdutos.indexOf(busca), 1);
                console.log("Produto removido com sucesso!");
            } else {
                console.log("Produto não encontrado.");
            }
        } catch (error) {
            console.log("Erro ao deletar produto.");

            }

    }

        public gerarNumero(): number {
            return ++ this.cadastro;
        }

        /*Checa se uma Conta existe*/
        public buscarNoArray(codigo: number): Produto | null {

        for(let produto of this.listaProdutos) {
            if (produto.codigo === codigo)
                return produto;
        }

    return null;
    }    
    
}