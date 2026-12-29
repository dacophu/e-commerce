import React, { useEffect, useState } from "react";
import axios from "axios";
import Comment from "./Comment";

const ListComment = (props) => {
	const id_blog = props.id;
	const listComment = props.listComment;
	const setListComment = props.setListComment;
	const replayComment = props.replayComment;
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		fetchData();
	}, [id_blog]);

	const fetchData = async () => {
		const response = await axios.get(
			"http://127.0.0.1:8000/api/blog/list-comment/" + id_blog,
		);
		setListComment(response.data.data);
		console.log(response);
		setLoading(false);
	};

	const renderComment = () => {
		const listCommentFather = listComment.filter((item) => item.level == 0);
		return listCommentFather.map((item) => {
			return (
				<div>
					<Comment
						id={item.id}
						id_blog={id_blog}
						replayComment={replayComment}
					/>
					{renderChildComment(item.id)}
				</div>
			);
		});
	};

	const renderChildComment = (id) => {
		const listChildComment = listComment.filter((item) => item.level == id);
		return listChildComment.map((item) => {
			return <Comment id={item.id} />;
		});
	};

	return (
		<div>
			{!loading && (
				<div className="response-area">
					<h2>{listComment.length} RESPONSES</h2>
					<ul className="media-list">{renderComment()}</ul>
				</div>
			)}
		</div>
	);
};

export default ListComment;
