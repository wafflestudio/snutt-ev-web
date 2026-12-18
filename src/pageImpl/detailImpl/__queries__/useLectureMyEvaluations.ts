import { useQuery } from '@tanstack/react-query';

import { fetchMyCourseEvaluations } from '@/apis/ev';

export function useLectureMyEvaluations(id: number) {
  return useQuery(
    ['myLectureEvaluation', id] as const,
    async ({ queryKey: [, id] }) => fetchMyCourseEvaluations({ params: { id } }),
    { enabled: !isNaN(id), suspense: false, retryDelay: 2000, retry: 0 },
  );
}
