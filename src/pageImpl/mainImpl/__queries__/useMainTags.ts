import { useQuery } from '@tanstack/react-query';

import { getEvaluationTags } from '@/apis/ev';

export const useMainTags = () => {
  return useQuery(['mainTags'], () => getEvaluationTags());
};
