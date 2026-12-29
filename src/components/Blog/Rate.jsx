import React, { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";
import axios from "axios";

const Rate = (props) => {
	const id = props.id;
	const [rating, setRating] = useState(0);
	const [countRate, setCountRate] = useState(0);

	const handleRating = async (rate) => {
		const token = JSON.parse(localStorage.getItem("token"));
		if (token == null) {
			alert("Vui lòng đăng nhập trước khi rate");
			return;
		}
		const data = {
			id_blog: id,
			rate: rate,
		};
		const response = await axios.post(
			"http://127.0.0.1:8000/api/blog/rate/",
			data,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);
		setCountRate(countRate + 1);
	};

	useEffect(() => {
		fetchData();
	}, [id, countRate]);

	const fetchData = async () => {
		console.log("fetch rate:", id);
		const response = await axios.get(
			"http://127.0.0.1:8000/api/blog/rate/" + id,
		);
		calculateRate(response.data.data);
	};

	const calculateRate = (rates) => {
		let sum = 0;
		rates.map((item) => {
			sum += item.rate;
		});
		setRating(sum / rates.length);
		setCountRate(rates.length);
	};

	return <Rating size={15} initialValue={rating} onClick={handleRating} />;
};

export default Rate;
