import { Link } from "react-router-dom"
import Header from "../../components/Header/Header";
import logo from '../../assets/images/logo.png';
import imgProfile from '../../assets/images/logo.png';
import Sidebar from "../../components/Sidebar/Sidebar";

const Home = () => {

    return (
        <div className="d-flex">
            <Sidebar
                imgProfile={imgProfile}
                username={"Ordnael Zurc"}
            />
            <div className="p-3 w-100">
                <Header
                    goTo={'/home'}
                    title={'Home'}
                    logo={logo}
                />

                <h1>Conteúdo Home</h1>
            </div>
        </div>
    )

}

export default Home;