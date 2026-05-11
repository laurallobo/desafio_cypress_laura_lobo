import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import LoginCadastroPage from "../../pages/ui/LoginCadastroPage"
import gerarUsuario from "../../data/generators/CadastroUsuario";

let usuario;

When("realizo um novo cadastro de usuário", () => {
    usuario = gerarUsuario()
    LoginCadastroPage.cadastrarNovoUsuario(usuario)
    LoginCadastroPage.preencherDadosDeNovoUsuarioEFinalizarCadastro(usuario)
})


When("realizo login com credenciais validas", () => {
    LoginCadastroPage.realizarLogin(usuario)
})