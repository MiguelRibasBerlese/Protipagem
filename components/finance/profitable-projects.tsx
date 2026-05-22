"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    name: "E-commerce Moda",
    client: "Loja Bella",
    total: "R$ 18.200",
    margin: "42%",
  },
  {
    name: "App Mobile Clínica",
    client: "Dr. Santos",
    total: "R$ 15.400",
    margin: "38%",
  },
  {
    name: "Site Theodora Joias",
    client: "Theodora Joias",
    total: "R$ 12.800",
    margin: "35%",
  },
];

export function ProfitableProjects() {
  return (
    <Card className="border-[#E5E7EB]">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-[#1A2332]">
          Projetos Mais Rentáveis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {projects.map((project) => (
          <div
            key={project.name}
            className="p-3 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-[#1A2332]">
                  {project.name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{project.client}</p>
              </div>
              <Badge
                variant="secondary"
                className="bg-[#E8FAF6] text-[#1ABC9C] hover:bg-[#E8FAF6]"
              >
                {project.margin} margem
              </Badge>
            </div>
            <p className="text-lg font-bold text-[#1A2332] mt-2">
              {project.total}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
