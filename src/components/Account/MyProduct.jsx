import React, { useEffect, useState } from "react";
import axios from "axios";
import LeftSideBar from "./LeftSideBar";
import { Link } from "react-router-dom";

const MyProduct = () => {
	const [products, setProducts] = useState([]);

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		const token = JSON.parse(localStorage.getItem("token"));
		const response = await axios.get(
			"http://127.0.0.1:8000/api/member/my-product",
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		let data = response.data.data;
		data.map((product) => (product.hinhanh = JSON.parse(product.hinhanh)));
		console.log(data);

		setProducts(data);
	};

	const handleDelete = async (e) => {
		const id = e.target.closest("td").getAttribute("id");
		const token = JSON.parse(localStorage.getItem("token"));

		const response = await axios.post(
			"http://127.0.0.1:8000/api/member/delete-product/" + id,
			{},
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);
		let data = response.data.data;
		data.map((product) => (product.hinhanh = JSON.parse(product.hinhanh)));
		console.log(data);

		setProducts(data);
	};

	const renderProduct = () => {
		return products.map((product) => {
			return (
				<tr>
					<td className="cart_product">
						<a href>
							<img
								style={{ width: "85px", height: "85px" }}
								src={`http://127.0.0.1:8000/upload/product/${product.id_user}/${product.hinhanh[0]}`}
								alt=""
							/>
						</a>
					</td>
					<td className="cart_description">
						<h4>
							<a>{product.name}</a>
						</h4>
					</td>
					<td className="cart_price">
						<p>${product.price}</p>
					</td>
					<td className="cart_total" id={product.id}>
						<a>edit</a>
						<a onClick={handleDelete}>delete</a>
					</td>
				</tr>
			);
		});
	};

	return (
		<div className="col-sm-9">
			<div className="table-responsive cart_info">
				<table className="table table-condensed">
					<thead>
						<tr className="cart_menu">
							<td className="image">image</td>
							<td className="description">name</td>
							<td className="price">price</td>
							<td className="total">action</td>
						</tr>
					</thead>
					<tbody>{renderProduct()}</tbody>
				</table>
			</div>
			<Link to={"/account/add-product"} className="btn btn-primary">
				Add new product
			</Link>
		</div>
	);
};

export default MyProduct;
