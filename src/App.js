import "./App.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import MenuLeft from "./components/layout/MenuLeft";
import Home from "./components/Home/Home";
import { useLocation } from "react-router-dom";
import Slider from "./components/Home/Slider";
import MenuAccLeft from "./components/Account/LeftSideBar";

function App(props) {
	let param1 = useLocation();
	const isHome = param1.pathname === "/";
	return (
		<>
			<Header />
			<section>
				{isHome && <Slider />}
				<div className="container">
					<div className="row">
						{param1["pathname"].includes("account") ? (
							<MenuAccLeft />
						) : (
							<MenuLeft />
						)}
						{props.children}
					</div>
				</div>
			</section>
			<Footer />
		</>
	);
}

export default App;
