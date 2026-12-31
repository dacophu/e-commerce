import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Home from "./components/Home/Home";
import Account from "./components/Account/Account";
import Login from "./components/Member/Login";
import Register from "./components/Member/Register";
import Cart from "./components/Cart";
import Blog from "./components/Blog/Blog";
import BlogDetail from "./components/Blog/BlogDetail";
import Comment from "./components/Blog/Comment";
import MyProduct from "./components/Account/MyProduct";
import AddProduct from "./components/Account/AddProduct";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
	<React.StrictMode>
		<BrowserRouter>
			<App>
				<Routes>
					<Route index path="/" element={<Home />} />
					<Route path="/login" element={<Login />} />
					<Route path="/register" element={<Register />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/blog" element={<Blog />} />
					<Route path="/blog/:id" element={<BlogDetail />} />
					<Route path="/account" element={<Account />} />
					<Route path="/account/my-product" element={<MyProduct />} />
					<Route path="/account/add-product" element={<AddProduct />} />
				</Routes>
			</App>
		</BrowserRouter>
	</React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
