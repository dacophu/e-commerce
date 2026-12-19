import React from "react";

const FormError = (props) => {
	const renderError = () => {
		let errors = props.errors;
		return Object.keys(errors).map((key, index) => {
			return <li key={index}>{errors[key]}</li>;
		});
	};
	return <ul>{renderError()}</ul>;
};

export default FormError;
