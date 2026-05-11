import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import CartPage from "../../pages/ui/CartPage"

Then('devo validar as informações de nome e valor do produto no carrinho', () => {
    CartPage.validarExibicaoDeNomeEValorDoProdutoNoCarrinho()
})