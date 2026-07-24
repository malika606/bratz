import Image from "next/image";
import { brandAssetPath } from "@/lib/app-config";

type BrandSize = "compact" | "header" | "hero";

const logoSizeClasses: Record<BrandSize, string> = {
  compact: "h-7 w-auto",
  header: "h-8 w-auto",
  hero: "h-12 w-auto"
};

const markSizeClasses: Record<BrandSize, string> = {
  compact: "h-8 w-auto",
  header: "h-9 w-auto",
  hero: "h-14 w-auto"
};

export function BratzLogo({
  decorative = false,
  size = "header",
  tone = "inverse"
}: {
  decorative?: boolean;
  size?: BrandSize;
  tone?: "inverse" | "primary" | "violet";
}) {
  const fileNames = {
    inverse: "bratz-logo-inverse.png",
    primary: "bratz-logo-primary.png",
    violet: "bratz-logo-violet.png"
  } as const;

  return (
    <Image
      alt={decorative ? "" : "BRATZ"}
      aria-hidden={decorative || undefined}
      className={`block object-contain ${logoSizeClasses[size]}`}
      height={322}
      priority
      src={brandAssetPath(fileNames[tone])}
      unoptimized
      width={1614}
    />
  );
}

export function BratzMark({
  decorative = false,
  size = "compact",
  tone = "gradient"
}: {
  decorative?: boolean;
  size?: BrandSize;
  tone?: "gradient" | "inverse";
}) {
  const fileName =
    tone === "inverse" ? "bratz-mark-inverse.png" : "bratz-mark-gradient.png";

  return (
    <Image
      alt={decorative ? "" : "Знак BRATZ"}
      aria-hidden={decorative || undefined}
      className={`block object-contain ${markSizeClasses[size]}`}
      height={579}
      priority
      src={brandAssetPath(fileName)}
      unoptimized
      width={732}
    />
  );
}
