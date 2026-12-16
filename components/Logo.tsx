import Image from "next/image";
import Link from "next/link";

export function Logo({ href = "/", label = "Sheetah home" }: { href?: string; label?: string }) {
  return (
    <Link href={href} className="brand" aria-label={label}>
      <Image src="/brand/eye.png" alt="" width={32} height={35} priority />
      <Image src="/brand/wordmark.png" alt="" width={110} height={36} priority style={{ height: 30, width: "auto" }} />
    </Link>
  );
}
