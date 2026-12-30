import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-[#0b1019]">
      <nav className="container flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="text-xl font-black tracking-wide">
          <span className="gold">BONGO</span> BET
        </Link>

        <div className="flex items-center gap-4 text-sm text-slate-300">
          <Link href="/tips">Tips</Link>
          <Link href="/tipsters">Tipsters</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/login" className="primary-button">
            Ingia
          </Link>
        </div>
      </nav>
    </header>
  );
}