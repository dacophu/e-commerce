import React, { useEffect, useState } from "react";
import axios from "axios";
import ReplayBox from "./ReplayBox";

const Comment = (props) => {
	const id = props.id;
	const id_blog = props.id_blog;
	const replayComment = props.replayComment;

	const [comment, setComment] = useState();
	const [loading, setLoading] = useState(true);
	const [toggleReplay, setToggleReplay] = useState(false);

	const [replayCmt, setReplayCmt] = useState();

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		const response = await axios.get("http://127.0.0.1:8000/api/comment/" + id);
		setComment(response.data.data);
		setLoading(false);
	};

	const replay = () => {
		const auth = JSON.parse(localStorage.getItem("auth"));
		if (auth == null) {
			alert("Vui lòng đăng nhập trước khi comment!");
		} else {
			setToggleReplay(!toggleReplay);
		}
	};

	const renderComment = () => {
		let className = "";
		if (comment.level == 0) {
			className = "media";
		} else {
			className = "media second-media";
		}
		return (
			<li className={className}>
				<a className="pull-left">
					<img
						className="media-object"
						style={{ width: "100px" }}
						src={`http://127.0.0.1:8000/upload/user/avatar/${comment.user_avatar}`}
						alt=""
					/>
				</a>
				<div className="media-body">
					<ul className="sinlge-post-meta">
						<li>
							<i className="fa fa-user" />
							{comment.user}
						</li>
						<li>
							<i className="fa fa-clock-o" />{" "}
							{new Date(comment.created_at).toLocaleTimeString("en-US", {
								hour: "numeric",
								minute: "2-digit",
								hour12: true,
							})}
						</li>
						<li>
							<i className="fa fa-calendar" />{" "}
							{new Date(comment.created_at).toLocaleDateString("en-US", {
								month: "short",
								day: "numeric",
								year: "numeric",
							})}
						</li>
					</ul>
					<p>{comment.cmt}</p>
					<a className="btn btn-primary" onClick={replay}>
						<i className="fa fa-reply" />
						Replay
					</a>
					{toggleReplay && (
						<ReplayBox
							id_blog={id_blog}
							level={id}
							replayComment={replayComment}
						/>
					)}
				</div>
			</li>
		);
	};

	return <div>{!loading && renderComment()}</div>;
};

export default Comment;
