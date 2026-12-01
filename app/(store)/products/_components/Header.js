import { getProducts } from "@/app/_services/productService";

import Title from "@/app/_components/ui/Title";

async function Header({ searchParams }) {
  const params = await searchParams;

  const { category, discount } = params;

  const { count } = await getProducts({
    page: 1,
    categories: category,
    discount,
  });

  const discountText = discount && "Discount";

  const text =
    category?.charAt(0).toUpperCase() +
      category?.slice(1).replace(/,/g, " & ") ||
    discountText ||
    "All foods";

  return (
    <header className="flex justify-between items-end">
      <Title text={text} />
      <p className="text-primary-strong font-medium">{count} products</p>
    </header>
  );
}

export default Header;
