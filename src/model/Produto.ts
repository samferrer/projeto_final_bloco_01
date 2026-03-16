export abstract class Produto {

    private _codigo: number;
    private _nome: string;
    private _tipo: number;
    private _preco: number;
    private _estoque: number;

    constructor(codigo: number, nome: string, tipo: number, preco: number, estoque: number) {
        this._codigo = codigo;
        this._nome = nome;
        this._tipo = tipo;
        this._preco = preco;
        this._estoque = estoque;
    }

    public get codigo() {
        return this._codigo;
    }

    public set codigo(codigo: number) {
        this._codigo = codigo;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get tipo() {
        return this._tipo;
    }

    public set tipo(tipo: number) {
        this._tipo = tipo;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public get estoque() {
        return this._estoque;
    }

    public set estoque(estoque: number) {
        this._estoque = estoque;
    }

    public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "Pulseira";
                break;
            case 2:
                tipo = "Brinco";
                break;      
            case 3: 
                tipo = "Colar";    
                break;    
        }

        console.log("\n\n**********************************************");
        console.log("Dados do produto:  ");
        console.log("\n\n**********************************************");
        console.log("Código do produto: " + this._codigo);
        console.log("Nome: " + this._nome);
        console.log("Tipo: " + tipo);
        console.log("Preço: R$ " + this._preco.toFixed(2));
        console.log("Estoque: " + this._estoque);

    }

}