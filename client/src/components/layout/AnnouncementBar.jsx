import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-blue-700 text-white text-[15px]">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center">
        <strong>🎓 July batch filling fast</strong>

        <span>— Python Full Stack: only 5 seats left.</span>

        <Link
          href="tel:9606561789"
          className="font-semibold underline hover:text-yellow-300"
        >
          Call 9606561789 to reserve yours →
        </Link>
      </div>
    </div>
  );
}