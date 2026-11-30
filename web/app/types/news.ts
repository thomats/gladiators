import type { NEWS_LIST_QUERY_RESULT, NEWS_POST_QUERY_RESULT } from './sanity.types'

export type NewsTeaserData = NEWS_LIST_QUERY_RESULT[number]
export type NewsPostData = NonNullable<NEWS_POST_QUERY_RESULT>
export type NewsCategory = NonNullable<NewsTeaserData['category']>
