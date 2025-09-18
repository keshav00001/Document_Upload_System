"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff, Maximize2 } from "lucide-react"
import { useState } from "react"
import { FilePreviewModal } from "./file-preview-modal"

interface FilePreviewProps {
  file: File
  preview: string
}

export function FilePreview({ file, preview }: FilePreviewProps) {
  const [showPreview, setShowPreview] = useState(false)
  const [showModal, setShowModal] = useState(false)

  if (!preview) return null

  const isImage = file.type.startsWith("image/")
  const isText = file.type === "text/plain"
  const isPdf = file.type === "application/pdf"
  const isDocx = file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"

  if (!isImage && !isText && !isPdf && !isDocx) return null

  return (
    <div className="mt-3">
      <div className="flex gap-2 mb-2">
        <Button variant="outline" size="sm" onClick={() => setShowPreview(!showPreview)}>
          {showPreview ? (
            <>
              <EyeOff className="h-3 w-3 mr-1" />
              Hide Preview
            </>
          ) : (
            <>
              <Eye className="h-3 w-3 mr-1" />
              Show Preview
            </>
          )}
        </Button>

        <Button variant="outline" size="sm" onClick={() => setShowModal(true)}>
          <Maximize2 className="h-3 w-3 mr-1" />
          Full Preview
        </Button>
      </div>

      {showPreview && (
        <Card className="p-3 bg-muted/30">
          {isImage && (
            <div className="max-w-xs cursor-pointer" onClick={() => setShowModal(true)}>
              <img
                src={preview || "/placeholder.svg"}
                alt={file.name}
                className="max-w-full h-auto rounded border hover:opacity-80 transition-opacity"
                style={{ maxHeight: "200px" }}
              />
              <p className="text-xs text-muted-foreground mt-1 text-center">Click to view full size</p>
            </div>
          )}

          {isText && (
            <div className="max-h-32 overflow-y-auto cursor-pointer" onClick={() => setShowModal(true)}>
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono hover:text-foreground transition-colors">
                {preview.length > 500 ? `${preview.substring(0, 500)}...` : preview}
              </pre>
              {preview.length > 500 && <p className="text-xs text-muted-foreground mt-1">Click to view full content</p>}
            </div>
          )}

          {isPdf && (
            <div className="cursor-pointer" onClick={() => setShowModal(true)}>
              <div className="bg-red-50 border border-red-200 rounded p-4 text-center hover:bg-red-100 transition-colors">
                <div className="text-red-600 font-semibold text-sm mb-1">PDF Document</div>
                <div className="text-xs text-muted-foreground">Click to view in full screen</div>
              </div>
            </div>
          )}

          {isDocx && (
            <div className="cursor-pointer" onClick={() => setShowModal(true)}>
              <div className="bg-blue-50 border border-blue-200 rounded p-4 text-center hover:bg-blue-100 transition-colors">
                <div className="text-blue-600 font-semibold text-sm mb-1">Word Document</div>
                <div className="text-xs text-muted-foreground">Click to download and view</div>
              </div>
            </div>
          )}
        </Card>
      )}

      <FilePreviewModal file={file} preview={preview} isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}
