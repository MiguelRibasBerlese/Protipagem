import { TaskHeader } from "@/components/task/task-header";
import { TaskDetails } from "@/components/task/task-details";
import { TaskSubtasks } from "@/components/task/task-subtasks";
import { TaskChecklist } from "@/components/task/task-checklist";
import { TaskComments } from "@/components/task/task-comments";
import { TaskInfo } from "@/components/task/task-info";
import { TaskDeliverable } from "@/components/task/task-deliverable";
import { TaskAttachments } from "@/components/task/task-attachments";
import { TaskActivity } from "@/components/task/task-activity";

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  console.log("Task ID:", id);

  return (
    <div className="p-8 space-y-6 max-w-7xl">
      <TaskHeader />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <TaskDetails />
          <TaskSubtasks />
          <TaskChecklist />
          <TaskComments />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <TaskInfo />
          <TaskDeliverable />
          <TaskAttachments />
          <TaskActivity />
        </div>
      </div>
    </div>
  );
}
