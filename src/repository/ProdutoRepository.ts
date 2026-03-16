import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    //CRUD DO PRODUTO
    procurarPorCodigo(codigo: number): void;
    listarTodos(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(codigo: number): void;

    // MÉTODOS DO PRODUTO
    //vender(codigo: number, quantidade: number): void;
    //repor(codigo: number, quantidade: number): void;

}