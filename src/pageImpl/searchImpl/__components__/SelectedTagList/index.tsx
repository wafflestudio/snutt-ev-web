import styled from '@emotion/styled';

import { SearchTag } from '../../searchTags';
import { TagItem } from './TagItem';

interface Props {
  selectedTags: SearchTag[] | undefined;
  onDeleteTag: (tag: string) => void;
}

export const ActiveTagList = ({ selectedTags = [], onDeleteTag }: Props) => {
  if (selectedTags.length === 0) return null;

  return (
    <Wrapper>
      {selectedTags.map((it) => (
        <TagItem tag={it} key={it.id} onClick={() => onDeleteTag(it.id)} />
      ))}
    </Wrapper>
  );
};

const Wrapper = styled.div`
  overflow: scroll;
  display: flex;
  flex-direction: row;
  padding: 10px;
`;
