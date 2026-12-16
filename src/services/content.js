import { blogPosts, sessions, speakers, sponsors } from 'virtual:content'

const bySlug = (a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0)

export const blogPostsNewestFirst = [...blogPosts].sort((a, b) => b.timestamp - a.timestamp)
export const sessionsByDate = [...sessions].sort((a, b) => a.timestamp - b.timestamp)
export const sessionsBySlug = [...sessions].sort(bySlug)
export const speakersBySlug = [...speakers].sort(bySlug)
export const sponsorsBySlug = [...sponsors].sort(bySlug)

export const findBySlug = (list, slug) => list.find((item) => item.slug === slug)
