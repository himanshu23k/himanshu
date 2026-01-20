import type { OperatingPrinciple as OperatingPrincipleType } from "@/types/content";

interface OperatingPrincipleProps {
  principle: OperatingPrincipleType;
}

export default function OperatingPrinciple({ principle }: OperatingPrincipleProps) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-gray-900 font-semibold text-base lg:text-lg">
        {principle.title}
      </h3>
      <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
        {principle.description}
      </p>
    </div>
  );
}
