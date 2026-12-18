import styled from '@emotion/styled';

import { SearchTag } from '../../searchTags';
import { TagItem } from './TagItem';

interface Props {
  tags?: SearchTag[];
  selectedTags: SearchTag[];
  onToggleTag: (tag: string) => void;
}

export const TagList = ({ tags, selectedTags, onToggleTag }: Props) => {
  return (
    <Wrapper>
      {tags?.map((it) => (
        <TagItem
          isSelected={selectedTags.some((s) => s.id === it.id)}
          key={it.id}
          onClick={() => onToggleTag(it.id)}
          text={it.name}
        />
      ))}
    </Wrapper>
  );
};

const Wrapper = styled.div`
  overflow-y: scroll;
  width: calc(100% - 120px);
`;
