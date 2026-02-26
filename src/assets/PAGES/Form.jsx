import axios from "axios";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const Form = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const { productId } = useParams();

  const BASE = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (productId) {
      axios
        .get(`${BASE}/products/${productId}`)
        .then((res) => reset(res.data))
        .catch(() => toast.error("Load Failed"));
    }
  }, [productId, BASE, reset]);

  const saveProduct = async (data) => {
    try {
      if (!productId) {
        await axios.post(`${BASE}/products`, data);
        toast.success("Product Added");
      } else {
        await axios.put(`${BASE}/products/${productId}`, data);
        toast.success("Product Updated");
      }
      navigate("/product-list");
    } catch {
      toast.error("API Error");
    }
  };

  return (
    <div className="container mt-5 col-lg-6 shadow p-4">
      <h3 className="text-center mb-4">
        {productId ? "Update Product" : "Add Product"}
      </h3>

      <form onSubmit={handleSubmit(saveProduct)}>
        <select className="form-select mb-3" {...register("category")}>
          <option value="">Select Category</option>
          <option value="cloth">Cloth</option>
          <option value="toy">Toy</option>
          <option value="electronics">Electronics</option>
        </select>

        <input
          className="form-control mb-3"
          placeholder="Product Name"
          {...register("p_name")}
        />

        <input
          className="form-control mb-3"
          placeholder="Price"
          {...register("p_price")}
        />

        <input
          className="form-control mb-3"
          placeholder="Description"
          {...register("p_desc")}
        />

        <button
          type="submit"
          className={`btn w-100 ${
            productId ? "btn-warning" : "btn-success"
          }`}
        >
          {productId ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Form;