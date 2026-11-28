import { validarProduto } from "../middlewares/validation.middleware";
import { Router } from "express";
import ProdutoController from "../controllers/ProdutoController";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Produto:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         nome:
 *           type: string
 *           example: Notebook
 *         categoria:
 *           type: string
 *           example: informatica
 *         preco:
 *           type: number
 *           example: 3500
 *         ativo:
 *           type: boolean
 *           example: true
 */

/**
 * @swagger
 * /produtos:
 *   get:
 *     summary: Lista todos os produtos
 *     description: Permite filtrar produtos por nome, categoria, preço e status.
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: query
 *         name: nome
 *         schema:
 *           type: string
 *         description: Filtra pelo nome do produto
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *         description: Filtra pela categoria
 *       - in: query
 *         name: precoMin
 *         schema:
 *           type: number
 *         description: Preço mínimo
 *       - in: query
 *         name: precoMax
 *         schema:
 *           type: number
 *         description: Preço máximo
 *       - in: query
 *         name: ativo
 *         schema:
 *           type: boolean
 *         description: Filtra produtos ativos ou inativos
 *     responses:
 *       200:
 *         description: Lista de produtos encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Produto'
 */
router.get("/produtos", (req, res) => {
    return ProdutoController.listar(req, res);
});

/**
 * @swagger
 * /produtos/{id}:
 *   get:
 *     summary: Busca um produto pelo ID
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do produto
 *     responses:
 *       200:
 *         description: Produto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Produto'
 *       404:
 *         description: Produto não encontrado
 */
router.get("/produtos/:id", (req, res) => {
    return ProdutoController.buscarPorId(req, res);
});

/**
 * @swagger
 * /produtos:
 *   post:
 *     summary: Cadastra um novo produto
 *     tags:
 *       - Produtos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - categoria
 *               - preco
 *               - ativo
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Monitor
 *               categoria:
 *                 type: string
 *                 example: informatica
 *               preco:
 *                 type: number
 *                 example: 1200
 *               ativo:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Produto cadastrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Produto'
 */
router.post("/produtos", validarProduto, (req, res) => {
    return ProdutoController.criar(req, res);
});

/**
 * @swagger
 * /produtos/{id}:
 *   put:
 *     summary: Atualiza um produto existente
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - categoria
 *               - preco
 *               - ativo
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Monitor Gamer
 *               categoria:
 *                 type: string
 *                 example: informatica
 *               preco:
 *                 type: number
 *                 example: 1800
 *               ativo:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Produto atualizado
 *       404:
 *         description: Produto não encontrado
 */

router.put("/produtos/:id", validarProduto, (req, res) => {
    return ProdutoController.atualizar(req, res);
});

/**
 * @swagger
 * /produtos/{id}:
 *   delete:
 *     summary: Exclui um produto
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produto excluído com sucesso
 *       404:
 *         description: Produto não encontrado
 */

router.delete("/produtos/:id", (req, res) => {
    return ProdutoController.excluir(req, res);
});


export default router;

