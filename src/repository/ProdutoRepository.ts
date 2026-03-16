import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    //CRUD DO PRODUTO
    procurarPorCodigo(codigo: number): void;
    listarTodos(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(codigo: number): void;

}