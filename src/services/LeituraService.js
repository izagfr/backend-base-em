import repository from "../repositories/LeituraRepository.js";
import LeituraRequestDTO from "../dtos/LeituraRequestDTO.js";
import LeituraResponseDTO from "../dtos/LeituraResponseDTO.js";
import ApiError from "../utils/ApiError.js";

class LeituraService {

    async listar(filtros = {}) {

        const resultado = await repository.listar(filtros);

        return {
            data: resultado.rows.map(
                item => new LeituraResponseDTO(item)
            ),

            meta: {
                total: resultado.count,
                page: Number(filtros.page || 1),
                limit: Number(filtros.limit || 20),
                totalPages: Math.ceil(
                    resultado.count /
                    Number(filtros.limit || 20)
                )
            }
        };
    }

    async buscar(id) {

        const leitura = await repository.buscarPorId(id);

        if (!leitura) {
            throw new ApiError(
                "Leitura não encontrada",
                404
            );
        }

        return new LeituraResponseDTO(leitura);
    }

    async criar(data) {

        const dto = new LeituraRequestDTO(data);

        this.validar(dto);

        const leitura = await repository.criar(dto);

        return new LeituraResponseDTO(leitura);
    }

    async atualizar(id, data) {

        const dto = new LeituraRequestDTO(data);

        this.validar(dto);

        const leitura =
            await repository.atualizar(id, dto);

        if (!leitura) {
            throw new ApiError(
                "Leitura não encontrada",
                404
            );
        }

        return new LeituraResponseDTO(leitura);
    }

    async excluir(id) {

        const apagado =
            await repository.excluir(id);

        if (!apagado) {
            throw new ApiError(
                "Leitura não encontrada",
                404
            );
        }
    }

    async limpar() {

        await repository.limpar();
    }

    async importar(lista) {

        const dados = lista.map(item => {

            const dto =
                new LeituraRequestDTO(item);

            this.validar(dto);

            return dto;
        });

        return await repository.criarVarios(dados);
    }

    validar(data) {

        if (!data.station_id) {
            throw new ApiError(
                "station_id é obrigatório"
            );
        }

        if (!data.timestamp || isNaN(new Date(data.timestamp))) {
            throw new ApiError(
                "timestamp inválido"
            );
        }

        if (
            data.temperature_c === null ||
            isNaN(data.temperature_c)
        ) {
            throw new ApiError(
                "temperature_c inválido"
            );
        }

        if (
            data.humidity_pct === null ||
            isNaN(data.humidity_pct) ||
            data.humidity_pct < 0 ||
            data.humidity_pct > 100
        ) {
            throw new ApiError(
                "humidity_pct deve estar entre 0 e 100"
            );
        }
    }
}

export default new LeituraService();