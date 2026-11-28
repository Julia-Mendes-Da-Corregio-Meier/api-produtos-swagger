
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export function validarProduto(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { nome, categoria, preco, ativo } = req.body;

    if (
        typeof nome !== 'string' ||
        nome.trim() === ''
    ) {
        return next(new AppError('O nome do produto é obrigatório.', 400));
    }

    if (
        typeof categoria !== 'string' ||
        categoria.trim() === ''
    ) {
        return next(new AppError('A categoria do produto é obrigatória.', 400));
    }

    if (
        typeof preco !== 'number' ||
        !Number.isFinite(preco) ||
        preco <= 0
    ) {
        return next(new AppError('O preço deve ser um número maior que zero.', 400));
    }

    if (typeof ativo !== 'boolean') {
        return next(new AppError('O campo ativo deve ser verdadeiro ou falso.', 400));
    }

    next();
}
