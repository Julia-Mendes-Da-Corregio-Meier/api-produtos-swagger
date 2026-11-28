
export class Produto {
    id: number;
    nome: string;
    categoria: string;
    preco: number;
    ativo: boolean;

    constructor(
        id: number,
        nome: string,
        categoria: string,
        preco: number,
        ativo: boolean
    ) {
        this.id = id;
        this.nome = nome;
        this.categoria = categoria;
        this.preco = preco;
        this.ativo = ativo;
    }
}
