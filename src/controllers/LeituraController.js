import service from '../services/LeituraService.js';

class LeituraController {

    async listar(req, res, next) {
        try {
            const resultado = await service.listar(req.query);

            res.json({
                success: true,
                ...resultado
            });

        } catch (error) {
            next(error);
        }
    }

    async buscar(req, res, next) {
        try {
            const leitura = await service.buscar(req.params.id);

            res.json({
                success: true,
                data: leitura
            });

        } catch (error) {
            next(error);
        }
    }

    async criar(req, res, next) {
        try {
            const leitura = await service.criar(req.body);

            res.status(201).json({
                success: true,
                message: 'Leitura criada com sucesso',
                data: leitura
            });

        } catch (error) {
            next(error);
        }
    }

    async atualizar(req, res, next) {
        try {
            const leitura = await service.atualizar(
                req.params.id,
                req.body
            );

            res.json({
                success: true,
                message: 'Leitura atualizada com sucesso',
                data: leitura
            });

        } catch (error) {
            next(error);
        }
    }

    async excluir(req, res, next) {
        try {
            await service.excluir(req.params.id);

            res.json({
                success: true,
                message: 'Leitura excluída com sucesso'
            });

        } catch (error) {
            next(error);
        }
    }

    async limpar(req, res, next) {
        try {
            await service.limpar();

            res.json({
                success: true,
                message: 'Todas as leituras foram removidas'
            });

        } catch (error) {
            next(error);
        }
    }
}

export default new LeituraController();