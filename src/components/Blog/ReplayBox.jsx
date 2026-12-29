import React, { useState } from "react";
import axios from "axios";

const ReplayBox = (props) => {
	const id_blog = props.id_blog;
	const level = props.level;
	const [cmt, setCmt] = useState("");
	const replayComment = props.replayComment;

	const handleCmt = (e) => {
		setCmt(e.target.value);
	};

	const comment = async () => {
		const data = {
			id_blog: id_blog,
			level: level,
			cmt: cmt,
		};
		const token = JSON.parse(localStorage.getItem("token"));
		const response = await axios.post(
			"http://127.0.0.1:8000/api/blog/comment",
			data,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		console.log(response.data.data);
		replayComment(response.data.data);
	};
	return (
		<div className="replay-box">
			<div className="row">
				<div className="col-sm-12">
					<h2>Leave a replay</h2>
					<div className="text-area">
						<div className="blank-arrow">
							<label>Your Name</label>
						</div>
						<span>*</span>
						<textarea
							name="message"
							rows={11}
							defaultValue={""}
							onChange={handleCmt}
						/>
						<a className="btn btn-primary" onClick={comment}>
							post comment
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ReplayBox;
