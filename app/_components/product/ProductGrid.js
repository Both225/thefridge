import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
  const tabletProducts = products.slice(0, 6);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-4 sm:gap-x-8 sm:gap-y-6">
      {tabletProducts?.map((product, i) => (
        <div key={product.id} className={i >= 4 ? "hidden sm:block" : ""}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
