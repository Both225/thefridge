import Link from "next/link";

export default function CompletePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#f8fafc] px-6 text-center">
      {/* Logo */}
      <Link href="/" className="mb-12">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-[#145A3A]">TheFridge</span>
        </div>
      </Link>

      {/* Success Icon */}
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
        <svg
          className="h-12 w-12 text-[#145A3A]"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      {/* Message */}
      <h1 className="mb-4 text-4xl font-bold text-[#252B27]">
        Order Completed!
      </h1>

      <p className="max-w-md text-base leading-7 text-gray-500">
        Thank you for shopping with TheFridge. Your order has been placed
        successfully. We appreciate your trust in us!
      </p>

      {/* Continue Shopping */}
      <Link
        href="/"
        className="mt-10 rounded-xl bg-[#145A3A] px-8 py-4 font-semibold text-white transition hover:bg-[#10482e]"
      >
        Continue Shopping
      </Link>
    </main>
  );
}
