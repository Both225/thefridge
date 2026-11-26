import { connection } from "next/server";

import { getProducts } from "@/app/_services/productService";
import { PRODUCT_PER_PAGE } from "@/app/_util/util";

import ProductList from "./ProductList";
import PaginationWrapper from "./PaginationWrapper";
import Loading from "@/app/loading";

async function Products({ searchParams }) {
  await connection();

  const params = await searchParams;

  const currentPage = params.page || 1;

  const { products, count } = await getProducts({
    page: currentPage,
    categories: params.category,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    sort: params.sort,
    discount: params.discount,
    search: params.search,
  });

  const pages = Math.ceil(count / PRODUCT_PER_PAGE);

  if (!products) return <Loading />;

  return (
    <>
      <ProductList products={products} />
      <PaginationWrapper totalPages={pages} />
    </>
  );
}

export default Products;
