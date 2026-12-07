import CategoryCard from "./CategoryCard";

const categories = [
  { value: "meat", label: "Fresh meat", image: "/products/fresh-beef.jfif" },
  {
    value: "fish-seafood",
    label: "Fish & Seafood",
    image: "/products/fresh-shrimp.jfif",
  },
  {
    value: "canned",
    label: "Canned tuna",
    image: "/products/canned-tuna.jpg",
  },
  { value: "juice", label: "Juice", image: "/products/orange-juice.jfif" },
  {
    value: "vegetable",
    label: "Vegetables",
    image: "/products/fresh-tomatoes.jpg",
  },
  { value: "dairy", label: "Dairy", image: "/products/fresh-milk.jfif" },
  {
    value: "canned-1",
    label: "Canned tuna",
    image: "/products/canned-tuna.jpg",
  },
  {
    value: "vegetable-1",
    label: "Vegetables",
    image: "/products/fresh-tomatoes.jpg",
  },
];

function CategoryGrid() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-6 sm:gap-x-8 sm:gap-y-8">
      {categories.map((item, i) => (
        <div key={item.value} className={i >= 6 ? "hidden sm:block" : ""}>
          <CategoryCard item={item} />
        </div>
      ))}
    </div>
  );
}

export default CategoryGrid;
