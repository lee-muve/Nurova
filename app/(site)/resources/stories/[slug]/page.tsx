import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { StoryPage } from '@/components/resources/StoryPage';
import { getSingle } from '@/lib/content/queries';
import { slugify } from '@/lib/slug';
import { toPlainText } from '@/lib/content/rich-text';

/** The story whose address is `slug`, from the stories edited on the Stories & Impact page. */
async function findStory(slug: string) {
  const content = await getSingle('stories');
  const story = content.stories.items.find((s) => slugify(s.slug) === slug);
  return { content, story };
}

/** Builds the current stories ahead of time; stories added later in the dashboard render on first visit. */
export async function generateStaticParams() {
  const content = await getSingle('stories');
  return content.stories.items.map((s) => ({ slug: slugify(s.slug) })).filter((p) => p.slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { story } = await findStory((await params).slug);
  if (!story) return {};
  return { title: story.title.replace(/\s*\n\s*/g, ' '), description: toPlainText(story.body) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { content, story } = await findStory((await params).slug);
  if (!story) notFound();
  return <StoryPage content={content} story={story} />;
}
