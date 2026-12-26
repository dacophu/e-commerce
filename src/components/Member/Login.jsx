import React, { useState } from "react";
import FormError from "./FormError";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
	const navigate = useNavigate();
	const [inputs, setInputs] = useState({
		email: "",
		pass: "",
	});
	const [errors, setErrors] = useState({});

	const handleInput = (e) => {
		const nameInput = e.target.name;
		const valueInput = e.target.value;
		setInputs((state) => ({ ...state, [nameInput]: valueInput }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		let errorsSubmit = {};
		let flag = true;

		if (inputs.email == "") {
			errorsSubmit.email = "Vui long nhap email!";
			flag = false;
		}
		if (inputs.pass == "") {
			errorsSubmit.pass = "Vui long nhap password!";
			flag = false;
		}

		if (!flag) {
			setErrors(errorsSubmit);
		} else {
			const data = {
				email: inputs.email,
				password: inputs.pass,
			};
			axios
				.post("http://127.0.0.1:8000/api/member/login", data)
				.then((res) => {
					console.log(res);
					localStorage.setItem("token", JSON.stringify(res.data.token));
					localStorage.setItem("auth", JSON.stringify(res.data.auth));
					navigate("/");
				})
				.catch((error) => console.log(error));
		}
	};

	return (
		<section id="form">
			<div className="container">
				<div className="row">
					<div className="col-sm-4 col-sm-offset-1">
						<div className="login-form">
							<h2>Login to your account</h2>
							<FormError errors={errors} />
							<form action="#" onSubmit={handleSubmit}>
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
								<span>
									<input type="checkbox" className="checkbox" />
									Keep me signed in
								</span>
								<button type="submit" className="btn btn-default">
									Login
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Login;
