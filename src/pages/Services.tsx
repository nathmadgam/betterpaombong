import { useParams } from 'react-router';
import {
  serviceCategories,
  getCategorySubcategories,
  type CategoryIndex,
} from '../data/yamlLoader';
import CategoryDirectory from '../components/home/CategoryDirectory';
import CategoryPage from '../components/sections/CategoryPage';
import PageHeader from '../components/sections/PageHeader';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import { useState, useEffect } from 'react';

const Services: React.FC = () => {
  const { category } = useParams();
  const [categoryIndex, setCategoryIndex] = useState<CategoryIndex>({
    layout: 'list',
    pages: [],
  });
  const [loading, setLoading] = useState(false);

  const getCategory = () => {
    return serviceCategories.categories.find(c => c.slug === category);
  };

  const categoryData = getCategory();
  useEffect(() => {
    if (category && categoryData) {
      setLoading(true);
      getCategorySubcategories(category)
        .then(setCategoryIndex)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [category, categoryData]);

  if (!category) {
    const description = `Services of the municipal government of ${import.meta.env.VITE_GOVERNMENT_NAME}, by topic: what to bring, what it costs and which office to go to.`;
    return (
      <>
        <SEO
          title="Services"
          description={description}
          keywords="government services, public services, local government, civic services"
        />
        <PageHeader title="Services" description={description} />
        <Section>
          <CategoryDirectory
            categories={serviceCategories.categories}
            basePath="/services"
          />
        </Section>
      </>
    );
  }
  return (
    <>
      {categoryData && (
        <SEO
          title={categoryData.category}
          description={categoryData.description}
          keywords={`${categoryData.category}, government services, public services, local government`}
        />
      )}
      <CategoryPage
        category={categoryData}
        index={categoryIndex}
        loading={loading}
        basePath="/services"
      />
    </>
  );
};

export default Services;
