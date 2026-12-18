import { useQuery } from '@tanstack/react-query';

import { fetchCourseTags } from '@/apis/ev';

import { buildSearchTagGroups } from '../searchTags';

export const searchTagsQueryKey = ['courseTags'] as const;

export function useSearchTags() {
  return useQuery(searchTagsQueryKey, () => fetchCourseTags(), { select: buildSearchTagGroups });
}
