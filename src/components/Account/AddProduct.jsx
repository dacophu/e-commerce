import React from "react";
import LeftSideBar from "./LeftSideBar";

const AddProduct = () => {
	return (
		<section>
			<div className="container">
				<div className="row">
					<div className="col-sm-3">
						<LeftSideBar />
					</div>
					<div className="col-sm-9">
						<div className="blog-post-area">
							<h2 className="title text-center">Create Product</h2>
							<div className="signup-form">
								<h2>Create new product</h2>
								<form
									action="{{url('/account/add-product')}}"
									method="POST"
									encType="multipart/form-data"
								>
									<input type="text" name="name" placeholder="Name" />
									<input type="text" name="price" placeholder="Price" />
									<select
										name="id_category"
										className="form-control form-control-line"
									></select>
									<select
										name="id_brand"
										className="form-control form-control-line"
									></select>
									<select name="saleSelect" id="saleSelect">
										<option value={0}>New</option>
										<option value={1}>Sale</option>
									</select>
									<div id="saleInput" style={{ display: "none" }}>
										<input name="sale" type=" number" defaultValue={0} />
										<i className="m-r-10 mdi mdi-percent" />
									</div>
									<input
										name="company"
										type="text"
										placeholder="Company Profile"
									/>
									<input type="file" id="files" name="images[]" multiple />
									<textarea
										name="detail"
										placeholder="Detail"
										rows={6}
										defaultValue={""}
									/>
									<button type="submit" className="btn btn-default">
										Add
									</button>
								</form>
							</div>
						</div>
					</div>{" "}
				</div>
			</div>
		</section>
	);
};

export default AddProduct;
