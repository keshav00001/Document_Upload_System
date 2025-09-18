import { FileText, FileImage, File } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileIconProps {
  fileName: string
  className?: string
}

export function FileIcon({ fileName, className }: FileIconProps) {
  const getFileIcon = (fileName: string) => {
    const extension = fileName.split(".").pop()?.toLowerCase()

    switch (extension) {
      case "pdf":
        return <FileText className="h-8 w-8 text-red-500" />
      case "docx":
        return <FileText className="h-8 w-8 text-blue-500" />
      case "txt":
        return <FileText className="h-8 w-8 text-gray-500" />
      case "png":
      case "jpg":
      case "jpeg":
        return <FileImage className="h-8 w-8 text-green-500" />
      default:
        return <File className="h-8 w-8 text-muted-foreground" />
    }
  }

  return <div className={cn("flex items-center justify-center", className)}>{getFileIcon(fileName)}</div>
}
