import { api } from "../../auth/config/axiosInstance";

export const getAllProductApi = async (search, page = 1) => {
  const limit = 12;
  const skip = (page - 1) * limit;

  try {
    const url = search
      ? `/products/search?q=${encodeURIComponent(search)}`
      : "/products";

    const res = await api.get(url, {
      params: { limit, skip },
    });

    return res.data;
  } catch (error) {
    console.log("Product Server error", error);
    throw error;
  }
};

export const getProductCategories = async()=>{
  try {
    const res = await api.get('/products/categories');
    return res.data
    
  } catch (error) {
    console.log("CategoriesApi error",error)
    
  }

};

export const getProductByCategories = async (category, page = 1) => {
  const limit = 12;
  const skip = (page - 1) * limit;

  try {
    const res = await api.get(
      `/products/category/${encodeURIComponent(category)}`,
      {
        params: { limit, skip },
      }
    );

    return res.data;
  } catch (error) {
    console.log("Category error", error);
    throw error;
  }
};