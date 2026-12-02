import { Lock } from 'lucide-react';
import { Badge } from '@/registry/ui/badge';

/** Live examples for the Badge page. The code shown beside each is in the MDX. */

/** Badges in the corner of an empty gallery cell, where they are used. */
export function BadgeDemo() {
  return (
    <div className="relative aspect-[1.22] w-72 overflow-hidden rounded-cell bg-background-secondary">
      <div className="absolute top-4 left-4 flex items-center gap-x-1">
        <Badge>New</Badge>
        <Badge shape="icon">
          <Lock size={12} aria-hidden />
          <span className="sr-only">Locked</span>
        </Badge>
      </div>
    </div>
  );
}
