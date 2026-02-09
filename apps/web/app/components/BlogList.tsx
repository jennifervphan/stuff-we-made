'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import { theme } from '@/lib/theme';
import { MemphisCard, MemphisTag, tagColors } from '@/lib/styled';

interface Post {
  slug: string;
  frontmatter: {
    title: string;
    description: string;
    date: string;
    author?: string;
    tags?: string[];
    image?: string;
  };
}

const FeaturedCard = styled.div`
  display: flex;
  width: 100%;
  height: 50vh;
  border: 3px solid ${theme.colors.black};
  overflow: hidden;
`;

const FeaturedImage = styled.div`
  width: 70%;
  height: 100%;
  background: ${theme.colors.lavender};
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 3px solid ${theme.colors.black};
`;

const FeaturedImagePlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const FeaturedContent = styled.div`
  width: 30%;
  padding: 2rem;
  background: ${theme.colors.mint};
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const FeaturedLabel = styled.span`
  display: inline-block;
  background: ${theme.colors.black};
  color: ${theme.colors.cream};
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 1rem;
  align-self: flex-start;
`;

const FeaturedTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${theme.colors.black};
  margin-bottom: 0.75rem;
  transition: color 0.2s;

  &:hover {
    color: ${theme.colors.pink};
  }
`;

const FeaturedDescription = styled.p`
  color: ${theme.colors.black};
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const FeaturedMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
  color: ${theme.colors.gray[600]};
`;

const FeaturedTagList = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const PostList = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
  margin-top: -3px;
`;

const RegularCard = styled.div`
  width: 50%;
  height: 50vh;
  border: 3px solid ${theme.colors.black};
  display: flex;
  flex-direction: column;

  /* Handle horizontal border collapse */
  &:nth-of-type(2n) {
    margin-left: -3px;
    width: calc(50% + 3px);
  }

  /* Handle vertical border collapse for rows after the first */
  &:nth-of-type(n + 3) {
    margin-top: -3px;
  }
`;

const CardImage = styled.div`
  flex: 1;
  background: ${theme.colors.turquoise};
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 3px solid ${theme.colors.black};
`;

const CardImagePlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CardContent = styled.div`
  padding: 1.5rem;
  background: white;
  flex-shrink: 0;
`;

const PostTitle = styled.h2`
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
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
  color: ${theme.colors.gray[500]};
`;

const TagList = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
`;

const EmptyCard = styled(MemphisCard)`
  padding: 3rem;
  text-align: center;
`;

const EmptyText = styled.p`
  color: ${theme.colors.gray[500]};
  font-size: 1.125rem;
`;


function EmptyState() {
  return <EmptyCard>
    <EmptyText>No posts yet. Check back soon!</EmptyText>
  </EmptyCard>
}

export function BlogList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <EmptyState />;
  }

  const [latestPost, ...otherPosts] = posts;

  return (
    <div style={{ marginTop: "-3px" }}>
      <FeaturedCard>
        <FeaturedImage>
          {latestPost.frontmatter.image ? (
            <img
              src={latestPost.frontmatter.image}
              alt={latestPost.frontmatter.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <FeaturedImagePlaceholder>
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke={theme.colors.black}
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </FeaturedImagePlaceholder>
          )}
        </FeaturedImage>
        <FeaturedContent>
          <FeaturedLabel>Latest Post</FeaturedLabel>
          <Link href={`/blog/${latestPost.slug}`}>
            <FeaturedTitle>{latestPost.frontmatter.title}</FeaturedTitle>
          </Link>
          <FeaturedDescription>{latestPost.frontmatter.description}</FeaturedDescription>
          <FeaturedMeta>
            <time dateTime={latestPost.frontmatter.date}>
              {new Date(latestPost.frontmatter.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            {latestPost.frontmatter.author && <span>by {latestPost.frontmatter.author}</span>}
          </FeaturedMeta>
          {latestPost.frontmatter.tags && latestPost.frontmatter.tags.length > 0 && (
            <FeaturedTagList>
              {latestPost.frontmatter.tags.map((tag, index) => (
                <MemphisTag key={tag} bgColor={tagColors[index % tagColors.length]}>
                  {tag}
                </MemphisTag>
              ))}
            </FeaturedTagList>
          )}
        </FeaturedContent>
      </FeaturedCard>

      {otherPosts.length > 0 && (
        <PostList>
          {otherPosts.map((post) => (
            <RegularCard key={post.slug}>
              <CardImage>
                {post.frontmatter.image ? (
                  <img
                    src={post.frontmatter.image}
                    alt={post.frontmatter.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <CardImagePlaceholder>
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={theme.colors.black}
                      strokeWidth="1.5"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </CardImagePlaceholder>
                )}
              </CardImage>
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
                  {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
                    <TagList>
                      {post.frontmatter.tags.map((tag, index) => (
                        <MemphisTag key={tag} bgColor={tagColors[index % tagColors.length]}>
                          {tag}
                        </MemphisTag>
                      ))}
                    </TagList>
                  )}
                </PostMeta>
              </CardContent>
            </RegularCard>
          ))}
        </PostList>
      )}
    </div>
  );
}
