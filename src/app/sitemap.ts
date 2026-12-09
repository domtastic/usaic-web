import type { MetadataRoute } from 'next'
import { client } from '@/lib/sanity'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://usaiceclimbing.org'

  // Static pages
  const staticPages = [
    '',
    '/team',
    '/team/youth',
    '/team/disciplines',
    '/team/resources',
    '/events',
    '/events/drytooling-cup-2027',
    '/results',
    '/news',
    '/about',
    '/about/nonprofit-status',
    '/about/rules-policies',
    '/about/rules-policies/event-media-waiver',
    '/about/rules-policies/code-of-conduct',
    '/donate',
    '/contact',
    '/get-started/learn',
    '/get-started/gyms',
    '/get-started/what-is-drytooling',
    '/get-started/gym-involvement',
    '/get-started/indoor-guidelines',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Dynamic athlete pages (archived athletes redirect, so leave them out)
  const athletes: { slug: { current: string } }[] = await client.fetch(
    `*[_type == "athlete" && count(coalesce(teams, [])) > 0]{ slug }`
  )
  const athletePages = athletes.map((athlete) => ({
    url: `${baseUrl}/team/${athlete.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Dynamic news articles
  const articles: { slug: { current: string }; publishedAt?: string }[] = await client.fetch(
    `*[_type == "article"]{ slug, publishedAt }`
  )
  const articlePages = articles.map((article) => ({
    url: `${baseUrl}/news/${article.slug.current}`,
    lastModified: article.publishedAt ? new Date(article.publishedAt) : new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...athletePages, ...articlePages]
}
