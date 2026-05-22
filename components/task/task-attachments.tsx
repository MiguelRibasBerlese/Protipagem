import { Paperclip, Download, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const attachments = [
  {
    id: "1",
    name: "homepage-design-v2.fig",
    size: "2.4 MB",
    type: "figma",
  },
  {
    id: "2",
    name: "brief-cliente.pdf",
    size: "156 KB",
    type: "pdf",
  },
];

function FigmaIcon() {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 24C10.208 24 12 22.208 12 20V16H8C5.792 16 4 17.792 4 20C4 22.208 5.792 24 8 24Z"
        fill="#0ACF83"
      />
      <path
        d="M4 12C4 9.792 5.792 8 8 8H12V16H8C5.792 16 4 14.208 4 12Z"
        fill="#A259FF"
      />
      <path
        d="M4 4C4 1.792 5.792 0 8 0H12V8H8C5.792 8 4 6.208 4 4Z"
        fill="#F24E1E"
      />
      <path
        d="M12 0H16C18.208 0 20 1.792 20 4C20 6.208 18.208 8 16 8H12V0Z"
        fill="#FF7262"
      />
      <path
        d="M20 12C20 14.208 18.208 16 16 16C13.792 16 12 14.208 12 12C12 9.792 13.792 8 16 8C18.208 8 20 9.792 20 12Z"
        fill="#1ABCFE"
      />
    </svg>
  );
}

export function TaskAttachments() {
  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-5 space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Anexos
        </h3>

        <div className="space-y-2">
          {attachments.map((file) => (
            <div
              key={file.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              {file.type === "figma" ? (
                <FigmaIcon />
              ) : (
                <FileText className="w-5 h-5 text-red-500" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1A2332] truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-400">{file.size}</p>
              </div>
              <button className="p-1.5 rounded-md hover:bg-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <Download className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          ))}
        </div>

        <button className="flex items-center gap-2 text-[#1ABC9C] hover:text-[#17a589] text-sm font-medium pt-2">
          <Paperclip className="w-4 h-4" />
          Adicionar anexo
        </button>
      </CardContent>
    </Card>
  );
}
