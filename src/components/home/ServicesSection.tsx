import { useTranslation } from '../../hooks/useTranslation';
import { serviceCategories } from '../../data/yamlLoader';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import CategoryDirectory from './CategoryDirectory';

export default function ServicesSection() {
  const { t } = useTranslation();

  return (
    <Section>
      <SectionHeader
        title={t('services.title')}
        description={t('services.description')}
      />
      <CategoryDirectory
        categories={serviceCategories.categories}
        basePath="/services"
      />
    </Section>
  );
}
