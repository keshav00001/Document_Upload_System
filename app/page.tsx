import { DocumentUpload } from "@/components/document-upload"

export default function Home() {
  return (
    <main className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Document Upload System</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Upload your documents with drag-and-drop functionality. Supports PDF, DOCX, TXT, PNG, and JPG files.
          </p>
        </div>
        <DocumentUpload />
      </div>
    </main>
  )
}
