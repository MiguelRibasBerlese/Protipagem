import { PortalHeader } from "@/components/portal/portal-header";
import { PortalHero } from "@/components/portal/portal-hero";
import { ProjectPhases } from "@/components/portal/project-phases";
import { Deliverables } from "@/components/portal/deliverables";
import { UpdatesTimeline } from "@/components/portal/updates-timeline";
import { Milestones } from "@/components/portal/milestones";
import { PortalFooter } from "@/components/portal/portal-footer";

// Mock data - in production this would come from a database
const projectData = {
  agencyName: "Theodora Joias",
  clientName: "Maria Silva",
  projectName: "Site Institucional — Theodora Joias",
  status: "Em andamento",
  progress: 65,
  startDate: "01 Mai 2026",
  deadline: "30 Jun 2026",
  responsible: "Miguel",
};

const phases = [
  { id: "1", name: "Planejamento", taskCount: 8, completedTasks: 8, status: "done" as const },
  { id: "2", name: "Design", taskCount: 12, completedTasks: 12, status: "done" as const },
  { id: "3", name: "Desenvolvimento", taskCount: 15, completedTasks: 9, status: "active" as const },
  { id: "4", name: "Revisão", taskCount: 6, completedTasks: 0, status: "pending" as const },
  { id: "5", name: "Entrega", taskCount: 4, completedTasks: 0, status: "pending" as const },
];

const deliverables = [
  { id: "1", name: "Design do Header", status: "pending" as const },
  { id: "2", name: "Versão Mobile do Footer", status: "pending" as const },
  { id: "3", name: "Logotipo", status: "approved" as const, approvedDate: "10 Mai 2026" },
];

const updates = [
  { id: "1", text: "Desenvolvimento da homepage iniciado", timeAgo: "2h atrás", icon: "code" as const },
  { id: "2", text: "Wireframes aprovados pela equipe", timeAgo: "1d atrás", icon: "check" as const },
  { id: "3", text: "Brief revisado e confirmado", timeAgo: "3d atrás", icon: "file" as const },
  { id: "4", text: "Projeto iniciado", timeAgo: "15d atrás", icon: "rocket" as const },
];

const milestones = [
  { id: "1", date: "20 Jun", name: "Entrega do layout mobile" },
  { id: "2", date: "25 Jun", name: "Revisão final do cliente" },
  { id: "3", date: "30 Jun", name: "Publicação do site" },
];

export default async function ClientPortalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  // In production, fetch project data using the slug
  console.log("Portal slug:", slug);

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      <PortalHeader
        agencyName={projectData.agencyName}
        clientName={projectData.clientName}
      />

      <PortalHero
        projectName={projectData.projectName}
        status={projectData.status}
        progress={projectData.progress}
        startDate={projectData.startDate}
        deadline={projectData.deadline}
        responsible={projectData.responsible}
      />

      <main className="flex-1 px-4 py-8 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-xl p-6 border border-[#E5E7EB]">
                <ProjectPhases phases={phases} />
                <Deliverables deliverables={deliverables} />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-[#E5E7EB]">
                <UpdatesTimeline updates={updates} />
              </div>
              <div className="bg-white rounded-xl p-6 border border-[#E5E7EB]">
                <Milestones milestones={milestones} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <PortalFooter />
    </div>
  );
}
