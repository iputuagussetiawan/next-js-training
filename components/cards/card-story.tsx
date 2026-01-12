import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CardStoryProps {
  imageSrc: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorImage: string;
  date: string;
  category: string;
  href: string;
}

export const CardStory = ({
  imageSrc,
  title,
  excerpt,
  authorName,
  authorImage,
  date,
  category,
  href
}: CardStoryProps) => {
  return (
    <div className="group flex flex-col gap-4 max-w-100">
      {/* 1. Image Container */}
      <Link href={href} className="relative aspect-4/3 overflow-hidden rounded-xl">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-col gap-2">
        <Link href={href}>
          <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground hover:underline">
            {title}
          </h3>
        </Link>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {excerpt}
        </p>
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-border">
            <Image src={authorImage} alt={authorName} fill className="object-cover" />
          </div>
          <div className="flex flex-col">
             <span className="text-xs font-semibold text-foreground">{authorName}</span>
             <span className="text-[10px] text-muted-foreground">{date}</span>
          </div>
        </div>
        <span className="rounded-lg bg-secondary px-3 py-1 text-xs font-medium  border border-secondary text-primary">
          {category}
        </span>
      </div>
    </div>
  );
};