class CadastroUsuarioManager {
    constructor() {
        this.usuario = null;
    }

    setUsuario(dados) {
        this.usuario = dados;
    }

    getUsuario() {
        return this.usuario;
    }
}
export default new CadastroUsuarioManager();