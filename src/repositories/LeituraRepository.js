class LeituraRepository {

    async listar() {
        return {
            rows: [],
            count: 0
        };
    }

    async buscarPorId(id) {
        return null;
    }

    async criar(data) {
        return data;
    }

    async atualizar(id, data) {
        return data;
    }

    async excluir(id) {
        return true;
    }

    async limpar() {
        return true;
    }

    async criarVarios(dados) {
        return dados;
    }
}

export default new LeituraRepository();