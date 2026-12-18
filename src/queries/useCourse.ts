import { useQuery } from '@tanstack/react-query';

import { fetchCourse } from '@/apis/ev';

export const courseQueryKey = (id: number) => ['course', id] as const;

/** 강의(course) 정보와 학기마다 개설된 강좌(lecture) 목록. 상세 화면 요약 · 강의평 작성 헤더가 함께 쓴다 */
export const useCourse = (id: number) =>
  useQuery(courseQueryKey(id), ({ queryKey: [, id] }) => fetchCourse({ params: { id } }), {
    enabled: !isNaN(id),
    suspense: false,
  });
