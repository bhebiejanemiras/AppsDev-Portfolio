import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ExperienceCardProps {
  title: string;
  description: string;
  items: string[];
}

export function ExperienceCard({
  title,
  description,
  items,
}: ExperienceCardProps) {
  return (
    <Card className="border-[#E8BFC2] hover:border-[#7F1416]">
      <CardHeader>
        <CardTitle className="font-serif text-[#7F1416]">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-gray-600 mb-3">
          {description}
        </p>

        <ul className="space-y-2 text-sm text-gray-700">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-[#7F1416]">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}