import { useInfiniteQuery } from '@tanstack/react-query';

import { getTagEvaluations } from '@/apis/ev';
import { EvaluationTagKey } from '@/dto/evaluation';

export function useEvaluations(selectedTagKey?: EvaluationTagKey) {
  return useInfiniteQuery(
    ['tagEvaluations', selectedTagKey],
    ({ pageParam }) =>
      getTagEvaluations({
        params: { tag: selectedTagKey ?? 'RECENT' },
        query: { cursor: pageParam },
      }),
    {
      getNextPageParam: (lastPage) => {
        return lastPage.cursor ?? undefined;
      },
      enabled: selectedTagKey !== undefined,
      suspense: false,
      retryDelay: 2000,
      retry: 5,
    },
  );
}
