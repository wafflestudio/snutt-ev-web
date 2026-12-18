import { useQuery } from '@tanstack/react-query';

import { fetchLatestLectures } from '@/apis/ev';

export const latestLecturesQueryKey = (excludeEvaluated: boolean) => ['latestLectures', { excludeEvaluated }] as const;

export function useLatestLectures() {
  return useQuery(latestLecturesQueryKey(true), () => fetchLatestLectures({ query: { excludeEvaluated: true } }));
}
