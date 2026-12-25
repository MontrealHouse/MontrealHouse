import { AllNewsStep } from './all-news-step';
import { NeighbourStep } from './neighbour-step';

function NewsNeighbours({ labels, neighbours }) {
  return (
    <nav
      aria-label={labels.more}
      className="site-container grid md:grid-cols-2"
    >
      {neighbours.older ? (
        <NeighbourStep
          isOlder
          label={labels.previous}
          news={neighbours.older}
        />
      ) : (
        <AllNewsStep label={labels.all} />
      )}
      {neighbours.newer ? (
        <NeighbourStep label={labels.next} news={neighbours.newer} />
      ) : (
        <AllNewsStep label={labels.all} />
      )}
    </nav>
  );
}

export { NewsNeighbours };
