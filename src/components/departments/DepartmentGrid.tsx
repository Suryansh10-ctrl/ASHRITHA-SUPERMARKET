import type { Department } from "@/data/departments";
import { DepartmentCard } from "@/components/departments/DepartmentCard";

interface DepartmentGridProps {
  departments: readonly Department[];
}

export function DepartmentGrid({ departments }: DepartmentGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {departments.map((department) => (
        <DepartmentCard key={department.id} department={department} />
      ))}
    </div>
  );
}
