import Link from "next/link";

export const SideBar = () => {
  return (
    <div className="p-3 bg-primary-100">
      <h1 className="text-3xl text-white font-semibold mb-5">UDP Care</h1>
      <div className="flex flex-col gap-3">
        <Link
          className="text-white/80 transition-all duration-300 hover:text-white/50"
          href="/feedbacks"
        >
          Feedbacks
        </Link>
        <Link
          className="text-white/80 transition-all duration-300 hover:text-white/50"
          href="/"
        >
          Applications
        </Link>
      </div>
    </div>
  );
};
