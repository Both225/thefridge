import { connection } from "next/server";

import { getProducts } from "@/app/_services/productService";

import Title from "@/app/_components/ui/Title";

async function Header() {
  await connection();

  const { count } = await getProducts({ page: 1 });

  return (
    <header className="flex justify-between items-end">
      <Title text={"All foods"} />
      <p className="text-primary-strong font-medium">{count} products</p>
    </header>
  );
}

export default Header;
