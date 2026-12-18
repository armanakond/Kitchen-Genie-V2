import Image from "next/image";

// Size it with className, e.g. "h-12 w-auto". Keep both height and width classes.
export default function BrandLogo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt=""
      width={480}
      height={499}
      priority={priority}
      sizes="(min-width: 768px) 160px, 120px"
      className={className}
    />
  );
}