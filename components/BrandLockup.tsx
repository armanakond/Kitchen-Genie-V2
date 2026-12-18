import Image from "next/image";

// Horizontal logo: chef mark + the real "Kitchen Genie" lettering. Use it in nav bars.
// Size it with className, e.g. "h-10 w-auto".
export default function BrandLockup({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo-horizontal.png"
      alt="Kitchen Genie"
      width={1408}
      height={280}
      priority={priority}
      sizes="260px"
      className={className}
    />
  );
}