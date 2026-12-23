import tubes from '../../assets/bamboo-tubes.webp';
import { cn } from '../../lib/utils';

/**
 * Bamboo tubes tied in a row. One story says the town is named after them:
 * "bumbong" is the tube that nipa sap is gathered in. Made with an AI image
 * tool. Decoration only, so screen readers skip it.
 */
export default function BambooTubes({ className }: { className?: string }) {
  return (
    <img
      src={tubes}
      width={960}
      height={716}
      alt=""
      className={cn('block h-auto', className)}
    />
  );
}
