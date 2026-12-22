import "./App.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import MenuLeft from "./components/layout/MenuLeft";
import Home from "./components/Home/Home";
import { useLocation } from "react-router-dom";
import Slider from "./components/Home/Slider";

function App(props) {
	const location = useLocation();
	const isHome = location.pathname === "/";
	return (
		<>
			<Header />
			<section>
				{isHome && <Slider />}
				<div className="container">
					<div className="row">
						{isHome && <MenuLeft />}
						{props.children}
					</div>
				</div>
			</section>
			<Footer />
		</>
	);
}

export default App;
