import { useQuery } from '@tanstack/react-query';

import { fetchSemesterStatus } from '@/apis/ev';

export const semesterStatusQueryKey = ['semesterStatus'] as const;

export const useSemesterStatus = () =>
  useQuery(semesterStatusQueryKey, () => fetchSemesterStatus(), { staleTime: Infinity, suspense: false });
