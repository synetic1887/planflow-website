import Image from "next/image";

export const Icons = {
  logo: ({ className = "" }: { className?: string }) => (
    <Image
      src="/images/logo.png"
      alt="PlanFlow Logo"
      width={48}
      height={48}
      className={className}
      priority
    />
  ),
};
