import React, { useEffect, useState } from "react";
import LeftSideBar from "./LeftSideBar";
import FormError from "../Member/FormError";
import axios from "axios";

const Account = () => {
	const [user, setUser] = useState();
	const [avatar, setAvatar] = useState("");
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		setUser(JSON.parse(localStorage.getItem("auth")));
		setLoading(false);
	}, []);

	const handleInput = (e) => {
		const name = e.target.name;
		const value = e.target.value;
		setUser((state) => ({ ...state, [name]: value }));
	};
	const handleAvatar = (e) => {
		const file = e.target.files;
		setAvatar(file[0]);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let errors = {};
		let flag = true;

		if (user.name == "") {
			errors.name = "Vui long nhap name";
			flag = false;
		}

		if (user.password == "") {
			errors.password = "Vui long nhap password";
			flag = false;
		}

		if (user.phone == "") {
			errors.phone = "Vui long nhap phone";
			flag = false;
		}

		if (user.address == "") {
			errors.address = "Vui long nhap address";
			flag = false;
		}

		if (avatar != "") {
			const type = avatar.type.split("/");
			const imgArr = ["png", "jpg", "jpeg", "PNG", "JPG"];
			if (type[0] != "image") {
				errors.avatar = "File upload phai la hinh anh";
				flag = false;
			} else if (!imgArr.includes(type[1])) {
				errors.image =
					"Hinh phai co dinh dang nhu sau:png, jpg, jpeg, PNG, JPG";
				flag = false;
			} else if (avatar.size > 1024 * 1024) {
				errors.avatar = "Hinh anh khong duoc lon hon 1mb";
				flag = false;
			}
		}

		if (!flag) {
			setErrors(errors);
		} else {
			setErrors("");
			const token = JSON.parse(localStorage.getItem("token"));
			let formData = new FormData();
			formData.append("name", user.name);
			formData.append("password", user.password);
			formData.append("phone", user.phone);
			formData.append("address", user.address);
			if (avatar != "") {
				formData.append("avatar", avatar);
			}

			axios
				.post("http://127.0.0.1:8000/api/member/update", formData, {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				})
				.then((res) => {
					// update auth(localstorage);
				});
		}
	};

	return (
		<div>
			{!loading && (
				<div className="col-sm-9">
					<div className="blog-post-area">
						<h2 className="title text-center">Update user</h2>
						<div className="signup-form">
							{/*sign up form*/}
							<h2>New User Signup!</h2>
							<FormError errors={errors} />
							<form
								action="#"
								encType="multipart/form-data"
								onSubmit={handleSubmit}
							>
								<input
									type="text"
									placeholder="Name"
									value={user.name}
									name="name"
									onChange={handleInput}
								/>
								<input
									type="email"
									placeholder="Email Address"
									value={user.email}
									readOnly
								/>
								<input
									type="password"
									placeholder="Password"
									value={user.password}
									name="password"
									onChange={handleInput}
								/>
								<input
									type="text"
									name="phone"
									value={user.phone}
									onChange={handleInput}
								/>
								<input
									type="text"
									value={user.address}
									onChange={handleInput}
								/>
								<input type="file" onChange={handleAvatar} />
								<button type="submit" className="btn btn-default">
									Update
								</button>
							</form>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default Account;
