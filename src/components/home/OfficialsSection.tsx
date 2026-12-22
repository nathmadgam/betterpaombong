import executive from '../../../content/government/departments/executive.json';
import { useTranslation } from '../../hooks/useTranslation';
import LinkList from '../ui/LinkList';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';

const base = '/government/departments';

const pages = [
  {
    label: 'Sangguniang Bayan',
    to: `${base}/legislative`,
    description: 'The councilors, presided over by the Vice Mayor.',
  },
  {
    label: 'Council committees',
    to: `${base}/sangguniang-bayan-committees`,
    description: 'Which councilor to approach about health, roads or schools.',
  },
  {
    label: 'Municipal offices and numbers',
    to: `${base}/municipal-offices`,
    description: 'Who heads each office, where it is and how to reach it.',
  },
  {
    label: 'Barangay officials',
    to: `${base}/barangays`,
    description: 'The captain, kagawad and SK officials of every barangay.',
  },
];

export default function OfficialsSection() {
  const { t } = useTranslation();

  return (
    <Section id="government">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionHeader
            title={t('governmentActivity.title')}
            description={t('governmentActivity.description')}
            className="mb-7 max-md:mb-5"
          />
          <dl className="space-y-5">
            {[
              ['Mayor', executive.MAYOR],
              ['Vice Mayor', executive.VICE_MAYOR],
            ].map(([role, name]) => (
              <div key={role}>
                <dt className="text-[15px] text-ed-ink-2">{role}</dt>
                <dd className="font-display text-2xl font-semibold leading-tight tracking-[-0.01em]">
                  {name}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <LinkList links={pages} />
      </div>
    </Section>
  );
}
