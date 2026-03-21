import type { HierarchySelection } from "@/types";
import { useSchoolStructure } from "@/contexts/SchoolStructureContext";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface HierarchyFiltersProps {
  value: HierarchySelection;
  onChange: (next: HierarchySelection) => void;
}

export function HierarchyFilters({ value, onChange }: HierarchyFiltersProps) {
  const { standards, getClassesByStandard, getSectionsByClass } = useSchoolStructure();
  const classes = getClassesByStandard(value.standardId);
  const sections = getSectionsByClass(value.classId);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="space-y-2">
        <Label>Standard</Label>
        <Select
          value={value.standardId ?? "all"}
          onValueChange={(selected) =>
            onChange({
              standardId: selected === "all" ? undefined : selected,
              classId: undefined,
              sectionId: undefined,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select standard" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All standards</SelectItem>
            {standards.map((standard) => (
              <SelectItem key={standard.id} value={standard.id}>
                {standard.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Class</Label>
        <Select
          value={value.classId ?? "all"}
          onValueChange={(selected) =>
            onChange({
              standardId: value.standardId,
              classId: selected === "all" ? undefined : selected,
              sectionId: undefined,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select class" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All classes</SelectItem>
            {classes.map((classroom) => (
              <SelectItem key={classroom.id} value={classroom.id}>
                {classroom.code} · {classroom.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Section</Label>
        <Select
          value={value.sectionId ?? "all"}
          onValueChange={(selected) =>
            onChange({
              standardId: value.standardId,
              classId: value.classId,
              sectionId: selected === "all" ? undefined : selected,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select section" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All sections</SelectItem>
            {sections.map((section) => (
              <SelectItem key={section.id} value={section.id}>
                {section.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
