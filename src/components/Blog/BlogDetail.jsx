import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";

const BlogDetail = () => {
	const params = useParams();
	const [data, setData] = useState();
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchData();
	}, [params.id]);

	const fetchData = async () => {
		const response = await axios.get(
			"http://127.0.0.1:8000/api/blog/" + params.id,
		);

		console.log(response);
		setData(response.data.data);
		setLoading(false);
	};

	const renderBlog = () => {
		return (
			<div className="single-blog-post">
				<h3>{data.title}</h3>
				<div className="post-meta">
					<ul>
						<li>
							<i className="fa fa-user" /> {data.id_user}
						</li>
						<li>
							<i className="fa fa-clock-o" />
							{new Date(data.created_at).toLocaleTimeString("en-US", {
								hour: "numeric",
								minute: "2-digit",
								hour12: true,
							})}
						</li>
						<li>
							<i className="fa fa-calendar" />{" "}
							{new Date(data.created_at).toLocaleDateString("en-US", {
								month: "short",
								day: "numeric",
								year: "numeric",
							})}
						</li>
					</ul>
				</div>
				<a href>
					<img src={`http://127.0.0.1:8000/upload/blog/${data.image}`} alt="" />
				</a>

				<div dangerouslySetInnerHTML={{ __html: data.content }} />
				<div className="pager-area">
					<ul className="pager pull-right">
						<li>
							<Link to={`/blog/${parseInt(params.id) - 1}`}>Pre</Link>
						</li>
						<li>
							<Link to={`/blog/${parseInt(params.id) + 1}`}>Next</Link>
						</li>
					</ul>
				</div>
			</div>
		);
	};

	return (
		<div>
			{console.log(321)}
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
								</div>
								{renderBlog()}
								{/*/blog-post-area*/}
								<div className="rating-area">
									<ul className="ratings">
										<li className="rate-this">Rate this item:</li>
										<li>
											<i className="fa fa-star color" />
											<i className="fa fa-star color" />
											<i className="fa fa-star color" />
											<i className="fa fa-star" />
											<i className="fa fa-star" />
										</li>
										<li className="color">(6 votes)</li>
									</ul>
									<ul className="tag">
										<li>TAG:</li>
										<li>
											<a className="color" href>
												Pink <span>/</span>
											</a>
										</li>
										<li>
											<a className="color" href>
												T-Shirt <span>/</span>
											</a>
										</li>
										<li>
											<a className="color" href>
												Girls
											</a>
										</li>
									</ul>
								</div>
								{/*/rating-area*/}
								<div className="socials-share">
									<a href>
										<img src="images/blog/socials.png" alt="" />
									</a>
								</div>
								{/*/socials-share*/}
								{/* <div class="media commnets">
						<a class="pull-left" href="#">
							<img class="media-object" src="images/blog/man-one.jpg" alt="">
						</a>
						<div class="media-body">
							<h4 class="media-heading">Annie Davis</h4>
							<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
							<div class="blog-socials">
								<ul>
									<li><a href=""><i class="fa fa-facebook"></i></a></li>
									<li><a href=""><i class="fa fa-twitter"></i></a></li>
									<li><a href=""><i class="fa fa-dribbble"></i></a></li>
									<li><a href=""><i class="fa fa-google-plus"></i></a></li>
								</ul>
								<a class="btn btn-primary" href="">Other Posts</a>
							</div>
						</div>
					</div> */}
								{/*Comments*/}
								<div className="response-area">
									<h2>3 RESPONSES</h2>
									<ul className="media-list">
										<li className="media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-two.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media second-media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-three.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media second-media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-three.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media second-media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-three.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-four.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media second-media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-three.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media second-media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-three.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
										<li className="media second-media">
											<a className="pull-left" href="#">
												<img
													className="media-object"
													src="images/blog/man-three.jpg"
													alt=""
												/>
											</a>
											<div className="media-body">
												<ul className="sinlge-post-meta">
													<li>
														<i className="fa fa-user" />
														Janis Gallagher
													</li>
													<li>
														<i className="fa fa-clock-o" /> 1:33 pm
													</li>
													<li>
														<i className="fa fa-calendar" /> DEC 5, 2013
													</li>
												</ul>
												<p>
													Lorem ipsum dolor sit amet, consectetur adipisicing
													elit, sed do eiusmod tempor incididunt ut labore et
													dolore magna aliqua. Ut enim ad minim veniam, quis
													nostrud exercitation ullamco laboris nisi ut aliquip
													ex ea commodo consequat.
												</p>
												<a className="btn btn-primary" href>
													<i className="fa fa-reply" />
													Replay
												</a>
											</div>
										</li>
									</ul>
								</div>
								{/*/Response-area*/}
								<div className="replay-box">
									<div className="row">
										<div className="col-sm-12">
											<h2>Leave a replay</h2>
											<div className="text-area">
												<div className="blank-arrow">
													<label>Your Name</label>
												</div>
												<span>*</span>
												<textarea name="message" rows={11} defaultValue={""} />
												<a className="btn btn-primary" href>
													post comment
												</a>
											</div>
										</div>
									</div>
								</div>
								{/*/Repaly Box*/}
							</div>
						</div>
					</div>
				</section>
			)}{" "}
		</div>
	);
};

export default BlogDetail;
