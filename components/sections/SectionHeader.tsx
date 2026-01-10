import Link from 'next/link';
import { ArrowRight } from 'lucide-react'; // Or your preferred icon library
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  href?: string;
  className?: string;
}

export const SectionHeader = ({ title, href, className }: SectionHeaderProps) => {
  return (
    <div className={cn("flex items-center justify-between border-b border-gray-200 pb-4 mb-8", className)}>
      {/* Title with Serif Font and Shadow */}
      <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-foreground text-shadow-fixed">
        {title}
      </h2>

      {/* Optional Explore More Link */}
      {href && (
        <Link 
          href={href} 
          className="group flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Explore More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
};