import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

/** Markdown renderer. Raw HTML is not rendered, so stored content cannot inject scripts. */
export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn('prose-vx', className)}>
      <ReactMarkdown
        components={{
          a: ({ href, children: c }) =>
            href?.startsWith('/') ? (
              <Link to={href}>{c}</Link>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {c}
              </a>
            ),
          img: ({ src, alt }) => <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" decoding="async" className="rounded-lg" />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
