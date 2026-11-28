import cache from "../config/cache";
import { Request, Response } from "express";
import { Produto } from "../models/Produto";

class ProdutoController {

    private produtos: Produto[] = [
        new Produto(1, "Notebook", "informatica", 3500, true),
        new Produto(2, "Mouse", "informatica", 80, true),
        new Produto(3, "Teclado", "informatica", 150, false),
        new Produto(4, "Cadeira", "moveis", 700, true)
    ];

    


listar(req: Request, res: Response) {
    const { nome, categoria, precoMin, precoMax, ativo } = req.query;

    const chaveCache = `produtos:${JSON.stringify(req.query)}`;

    const dadosCache = cache.get(chaveCache);

    if (dadosCache) {
        console.log("Dados recuperados do cache");

        return res.status(200).json(dadosCache);
    }

    console.log("Consultando produtos e armazenando no cache");

    let resultado = this.produtos;

    if (nome) {
        resultado = resultado.filter(produto =>
            produto.nome.toLowerCase().includes(String(nome).toLowerCase())
        );
    }

    if (categoria) {
        resultado = resultado.filter(produto =>
            produto.categoria.toLowerCase() === String(categoria).toLowerCase()
        );
    }

    if (precoMin) {
        resultado = resultado.filter(produto =>
            produto.preco >= Number(precoMin)
        );
    }

    if (precoMax) {
        resultado = resultado.filter(produto =>
            produto.preco <= Number(precoMax)
        );
    }

    if (ativo !== undefined) {
        resultado = resultado.filter(produto =>
            produto.ativo === (String(ativo) === "true")
        );
    }

    cache.set(chaveCache, resultado);

    return res.status(200).json(resultado);
}



buscarPorId(req: Request, res: Response) {
    const id = Number(req.params.id);
    const produto = this.produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    return res.status(200).json(produto);
}

criar(req: Request, res: Response) {
    const { nome, categoria, preco, ativo } = req.body;

    const novoProduto = new Produto(
        this.produtos.length + 1,
        nome,
        categoria,
        Number(preco),
        Boolean(ativo)
    );

    this.produtos.push(novoProduto);

    cache.flushAll();

    return res.status(201).json(novoProduto);

}

atualizar(req: Request, res: Response) {
    const id = Number(req.params.id);

    const produto = this.produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    const { nome, categoria, preco, ativo } = req.body;

    produto.nome = nome;
    produto.categoria = categoria;
    produto.preco = preco;
    produto.ativo = ativo;

    cache.flushAll();

    return res.status(200).json({
        mensagem: "Produto atualizado com sucesso",
        produto
    });
}

excluir(req: Request, res: Response) {
    const id = Number(req.params.id);

    const indice = this.produtos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    const [produtoRemovido] = this.produtos.splice(indice, 1);

    cache.flushAll();

    return res.status(200).json({
        mensagem: "Produto excluído com sucesso",
        produto: produtoRemovido
    });
}

}

export default new ProdutoController();
