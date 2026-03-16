import { Produto } from "./Produto";


export class Colar extends Produto {

    private _comprimento: string; //curto, médio, longo

       constructor(codigo: number, nome: string, tipo: number, preco: number, estoque: number, comprimento: string) {
        super(codigo, nome, tipo, preco, estoque);
        this._comprimento = comprimento;
        }

        public get comprimento() {
            return this._comprimento;
        }

        public set comprimento(comprimento: string) {
            this._comprimento = comprimento;
        }

          public visualizar(): void {
        super.visualizar();
        console.log("Comprimento: " + this._comprimento);
        }


}