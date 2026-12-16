import { cn } from '@/lib/cn';

function ApartmentFacts({ className, facts, section }) {
  return (
    <span className={cn('flex flex-wrap', className)}>
      <span>
        {facts.section} {section}
      </span>
      <span>
        {facts.floor}{' '}
        <span className="underline decoration-dotted" title={facts.floorNote}>
          {facts.unknownValue}
        </span>
        <span className="sr-only"> {facts.floorNote}</span>
      </span>
      <span>
        {facts.status}{' '}
        <span className="underline decoration-dotted" title={facts.statusNote}>
          {facts.unknownValue}
        </span>
        <span className="sr-only"> {facts.statusNote}</span>
      </span>
    </span>
  );
}

export { ApartmentFacts };
