import { Routes, Route } from 'react-router-dom';
import App from '../templates/App/App'
import Home from '../templates/Home/Home';
import Login from '../templates/Login/Login';
import Mensagem from '../templates/Mensagem/Mensagem';
import Produto from '../templates/Produto/Produto';
import Promocao from '../templates/Promocao/Promocao';
import Usuario from '../templates/Usuario/Usuario';
import MensagensLista from '../templates/Mensagem/MensagensLista';
import ProdutosLista from '../templates/Produto/ProdutosLista';
import PromocoesLista from '../templates/Promocao/PromocoesLista';
import UsuariosLista from '../templates/Usuario/UsuariosLista';
import LoginAlterarSenha from '../templates/Login/LoginAlterarSenha';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path={"/"} element={<App />} />
            <Route path={"/home"} element={<Home /> } />
            <Route path={"/login"} element={<Login /> } />

            <Route path={"/alterarsenha/:id"} element={<LoginAlterarSenha /> } />

            <Route path={"/mensagem"} element={<Mensagem /> } />
            <Route path={"/produto"} element={<Produto /> } />
            <Route path={"/promocao"} element={<Promocao /> } />
            <Route path={"/usuario"} element={<Usuario /> } />

            <Route path={"/mensagens"} element={<MensagensLista /> } />
            <Route path={"/produtos"} element={<ProdutosLista /> } />
            <Route path={"/promocoes"} element={<PromocoesLista /> } />
            <Route path={"/usuarios"} element={<UsuariosLista /> } />

        </Routes>
    )
}

export default AppRoutes;
