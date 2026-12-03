import { Query, useQuery,keepPreviousData } from "@tanstack/react-query";
import { getAllProductApi, getProductByCategories, getProductCategories } from "../api/productApi";
import { useEffect, useState } from "react";

// Finding Searching
export const useAllProduct = () => {
  const [search, setSearch] = useState("");
  const [debounching, setDebounching] = useState("");
  const [page,setPage]=useState(1);
  useEffect(() => {
    let timeout = setTimeout(() => {
      setDebounching(search);
       setPage(1);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [search]);
  console.log(search);
  let { data, isPending, error, isPlaceholderData } = useQuery({
    queryKey: ["products", debounching,page],
    queryFn: () => getAllProductApi(debounching,page),
    placeholderData: keepPreviousData,
  });
  console.log("Query function : ", data);
  return {
    data,
    isPending,
    error,
    search,
    setSearch,
    page,
    setPage,
    isPlaceholderData
  };
};
// Option kon kon si Category hai....
export const useAllCatogry = () => {
  return useQuery({
    queryKey: ["allCatogries"],
    queryFn: getProductCategories,
  });
};

// Finding the Product By the category...

export const useProductByCategory = (page) => {
  const [category,setCategory,isPlaceholderData] = useState(null);
  console.log("User Set Category",category)
 let {data} = useQuery({
    queryKey:['productByCategory',category,page],
    queryFn:()=>getProductByCategories(category,page),
     enabled: !!category,
     placeholderData: keepPreviousData,
  })
  return{
    data,
    category,
    setCategory,
    isPlaceholderData
  }
};
