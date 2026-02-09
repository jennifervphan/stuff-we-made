'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import { theme } from '@/lib/theme';
import { MemphisCard, MemphisTag, tagColors } from '@/lib/styled';

interface BlogPostProps {
  frontmatter: {
    title: string;
    description: string;
    date: string;
    author?: string;
    tags?: string[];
  };
  children: React.ReactNode;
}

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${theme.colors.black};
  font-weight: 700;
  margin-bottom: 2rem;
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.pink};
  }
`;

const ArticleHeader = styled.header`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.25rem;
  font-weight: 700;
  color: ${theme.colors.black};
  text-transform: uppercase;
  letter-spacing: -0.025em;
  margin-bottom: 1rem;
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: ${theme.colors.gray[500]};
  margin-bottom: 1rem;
`;

const TagList = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ContentCard = styled(MemphisCard)`
  padding: 2rem;
`;

export function BlogPost({ frontmatter, children }: BlogPostProps) {
  return (
    <article>
      <BackLink href="/blog">&larr; Back to all posts</BackLink>

      <ArticleHeader>
        <Title>{frontmatter.title}</Title>
        <Meta>
          <time dateTime={frontmatter.date}>
            {new Date(frontmatter.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          {frontmatter.author && <span>by {frontmatter.author}</span>}
        </Meta>
        {frontmatter.tags && frontmatter.tags.length > 0 && (
          <TagList>
            {frontmatter.tags.map((tag, index) => (
              <MemphisTag key={tag} bgColor={tagColors[index % tagColors.length]}>
                {tag}
              </MemphisTag>
            ))}
          </TagList>
        )}
      </ArticleHeader>

      <ContentCard>
        <div className="prose">{children}</div>
      </ContentCard>
    </article>
  );
}
