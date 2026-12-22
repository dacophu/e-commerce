import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Blog = () => {
	const [blogs, setBlogs] = useState();
	const [loading, setLoading] = useState(true);

	const [currentPage, setCurrentPage] = useState(1);
	const [data, setData] = useState();

	useEffect(() => {
		fetchData();
	}, [currentPage]);

	const fetchData = async () => {
		console.log(currentPage);
		const response = await axios.get(
			"http://127.0.0.1:8000/api/blog?page=" + currentPage,
		);
		console.log(response.data.data);
		setData(response.data.data);
		setBlogs(response.data.data.data);
		setCurrentPage(response.data.data.current_page);
		setLoading(false);
	};

	const renderBlogs = () => {
		return blogs.map((item) => {
			const imagePath = "http://127.0.0.1:8000/upload/blog/" + item.image;
			return (
				<div className="single-blog-post" key={item.id}>
					<h3>{item.title}</h3>
					<div className="post-meta">
						<ul>
							<li>
								<i className="fa fa-user" /> {item.id_user}
							</li>
							<li>
								<i className="fa fa-clock-o" />{" "}
								{new Date(item.created_at).toLocaleTimeString("en-US", {
									hour: "numeric",
									minute: "2-digit",
									hour12: true,
								})}
							</li>
							<li>
								<i className="fa fa-calendar" />
								{new Date(item.created_at).toLocaleDateString("en-US", {
									month: "short",
									day: "numeric",
									year: "numeric",
								})}
							</li>
						</ul>
						<span>
							<i className="fa fa-star" />
							<i className="fa fa-star" />
							<i className="fa fa-star" />
							<i className="fa fa-star" />
							<i className="fa fa-star-half-o" />
						</span>
					</div>
					<a href>
						<img src={imagePath} alt="" />
					</a>
					<div dangerouslySetInnerHTML={{ __html: item.content }} />
					<Link to={`/blog/${item.id}`} className="btn btn-primary">
						Read More
					</Link>
				</div>
			);
		});
	};

	const renderPagination = () => {
		console.log(currentPage);
		let pages = [];
		switch (currentPage) {
			case 1:
				pages = [currentPage, currentPage + 1, currentPage + 2];
				break;
			case data.last_page:
				pages = [currentPage - 2, currentPage - 1, currentPage];
				break;
			default:
				pages = [currentPage - 1, currentPage, currentPage + 1];
				break;
		}
		return pages.map((item) => {
			return (
				<li>
					<a
						href
						onClick={() => setCurrentPage(item)}
						className={item == currentPage ? "active" : ""}
					>
						{item}
					</a>
				</li>
			);
		});
	};

	return (
		<div>
			{console.log(123)}
			{loading ? (
				"isLoading"
			) : (
				<section>
					<div className="container">
						<div className="row">
							<div className="col-sm-3">
								<div className="left-sidebar">
									<h2>Category</h2>
									<div className="panel-group category-products" id="accordian">
										{/*category-productsr*/}
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a
														data-toggle="collapse"
														data-parent="#accordian"
														href="#sportswear"
													>
														<span className="badge pull-right">
															<i className="fa fa-plus" />
														</span>
														Sportswear
													</a>
												</h4>
											</div>
											<div id="sportswear" className="panel-collapse collapse">
												<div className="panel-body">
													<ul>
														<li>
															<a href>Nike </a>
														</li>
														<li>
															<a href>Under Armour </a>
														</li>
														<li>
															<a href>Adidas </a>
														</li>
														<li>
															<a href>Puma</a>
														</li>
														<li>
															<a href>ASICS </a>
														</li>
													</ul>
												</div>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a
														data-toggle="collapse"
														data-parent="#accordian"
														href="#mens"
													>
														<span className="badge pull-right">
															<i className="fa fa-plus" />
														</span>
														Mens
													</a>
												</h4>
											</div>
											<div id="mens" className="panel-collapse collapse">
												<div className="panel-body">
													<ul>
														<li>
															<a href>Fendi</a>
														</li>
														<li>
															<a href>Guess</a>
														</li>
														<li>
															<a href>Valentino</a>
														</li>
														<li>
															<a href>Dior</a>
														</li>
														<li>
															<a href>Versace</a>
														</li>
														<li>
															<a href>Armani</a>
														</li>
														<li>
															<a href>Prada</a>
														</li>
														<li>
															<a href>Dolce and Gabbana</a>
														</li>
														<li>
															<a href>Chanel</a>
														</li>
														<li>
															<a href>Gucci</a>
														</li>
													</ul>
												</div>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a
														data-toggle="collapse"
														data-parent="#accordian"
														href="#womens"
													>
														<span className="badge pull-right">
															<i className="fa fa-plus" />
														</span>
														Womens
													</a>
												</h4>
											</div>
											<div id="womens" className="panel-collapse collapse">
												<div className="panel-body">
													<ul>
														<li>
															<a href>Fendi</a>
														</li>
														<li>
															<a href>Guess</a>
														</li>
														<li>
															<a href>Valentino</a>
														</li>
														<li>
															<a href>Dior</a>
														</li>
														<li>
															<a href>Versace</a>
														</li>
													</ul>
												</div>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Kids</a>
												</h4>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Fashion</a>
												</h4>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Households</a>
												</h4>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Interiors</a>
												</h4>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Clothing</a>
												</h4>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Bags</a>
												</h4>
											</div>
										</div>
										<div className="panel panel-default">
											<div className="panel-heading">
												<h4 className="panel-title">
													<a href="#">Shoes</a>
												</h4>
											</div>
										</div>
									</div>
									{/*/category-products*/}
									<div className="brands_products">
										{/*brands_products*/}
										<h2>Brands</h2>
										<div className="brands-name">
											<ul className="nav nav-pills nav-stacked">
												<li>
													<a href>
														{" "}
														<span className="pull-right">(50)</span>Acne
													</a>
												</li>
												<li>
													<a href>
														{" "}
														<span className="pull-right">(56)</span>Grüne Erde
													</a>
												</li>
												<li>
													<a href>
														{" "}
														<span className="pull-right">(27)</span>Albiro
													</a>
												</li>
												<li>
													<a href>
														{" "}
														<span className="pull-right">(32)</span>Ronhill
													</a>
												</li>
												<li>
													<a href>
														{" "}
														<span className="pull-right">(5)</span>Oddmolly
													</a>
												</li>
												<li>
													<a href>
														{" "}
														<span className="pull-right">(9)</span>Boudestijn
													</a>
												</li>
												<li>
													<a href>
														{" "}
														<span className="pull-right">(4)</span>Rösch
														creative culture
													</a>
												</li>
											</ul>
										</div>
									</div>
									{/*/brands_products*/}
									<div className="price-range">
										{/*price-range*/}
										<h2>Price Range</h2>
										<div className="well">
											<input
												type="text"
												className="span2"
												defaultValue
												data-slider-min={0}
												data-slider-max={600}
												data-slider-step={5}
												data-slider-value="[250,450]"
												id="sl2"
											/>
											<br />
											<b>$ 0</b> <b className="pull-right">$ 600</b>
										</div>
									</div>
									{/*/price-range*/}
									<div className="shipping text-center">
										{/*shipping*/}
										<img src="images/home/shipping.jpg" alt="" />
									</div>
									{/*/shipping*/}
								</div>
							</div>
							<div className="col-sm-9">
								<div className="blog-post-area">
									<h2 className="title text-center">Latest From our Blog</h2>
									{renderBlogs()}
									<div className="pagination-area">
										<ul className="pagination">
											{renderPagination()}
											<li>
												<a href onClick={() => setCurrentPage(data.last_page)}>
													<i className="fa fa-angle-double-right" />
												</a>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
			)}
		</div>
	);
};

export default Blog;
