import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      className="prose prose-slate max-w-none dark:prose-invert"
      components={{
        h1: ({ ...props }) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
        h2: ({ ...props }) => <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />,
        h3: ({ ...props }) => <h3 className="text-xl font-bold mt-4 mb-2" {...props} />,
        p: ({ ...props }) => <p className="mb-4 leading-7" {...props} />,
        ul: ({ ...props }) => <ul className="list-disc pl-6 mb-4" {...props} />,
        ol: ({ ...props }) => <ol className="list-decimal pl-6 mb-4" {...props} />,
        li: ({ ...props }) => <li className="mb-1" {...props} />,
        code: ({ className, children, ...props }) => {
          const isInline = !className
          return isInline ? (
            <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
              {children}
            </code>
          ) : (
            <code
              className="block bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono"
              {...props}
            >
              {children}
            </code>
          )
        },
        pre: ({ children }) => <>{children}</>,
      }}
    >
      {content}
    </ReactMarkdown>
  )
}

