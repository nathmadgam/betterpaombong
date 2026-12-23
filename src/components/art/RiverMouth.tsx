import large from '../../assets/river-mouth-2880.webp';
import small from '../../assets/river-mouth-1000.webp';
import medium from '../../assets/river-mouth-1600.webp';
import { cn } from '../../lib/utils';

/**
 * A river mouth like those of Paombong: nipa palms and vinegar jars, a house
 * on stilts, a bangka, fishponds and salt. Made with an AI image tool, and it
 * shows no real place. Its sky fades into the band above. Decoration only, so
 * screen readers skip it.
 */
export default function RiverMouth({ className }: { className?: string }) {
  return (
    <img
      src={medium}
      srcSet={`${small} 1000w, ${medium} 1600w, ${large} 2880w`}
      // On phones the picture is wider than the screen and cropped
      sizes="(max-width: 767px) 840px, 100vw"
      width={2880}
      height={890}
      alt=""
      fetchPriority="high"
      className={cn(
        'block w-full object-cover [mask-image:linear-gradient(to_bottom,transparent,black_24%)]',
        className
      )}
    />
  );
}
