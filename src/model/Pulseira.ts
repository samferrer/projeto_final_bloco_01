import { Produto } from "./Produto";

export class Pulseira extends Produto{

    private _tamanho: string;  // P, M, G

    constructor(codigo: number, nome: string, tipo: number, preco: number, estoque: number, tamanho: string) {
        super(codigo, nome, tipo, preco, estoque);
        this._tamanho = tamanho;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(tamanho: string) {
        this._tamanho = tamanho;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Tamanho: " + this._tamanho);
    }


}