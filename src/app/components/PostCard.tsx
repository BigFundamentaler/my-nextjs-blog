import Link from 'next/link';
import { format, parseISO } from 'date-fns';

interface PostCardProps {
  id: string;
  title: string;
  date: string;
  excerpt?: string;
}

export default function PostCard({ id, title, date, excerpt }: PostCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          <Link 
            href={`/blog/${id}`}
            className="hover:text-blue-600 transition-colors duration-200"
          >
            {title}
          </Link>
        </h2>
        
        <time className="text-sm text-gray-500 mb-3 block">
          {format(parseISO(date), 'MMMM dd, yyyy')}
        </time>
        
        {excerpt && (
          <p className="text-gray-700 leading-relaxed mb-4">
            {excerpt}
          </p>
        )}
        
        <Link 
          href={`/blog/${id}`}
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          阅读更多
          <svg 
            className="w-4 h-4 ml-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}