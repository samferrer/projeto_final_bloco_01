import { Produto } from "./Produto";

export class Brinco extends Produto {

    private _pedra: string;  //pérola, zircônia, cristal

    constructor(codigo: number, nome: string, tipo: number, preco: number, estoque: number, pedra: string) {
        super(codigo, nome, tipo, preco, estoque);
        this._pedra = pedra;
        
        }

        public get pedra() {
            return this._pedra;
        }

        public set pedra(pedra: string) {
            this._pedra = pedra;
        }

        public visualizar(): void {
        super.visualizar();
        console.log("Pedra: " + this._pedra);
        }
}