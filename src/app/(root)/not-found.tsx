import Link from "next/link";
export default function NotFound() {
  return <main className="min-h-screen grid place-items-center bg-[#f8f6fc] px-6"><div className="text-center"><p className="text-violet font-bold">404</p><h1 className="text-4xl font-semibold my-5">Page not found</h1><Link href="/en" className="btn-primary">Back to home</Link></div></main>;
}
