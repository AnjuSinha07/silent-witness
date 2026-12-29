import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-[#C16B9F] text-white hover:bg-[#AD5B8D]"
      : "border border-[#C16B9F]/40 text-[#E6A5C9] hover:bg-[#C16B9F]/10";

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-medium transition ${styles}`}
    >
      {children}
      <ArrowUpRight size={16} />
    </Link>
  );
}