"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X, Download } from "lucide-react"

interface FilePreviewModalProps {
  file: File
  preview: string
  isOpen: boolean
  onClose: () => void
}

export function FilePreviewModal({ file, preview, isOpen, onClose }: FilePreviewModalProps) {
  const isImage = file.type.startsWith("image/")
  const isText = file.type === "text/plain"
  const isPdf = file.type === "application/pdf"
  const isDocx = file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"

  const handleDownload = () => {
    const url = URL.createObjectURL(file)
    const a = document.createElement("a")
    a.href = url
    a.download = file.name
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-lg font-semibold truncate pr-4">{file.name}</DialogTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="overflow-auto max-h-[calc(90vh-120px)]">
          {isImage && (
            <div className="flex justify-center">
              <img
                src={preview || "/placeholder.svg"}
                alt={file.name}
                className="max-w-full h-auto rounded border"
                style={{ maxHeight: "70vh" }}
              />
            </div>
          )}

          {isText && (
            <div className="bg-muted/30 rounded-lg p-4">
              <pre className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">{preview}</pre>
            </div>
          )}

          {isPdf && (
            <div className="w-full h-[70vh] rounded border">
              <iframe src={preview} className="w-full h-full rounded" title={`PDF Preview: ${file.name}`} />
            </div>
          )}

          {isDocx && (
            <div className="text-center py-12">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 max-w-md mx-auto">
                <div className="text-blue-600 text-lg font-semibold mb-2">Word Document</div>
                <div className="text-muted-foreground mb-4">
                  DOCX files cannot be previewed in the browser. Download the file to view its contents.
                </div>
                <Button onClick={handleDownload} className="bg-blue-600 hover:bg-blue-700">
                  <Download className="h-4 w-4 mr-2" />
                  Download to View
                </Button>
              </div>
            </div>
          )}

          {!isImage && !isText && !isPdf && !isDocx && (
            <div className="text-center py-8 text-muted-foreground">
              <p>Preview not available for this file type.</p>
              <p className="text-sm mt-2">Click download to view the file.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
