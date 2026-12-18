import { useRouter } from 'next/router';
import { useCallback } from 'react';

import { EvaluationTagDTO, EvaluationTagKey } from '@/dto/evaluation';

type RouterQuery = {
  tag?: string;
} & unknown;

/** v1 의 메인 태그 id. 예전 링크(`/main?tag=1`)로 들어와도 같은 태그를 보여 준다 */
const LEGACY_TAG_IDS: Record<string, EvaluationTagKey> = {
  '1': 'RECENT',
  '317': 'LIBERAL_EDUCATION',
  '2': 'RECOMMENDED',
  '3': 'WELL_TAUGHT',
  '4': 'SWEET',
  '5': 'HARD_BUT_WORTH',
};

export const useSelectTag = (tags: EvaluationTagDTO[]) => {
  const router = useRouter();

  const queryTag = (router.query as RouterQuery).tag;
  const selectedTagKey: EvaluationTagKey | undefined =
    (queryTag && (LEGACY_TAG_IDS[queryTag] ?? tags.find((tag) => tag.key === queryTag)?.key)) || tags[0]?.key;

  const setSelectedTagKey = useCallback(
    (tagKey: EvaluationTagKey) => {
      if (selectedTagKey === tagKey) return;
      const params = new URLSearchParams();
      params.set('tag', tagKey);
      const url = `${router.pathname}?${params}`;
      router.replace(url, undefined, { shallow: true });
    },
    [router, selectedTagKey],
  );

  const onClickTag = (tagKey: EvaluationTagKey) => {
    setSelectedTagKey(tagKey);
  };

  return { selectedTagKey, onClickTag };
};
