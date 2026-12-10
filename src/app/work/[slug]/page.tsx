import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import {
  Meta,
  Schema,
  AvatarGroup,
  Button,
  Column,
  Flex,
  Heading,
  Media,
  Text,
  SmartLink,
  Row,
  Avatar,
  Line,
} from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { ScrollToHash, CustomMDX } from "@/components";
import { Metadata } from "next";
import { Projects } from "@/components/work/Projects";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}): Promise<Metadata> {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  const posts = getPosts(["src", "app", "work", "projects"]);
  let post = posts.find((post) => post.slug === slugPath);

  if (!post) return {};

  return Meta.generate({
    title: post.metadata.title,
    description: post.metadata.summary,
    baseURL: baseURL,
    image: post.metadata.image || `/api/og/generate?title=${post.metadata.title}`,
    path: `${work.path}/${post.slug}`,
  });
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string | string[] }>;
}) {
  const routeParams = await params;
  const slugPath = Array.isArray(routeParams.slug)
    ? routeParams.slug.join("/")
    : routeParams.slug || "";

  let post = getPosts(["src", "app", "work", "projects"]).find((post) => post.slug === slugPath);

  if (!post) {
    notFound();
  }

  const avatars =
    post.metadata.team?.map((person) => ({
      src: person.avatar,
    })) || [];

  return (
    <main className="sw-frame">
      <Column as="section" fillWidth horizontal="center" gap="l" paddingY="xl" paddingX="l">
        <Schema
          as="blogPosting"
          baseURL={baseURL}
          path={`${work.path}/${post.slug}`}
          title={post.metadata.title}
          description={post.metadata.summary}
          datePublished={post.metadata.publishedAt}
          dateModified={post.metadata.publishedAt}
          image={
            post.metadata.image || `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
          }
          author={{
            name: person.name,
            url: `${baseURL}${about.path}`,
            image: `${baseURL}${person.avatar}`,
          }}
        />
        <Column maxWidth="m" gap="16" horizontal="center" align="center" style={{ maxWidth: "60ch" }}>
          <Heading as="h1" variant="display-strong-m" style={{ textWrap: "balance" }}>
            {post.metadata.title}
          </Heading>
          <Row gap="12" vertical="center" wrap horizontal="center">
            <SmartLink href="/work">
              <Text variant="label-strong-s" style={{ color: "var(--sw-accent)" }}>
                ← Projects
              </Text>
            </SmartLink>
            <Text variant="body-default-xs" style={{ color: "var(--sw-rule)" }} aria-hidden="true">
              /
            </Text>
            <Text
              variant="label-default-s"
              style={{ color: "var(--sw-ink-subtle)", fontVariantNumeric: "tabular-nums" }}
            >
              {post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}
            </Text>
          </Row>
        </Column>
        <Row marginBottom="16" horizontal="center">
          <Row gap="16" vertical="center">
            {post.metadata.team && <AvatarGroup reverse avatars={avatars} size="s" />}
            <Text variant="label-default-m" style={{ color: "var(--sw-ink-muted)" }}>
              {post.metadata.team?.map((member, idx) => (
                <span key={idx}>
                  {idx > 0 && (
                    <Text as="span" onBackground="neutral-weak">
                      ,{" "}
                    </Text>
                  )}
                  <SmartLink href={member.linkedIn}>{member.name}</SmartLink>
                </span>
              ))}
            </Text>
          </Row>
        </Row>

        <article className="ed-article-shell">
          <CustomMDX source={post.content} />
        </article>
      </Column>

      <div className="sw-section-band" style={{ borderTop: "1px solid var(--sw-rule)" }}>
        <h2 className="sw-section-title">Related case studies</h2>
      </div>
      <Projects exclude={[post.slug]} range={[1, 2]} />
      <ScrollToHash />
    </main>
  );
}
