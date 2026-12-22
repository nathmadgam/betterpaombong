import type { ReactNode } from 'react';
import Breadcrumbs from '../ui/Breadcrumbs';
import Container from '../ui/Container';
import { Heading } from '../ui/Heading';
import { Text } from '../ui/Text';

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}

/** The tinted band that opens a page: where you are, its title and summary. */
export default function PageHeader({
  title,
  description,
  breadcrumbs,
  children,
}: PageHeaderProps) {
  return (
    <section className="border-b border-ed-rule bg-ed-paper-2 py-10 md:py-14">
      <Container>
        <Breadcrumbs className="mb-8 print:hidden" items={breadcrumbs} />
        <div className="max-w-[850px]">
          <Heading>{title}</Heading>
          {description && (
            <Text size="lg" className="mb-0">
              {description}
            </Text>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
