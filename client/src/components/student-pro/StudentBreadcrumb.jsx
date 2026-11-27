import Link from "next/link";

export default function StudentBreadcrumb() {
  return (
    <nav
      className="border-b border-slate-100 bg-white py-2.5"
      aria-label="Breadcrumb"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ol className="flex list-none items-center gap-2 p-0 text-xs text-slate-500">
          
          <li>
            <Link
              href="/"
              className="text-blue-600 transition hover:text-blue-700"
            >
              Home
            </Link>
          </li>

          <li
            className="text-slate-300"
            aria-hidden="true"
          >
            /
          </li>

          <li>
            <Link
              href="/all-products"
              className="text-blue-600 transition hover:text-blue-700"
            >
              Programs
            </Link>
          </li>

          <li
            className="text-slate-300"
            aria-hidden="true"
          >
            /
          </li>

          <li aria-current="page">
            Student Pro
          </li>

        </ol>
      </div>
    </nav>
  );
}