import React, { useState } from "react";
import FormError from "./FormError";
import axios from "axios";

const Register = () => {
	const [inputs, setInputs] = useState({
		name: "",
		email: "",
		pass: "",
		phone: "",
		address: "",
	});

	const [avatar, setAvatar] = useState("");

	const [errors, setErrors] = useState({});

	const handleInput = (e) => {
		const nameInput = e.target.name;
		const valueInput = e.target.value;
		setInputs((state) => ({ ...state, [nameInput]: valueInput }));
	};

	const handleFile = (e) => {
		const file = e.target.files;
		setAvatar(file[0]);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let errorsSubmit = {};
		let flag = true;

		if (inputs.name == "") {
			errorsSubmit.name = "Vui long nhap name!";
			flag = false;
		}

		if (inputs.email == "") {
			errorsSubmit.email = "Vui long nhap email!";
			flag = false;
		}

		if (inputs.pass == "") {
			errorsSubmit.pass = "Vui long nhap password!";
			flag = false;
		}

		if (inputs.address == "") {
			errorsSubmit.address = "Vui long nhap addrees!";
			flag = false;
		}

		if (avatar == "") {
			errorsSubmit.avatar = "Vui long chon avatar";
			flag = false;
		} else {
			const type = avatar.type.split("/");

			const imgArr = ["png", "jpg", "jpeg", "PNG", "JPG"];
			if (type[0] != "image") {
				errorsSubmit.avatar = "File upload phai la hinh anh";
				flag = false;
			} else if (!imgArr.includes(type[1])) {
				errorsSubmit.avatar =
					"Hinh phai co dinh dang nhu sau:png, jpg, jpeg, PNG, JPG";
				flag = false;
			} else if (avatar.size > 1024 * 1024) {
				errorsSubmit.avatar = "Hinh anh khong duoc lon hon 1mb";
				flag = false;
			}
		}
		if (!flag) {
			setErrors(errorsSubmit);
		} else {
			let formData = new FormData();
			formData.append("name", inputs.name);
			formData.append("email", inputs.email);
			formData.append("password", inputs.pass);
			formData.append("address", inputs.address);
			formData.append("phone", inputs.phone);
			formData.append("avatar", avatar);
			axios
				.post("http://127.0.0.1:8000/api/member/register", formData)
				.then((res) => console.log(res));
		}
	};

	return (
		<section id="form">
			<div className="container">
				<div className="row">
					<div className="col-sm-4">
						<div className="signup-form">
							<h2>New User Signup!</h2>
							<FormError errors={errors} />
							<form
								action="#"
								onSubmit={handleSubmit}
								encType="multipart/form-data"
							>
								<input
									type="text"
									name="name"
									placeholder="Name"
									onChange={handleInput}
								/>
								<input
									type="email"
									name="email"
									placeholder="Email Address"
									onChange={handleInput}
								/>
								<input
									type="password"
									name="pass"
									placeholder="Password"
									onChange={handleInput}
								/>
								<input
									type="text"
									name="phone"
									placeholder="Phone"
									onChange={handleInput}
								/>
								<input
									type="text"
									name="address"
									placeholder="Address"
									onChange={handleInput}
								/>
								<input
									type="file"
									name="avatar"
									placeholder="Avatar"
									onChange={handleFile}
								/>
								<button type="submit" className="btn btn-default">
									Signup
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Register;
