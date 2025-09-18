# Document Upload System

A modern, responsive document upload interface built with Next.js and React. Features drag-and-drop functionality, file previews, processing status indicators, and comprehensive file validation.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono

## ✨ Features

### Core Functionality
- **Drag & Drop Upload**: Intuitive drag-and-drop interface with visual feedback
- **File Browser**: Click to browse and select files from your device
- **File Type Validation**: Supports PDF, DOCX, TXT, PNG, and JPG files
- **File Size Limits**: Maximum 10MB per file, up to 5 files total
- **Upload Progress**: Real-time progress indicators during file upload
- **Processing Status**: Mock processing simulation with visual feedback

### Enhanced Features
- **File Icons**: Type-specific icons for different file formats
- **Remove Files**: Easy file removal with confirmation
- **File Previews**: 
  - Image files: Thumbnail previews
  - Text files: Content preview (first 500 characters)
- **Error Handling**: Comprehensive validation with user-friendly error messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode Support**: Automatic theme switching

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd document-upload-system
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 🏗️ Project Structure

\`\`\`
├── app/
│   ├── globals.css          # Global styles and design tokens
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main page component
├── components/
│   ├── ui/                  # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── alert.tsx
│   │   └── progress.tsx
│   ├── document-upload.tsx  # Main upload component
│   ├── file-icon.tsx        # File type icons
│   └── file-preview.tsx     # File preview component
└── lib/
    └── utils.ts             # Utility functions
\`\`\`

## 🎨 Design Decisions

### Color System
- **Primary**: Dark gray (#1f2937) for professional appearance
- **Accent**: Purple (#8b5cf6) for interactive elements and highlights
- **Neutrals**: White, light gray, and muted tones for backgrounds
- **Semantic tokens**: Consistent theming using CSS custom properties

### User Experience
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Visual Feedback**: Clear states for drag-over, uploading, processing, and completion
- **Error Prevention**: Client-side validation prevents invalid uploads
- **Accessibility**: Keyboard navigation, screen reader support, and proper ARIA labels

### Technical Architecture
- **Component Composition**: Modular components for maintainability
- **Type Safety**: Full TypeScript coverage for reliability
- **Performance**: Optimized file handling and preview generation
- **State Management**: React hooks for local state management

## 🔧 Configuration

### File Type Support
Currently supports:
- **Documents**: PDF (.pdf), Word (.docx), Text (.txt)
- **Images**: PNG (.png), JPEG (.jpg, .jpeg)

To add more file types, update the `ACCEPTED_FILE_TYPES` object in `components/document-upload.tsx`.

### Upload Limits
- **Maximum files**: 5 files per session
- **File size limit**: 10MB per file

Modify `MAX_FILES` and `MAX_FILE_SIZE` constants to adjust limits.

## 🚀 Deployment

This project is ready for deployment on:
- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your Git repository
- **Docker**: Dockerfile included for containerization

## 🤝 Contributing

