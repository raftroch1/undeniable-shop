import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-black bg-pink-100">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-bold text-gray-700">
            &copy; {new Date().getFullYear()} UNDENIABLE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="rounded-full border-2 border-black bg-white px-4 py-1.5 text-xs font-bold text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-all"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="rounded-full border-2 border-black bg-white px-4 py-1.5 text-xs font-bold text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-all"
            >
              Terms
            </Link>
            <Link
              href="/shipping"
              className="rounded-full border-2 border-black bg-white px-4 py-1.5 text-xs font-bold text-gray-700 hover:bg-yellow-100 hover:text-yellow-600 transition-all"
            >
              Shipping
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
