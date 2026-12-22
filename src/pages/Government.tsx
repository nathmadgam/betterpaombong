import { useParams } from 'react-router';
import {
  governmentCategories,
  getCategorySubcategories,
  type CategoryIndex,
} from '../data/yamlLoader';
import CategoryDirectory from '../components/home/CategoryDirectory';
import CategoryPage from '../components/sections/CategoryPage';
import PageHeader from '../components/sections/PageHeader';
import PageList from '../components/sections/PageList';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import { useState, useEffect } from 'react';

// With a single category, /government lists its pages right away instead of
// showing one link to them.
const { categories } = governmentCategories;
const onlyCategory = categories.length === 1 ? categories[0] : undefined;

const Government: React.FC = () => {
  const { category } = useParams();
  const [categoryIndex, setCategoryIndex] = useState<CategoryIndex>({
    layout: 'list',
    pages: [],
  });
  const [loading, setLoading] = useState(false);

  const categoryData = category
    ? categories.find(c => c.slug === category)
    : onlyCategory;
  useEffect(() => {
    if (categoryData) {
      setLoading(true);
      getCategorySubcategories(categoryData.slug)
        .then(setCategoryIndex)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [categoryData]);

  if (!category) {
    const description = `Officials and offices of the local government of ${import.meta.env.VITE_GOVERNMENT_NAME}.`;
    return (
      <>
        <SEO
          title="Government"
          description={description}
          keywords="local government, officials, offices, departments"
        />
        <PageHeader title="Local government" description={description} />
        <Section>
          {onlyCategory ? (
            <PageList
              pages={categoryIndex.pages}
              layout={categoryIndex.layout}
              basePath={`/government/${onlyCategory.slug}`}
            />
          ) : (
            <CategoryDirectory categories={categories} basePath="/government" />
          )}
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
        basePath="/government"
      />
    </>
  );
};

export default Government;
