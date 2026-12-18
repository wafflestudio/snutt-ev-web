import { useInfiniteQuery } from '@tanstack/react-query';

import { searchCourses } from '@/apis/ev';

import { toSearchCoursesQuery } from '../searchTags';

export const useSearchResult = (selectedTagIDs: string[], textQuery?: string) => {
  return useInfiniteQuery(
    ['lectureSearch', textQuery, selectedTagIDs],
    ({ pageParam }) =>
      searchCourses({ query: { ...toSearchCoursesQuery(selectedTagIDs, textQuery), cursor: pageParam } }),
    { getNextPageParam: (lastPage) => (lastPage.last ? undefined : lastPage.cursor ?? undefined) },
  );
};
