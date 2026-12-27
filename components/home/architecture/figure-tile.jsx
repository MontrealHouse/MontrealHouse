import { CountUp } from '@/components/home/shared/count-up';
import { Icon } from '@/components/ui/icon/icon';
import { IconSize } from '@/components/ui/icon/icon-size';

function FigureTile({ tile, translate }) {
  return (
    <div className="flex h-full flex-col justify-between p-layout-12 lg:p-layout-18 xl:p-layout-24">
      <Icon name={tile.icon} size={IconSize.SIZE_22} />
      <div className="grid gap-layout-8">
        <p className="text-number whitespace-nowrap tabular-nums">
          {typeof tile.value === 'number' ? (
            <CountUp value={tile.value} />
          ) : (
            tile.value
          )}
        </p>
        <p className="text-functional">
          {translate(`mosaic.figures.${tile.key}`)}
        </p>
      </div>
    </div>
  );
}

export { FigureTile };
