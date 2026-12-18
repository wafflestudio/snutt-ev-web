import { useQuery } from '@tanstack/react-query';

import { fetchLatestLectures } from '@/apis/ev';
import { GetLatestLecturesResult } from '@/apis/ev/types';
import { latestLecturesQueryKey } from '@/pageImpl/mainImpl/__queries__';
import { formatLatestLectureToYearSemester } from '@/utils/formatLatestLectureToYearSemester';

const select = (data: GetLatestLecturesResult) => {
  return formatLatestLectureToYearSemester(data);
};

export function useLatestLectures() {
  return useQuery(latestLecturesQueryKey(false), () => fetchLatestLectures({ query: {} }), { select });
}
