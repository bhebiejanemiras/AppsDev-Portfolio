import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SkillsCardProps {
  title: string;
  skills: string[];
}

export function SkillsCard({ title, skills }: SkillsCardProps) {
  return (
    <Card className="border-[#E8BFC2] hover:border-[#7F1416]">
      <CardHeader>
        <CardTitle className="font-serif text-[#7F1416]">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 text-sm bg-[#F4D6D8] text-[#7F1416] rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}