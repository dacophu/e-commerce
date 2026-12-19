import React, { useState } from "react";
import FormError from "./FormError";

const Register = () => {
	const [inputs, setInputs] = useState({
		name: "",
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

		if (!flag) {
			setErrors(errorsSubmit);
		} else {
			setErrors("");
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
							<form action="#" onSubmit={handleSubmit}>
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
