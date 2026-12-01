import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  {
    label: "Facebook",
    href: "/",
    path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z",
  },
  {
    label: "Instagram",
    href: "/",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 3.68A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84Zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4Zm6.41-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44Z",
  },
  {
    label: "X",
    href: "/",
    path: "M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.38l7.24-8.28L3 2h6.39l4.41 5.83L18.9 2Zm-1.09 18h1.72L8.27 3.9H6.42L17.81 20Z",
  },
];

const shopLinks = [
  { label: "All Groceries", href: "/products" },
  { label: "Meat & Seafood", href: "/products?category=meat,fish-seafood" },
  {
    label: "Vegetables & Fruits",
    href: "/products?category=vegetable,fruit",
  },
  { label: "Canned Food", href: "/products?category=canned" },
  { label: "Offers", href: "/products?discount=true" },
];

const accountLinks = [
  { label: "My Account", href: "/profile" },
  { label: "My Orders", href: "/my-order" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Cart", href: "/cart" },
];

const helpLinks = [
  { label: "Help & Contact", href: "/order" },
  { label: "Delivery Information", href: "/order" },
  { label: "Returns & Refunds", href: "/order" },
  { label: "Privacy Policy", href: "/" },
  { label: "Terms of Service", href: "/" },
];

function Footer() {
  return (
    <footer className="bg-[#000000]/80 text-white px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="text-[2rem] font-semibold text-primary-light">
              TheFridge
            </span>
            <p className="mt-3 text-[1.4rem] text-white/70 leading-relaxed">
              Fresh groceries delivered to your door. Quality products from
              trusted local farms, packed with care.
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
                >
                  <svg
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[1.6rem] font-semibold">Shop</h3>
            <ul className="mt-3 space-y-2">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[1.4rem] text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[1.6rem] font-semibold">My Account</h3>
            <ul className="mt-3 space-y-2">
              {accountLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[1.4rem] text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[1.6rem] font-semibold">Customer Service</h3>
            <ul className="mt-3 space-y-2">
              {helpLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[1.4rem] text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 text-[1.4rem] text-white/70 sm:grid-cols-3">
          <span className="flex items-center gap-2">
            <MapPin size={16} /> 123 Fresh Market St, Green City
          </span>
          <span className="flex items-center gap-2">
            <Phone size={16} /> +1 (555) 123-4567
          </span>
          <span className="flex items-center gap-2">
            <Mail size={16} /> support@thefridge.com
          </span>
        </div>

        <div className="mt-6 border-t border-white/10 pt-6 text-center text-[1.3rem] text-white/50">
          © {new Date().getFullYear()} TheFridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
