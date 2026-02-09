'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import { theme } from '@/lib/theme';
import { MemphisCard, MemphisButton } from '@/lib/styled';

interface Post {
  slug: string;
  frontmatter: {
    title: string;
    description: string;
    date: string;
    author?: string;
  };
}

const HeroSection = styled.section`
  margin-bottom: 4rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  color: ${theme.colors.black};
  letter-spacing: -0.025em;
  margin-bottom: 1.5rem;
`;

const PinkText = styled.span`
  color: ${theme.colors.pink};
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${theme.colors.gray[600]};
  max-width: 32rem;
  margin-bottom: 2rem;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${theme.colors.black};
  text-transform: uppercase;
  letter-spacing: -0.025em;
`;

const Divider = styled.div`
  flex: 1;
  height: 3px;
  background: ${theme.colors.black};
`;

const ViewAllLink = styled(Link)`
  color: ${theme.colors.black};
  font-weight: 700;
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.pink};
  }
`;

const PostList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const CardContent = styled.div`
  padding: 1.5rem;
`;

const PostTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${theme.colors.black};
  margin-bottom: 0.5rem;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.pink};
  }
`;

const PostDescription = styled.p`
  color: ${theme.colors.gray[600]};
  margin-bottom: 1rem;
`;

const PostMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
  color: ${theme.colors.gray[500]};
`;

const EmptyCard = styled(MemphisCard)`
  padding: 3rem;
  text-align: center;
`;

const EmptyText = styled.p`
  color: ${theme.colors.gray[500]};
  font-size: 1.125rem;
`;

const StyledButton = styled(MemphisButton)`
  padding: 0.75rem 2rem;
`;

export function HomeContent({ posts }: { posts: Post[] }) {
  const displayPosts = posts.slice(0, 2);
  return (
    <div style={{ width: "56rem", margin: '0 auto', padding: '3rem 1.5rem' }}>
      <HeroSection>
        <Title>
          <PinkText>Welcome to SMW!</PinkText>
        </Title>
        <Subtitle>
          Discover tutorials, tips, and inspiration for your next creative project.
        </Subtitle>
        <StyledButton href="/blog">
          Explore
        </StyledButton>
      </HeroSection>

      <section>
        <SectionHeader>
          <SectionTitle>Recent Posts</SectionTitle>
          <Divider />
          <ViewAllLink href="/blog">View all &rarr;</ViewAllLink>
        </SectionHeader>

        {displayPosts.length === 0 ? (
          <EmptyCard>
            <EmptyText>No posts yet. Check back soon!</EmptyText>
          </EmptyCard>
        ) : (
          <PostList>
            {displayPosts.map((post) => (
              <div style={{ position: "sticky", zIndex: 0 }} key={post.slug}>
              <MemphisCard key={post.slug}>
                <CardContent>
                  <Link href={`/blog/${post.slug}`}>
                    <PostTitle>{post.frontmatter.title}</PostTitle>
                  </Link>
                  <PostDescription>{post.frontmatter.description}</PostDescription>
                  <PostMeta>
                    <time dateTime={post.frontmatter.date}>
                      {new Date(post.frontmatter.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </time>
                    {post.frontmatter.author && <span>by {post.frontmatter.author}</span>}
                  </PostMeta>
                </CardContent>
              </MemphisCard>
              </div>
            ))}
          </PostList>
        )}
      </section>
    </div>
  );
}
