import React, { useEffect, useState } from "react";
import LeftSideBar from "./LeftSideBar";
import axios from "axios";
import FormError from "../Member/FormError";

const AddProduct = () => {
	const [categories, setCategories] = useState([]);
	const [brands, setBrands] = useState([]);

	const [inputs, setInputs] = useState({
		name: "",
		price: "",
		id_category: "",
		id_brand: "",
		status: 0,
		sale: 0,
		company: "",
		detail: "",
	});
	const [errors, setErrors] = useState({});
	const [files, setFiles] = useState([]);

	const handleInput = (e) => {
		const name = e.target.name;
		const value = e.target.value;
		setInputs((state) => ({ ...state, [name]: value }));
	};

	const handleFile = (e) => {
		setFiles(e.target.files);
		console.log(e.target.files);
	};

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		let response = await axios.get("http://127.0.0.1:8000/api/category");
		setCategories(response.data.data);

		response = await axios.get("http://127.0.0.1:8000/api/brand");
		setBrands(response.data.data);
	};

	const renderCategory = () => {
		return [
			<option value="">Please choose category</option>,
			...categories.map((category) => {
				return <option value={category.id}>{category.name}</option>;
			}),
		];
	};

	const renderBrand = () => {
		return [
			<option value="">Please choose brand</option>,
			...brands.map((brand) => {
				return <option value={brand.id}>{brand.name}</option>;
			}),
		];
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let errors = {};
		let flag = true;

		if (inputs.name == "") {
			errors.name = "Vui long nhap name";
			flag = false;
		}
		if (inputs.price == "") {
			errors.price = "Vui long nhap price";
			flag = false;
		}
		if (inputs.id_category == "") {
			errors.category = "Vui long chon category";
			flag = false;
		}
		if (inputs.id_brand == "") {
			errors.brand = "Vui long chon brand";
			flag = false;
		}
		if (inputs.company == "") {
			errors.company = "Vui long nhap company";
			flag = false;
		}
		if (inputs.detail == "") {
			errors.detail = "Vui long nhap detail";
			flag = false;
		}

		if (files.length == 0) {
			errors.image = "Vui long chon hinh anh";
			flag = false;
		} else {
			Object.values(files).map((file) => {
				const type = file.type.split("/");
				const imgArr = ["png", "jpg", "jpeg", "PNG", "JPG"];
				if (type[0] != "image") {
					errors.image = "File upload phai la hinh anh";
					flag = false;
				} else if (!imgArr.includes(type[1])) {
					errors.image =
						"Hinh phai co dinh dang nhu sau:png, jpg, jpeg, PNG, JPG";
					flag = false;
				} else if (file.size > 1024 * 1024) {
					errors.image = "Hinh anh khong duoc lon hon 1mb";
					flag = false;
				}
			});
		}

		if (!flag) {
			setErrors(errors);
		} else {
			setErrors("");
			const token = JSON.parse(localStorage.getItem("token"));
			let formData = new FormData();
			formData.append("name", inputs.name);
			formData.append("price", inputs.price);
			formData.append("id_category", inputs.id_category);
			formData.append("id_brand", inputs.id_brand);
			formData.append("company", inputs.company);
			formData.append("detail", inputs.detail);
			formData.append("status", inputs.status);
			formData.append("sale", inputs.sale);
			Object.keys(files).map((item, i) => {
				formData.append("images[]", files[item]);
			});
			axios
				.post("http://127.0.0.1:8000/api/member/add-product", formData, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				})
				.then((res) => console.log(res));
		}
	};

	return (
		<section>
			<div className="container">
				<div className="row">
					<div className="col-sm-3">
						<LeftSideBar />
					</div>
					<div className="col-sm-9">
						<div className="blog-post-area">
							<h2 className="title text-center">Create Product</h2>
							<div className="signup-form">
								<h2>Create new product</h2>
								<FormError errors={errors} />
								<form encType="multipart/form-data" onSubmit={handleSubmit}>
									<input
										type="text"
										name="name"
										placeholder="Name"
										onChange={handleInput}
									/>
									<input
										type="number"
										name="price"
										placeholder="Price"
										onChange={handleInput}
									/>
									<select
										name="id_category"
										className="form-control form-control-line"
										onChange={handleInput}
									>
										{renderCategory()}
									</select>
									<select
										name="id_brand"
										className="form-control form-control-line"
										onChange={handleInput}
									>
										{renderBrand()}
									</select>
									<select name="status" onChange={handleInput}>
										<option value={0}>New</option>
										<option value={1}>Sale</option>
									</select>
									{inputs.status == 1 && (
										<div>
											<input
												type="number"
												name="sale"
												onChange={handleInput}
												value={inputs.sale}
											/>
											<i className="m-r-10 mdi mdi-percent" />
										</div>
									)}
									<input
										name="company"
										type="text"
										placeholder="Company Profile"
										onChange={handleInput}
									/>
									<input
										type="file"
										id="files"
										name="images[]"
										multiple
										onChange={handleFile}
									/>
									<textarea
										name="detail"
										placeholder="Detail"
										rows={6}
										defaultValue={""}
										onChange={handleInput}
									/>
									<button type="submit" className="btn btn-default">
										Add
									</button>
								</form>
							</div>
						</div>
					</div>{" "}
				</div>
			</div>
		</section>
	);
};

export default AddProduct;
