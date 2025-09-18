"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileIcon } from "@/components/file-icon"
import { FilePreview } from "@/components/file-preview"
import { Upload, X, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  id: string
  file: File
  status: "uploading" | "processing" | "completed" | "error"
  progress: number
  preview?: string
}

const ACCEPTED_FILE_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/plain": [".txt"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
}

const MAX_FILES = 5
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

export function DocumentUpload() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): string | null => {
    if (file.size > MAX_FILE_SIZE) {
      return `File "${file.name}" is too large. Maximum size is 10MB.`
    }

    const isValidType = Object.keys(ACCEPTED_FILE_TYPES).some(
      (type) => file.type === type || file.type.startsWith(type.split("/")[0]),
    )

    if (!isValidType) {
      return `File "${file.name}" is not a supported format. Please upload PDF, DOCX, TXT, PNG, or JPG files.`
    }

    return null
  }

  const processFile = async (file: File): Promise<UploadedFile> => {
    const id = Math.random().toString(36).substr(2, 9)
    let preview: string | undefined

    if (file.type.startsWith("image/")) {
      preview = URL.createObjectURL(file)
    } else if (file.type === "text/plain") {
      preview = await file.text()
    } else if (file.type === "application/pdf") {
      preview = URL.createObjectURL(file)
    } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      // For DOCX files, we'll create a preview placeholder with file info
      preview = "docx-preview"
    }

    const uploadedFile: UploadedFile = {
      id,
      file,
      status: "uploading",
      progress: 0,
      preview,
    }

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === id && f.progress < 100 ? { ...f, progress: Math.min(f.progress + Math.random() * 30, 100) } : f,
        ),
      )
    }, 200)

    // Simulate processing after upload
    setTimeout(() => {
      clearInterval(progressInterval)
      setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "processing", progress: 100 } : f)))

      // Complete processing
      setTimeout(() => {
        setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: "completed" } : f)))
      }, 1500)
    }, 2000)

    return uploadedFile
  }

  const handleFiles = useCallback(
    async (fileList: FileList) => {
      setError(null)
      const newFiles = Array.from(fileList)

      if (files.length + newFiles.length > MAX_FILES) {
        setError(`You can upload a maximum of ${MAX_FILES} files. Currently have ${files.length} files.`)
        return
      }

      for (const file of newFiles) {
        const validationError = validateFile(file)
        if (validationError) {
          setError(validationError)
          return
        }
      }

      const processedFiles = await Promise.all(newFiles.map((file) => processFile(file)))

      setFiles((prev) => [...prev, ...processedFiles])
    },
    [files.length],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        handleFiles(e.target.files)
      }
    },
    [handleFiles],
  )

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const fileToRemove = prev.find((f) => f.id === id)
      if (fileToRemove?.preview && fileToRemove.file.type.startsWith("image/")) {
        URL.revokeObjectURL(fileToRemove.preview)
      }
      return prev.filter((f) => f.id !== id)
    })
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Upload Area */}
      <Card
        className={cn(
          "border-2 border-dashed transition-colors duration-200 cursor-pointer",
          isDragOver ? "border-accent bg-accent/5" : "border-border hover:border-accent/50",
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={openFileDialog}
      >
        <div className="p-12 text-center">
          <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Drag and drop files here</h3>
          <p className="text-muted-foreground mb-4">or click to browse your files</p>
          <Button variant="outline" type="button">
            Choose Files
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            Supports PDF, DOCX, TXT, PNG, JPG • Max {MAX_FILES} files • 10MB per file
          </p>
        </div>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
        onChange={handleFileInput}
        className="hidden"
      />

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Uploaded Files ({files.length}/{MAX_FILES})
          </h3>
          <div className="grid gap-4">
            {files.map((uploadedFile) => (
              <Card key={uploadedFile.id} className="p-4">
                <div className="flex items-start gap-4">
                  <FileIcon fileName={uploadedFile.file.name} className="flex-shrink-0 mt-1" />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-foreground truncate">{uploadedFile.file.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(uploadedFile.id)}
                        className="text-muted-foreground hover:text-destructive flex-shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Status and Progress */}
                    <div className="mt-3 space-y-2">
                      {uploadedFile.status === "uploading" && (
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Uploading...</span>
                            <span className="text-muted-foreground">{Math.round(uploadedFile.progress)}%</span>
                          </div>
                          <Progress value={uploadedFile.progress} className="h-2" />
                        </div>
                      )}

                      {uploadedFile.status === "processing" && (
                        <div className="flex items-center gap-2 text-sm text-accent">
                          <div className="animate-spin h-3 w-3 border border-accent border-t-transparent rounded-full" />
                          Processing...
                        </div>
                      )}

                      {uploadedFile.status === "completed" && (
                        <div className="text-sm text-green-600 font-medium">✓ Upload completed</div>
                      )}

                      {uploadedFile.status === "error" && (
                        <div className="text-sm text-destructive font-medium">✗ Upload failed</div>
                      )}
                    </div>

                    {/* File Preview */}
                    {uploadedFile.preview && uploadedFile.status === "completed" && (
                      <FilePreview file={uploadedFile.file} preview={uploadedFile.preview} />
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
