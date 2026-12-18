import styled from '@emotion/styled';

import SvgStarSmallEmpty from '@/components/atoms/Icons/SvgStarSmallEmpty';
import SvgStarSmallFilled from '@/components/atoms/Icons/SvgStarSmallFilled';
import { Detail, Subheading02, Title01 } from '@/components/atoms/Typography';
import { CourseDetailDTO } from '@/dto/course';
import { CourseEvaluationSummaryDTO } from '@/dto/evaluation';
import { getLatestLecture } from '@/utils/courseLectures';

interface Props {
  courseData?: CourseDetailDTO;
  summaryData?: CourseEvaluationSummaryDTO;
  count?: number;
  isEmpty?: boolean;
}

export const LectureEvaluationSummary = ({ courseData, summaryData, count, isEmpty }: Props) => {
  const latestLecture = courseData && getLatestLecture(courseData.lectures);

  return (
    <ReviewSummary>
      <ReviewSummaryLeft>
        <Title01>{courseData?.course.title}</Title01>
        <InstructorName>
          {courseData?.course.instructor} / {latestLecture?.credit}학점 ({latestLecture?.classification})
        </InstructorName>
      </ReviewSummaryLeft>
      <ReviewSummaryRight>
        <ReviewScore>
          {isEmpty ? <SvgStarSmallEmpty height={19} width={19} /> : <SvgStarSmallFilled height={19} width={19} />}
          <Title01 style={{ marginLeft: 6, marginTop: 0 }}>{summaryData?.avgRating?.toFixed(1)}</Title01>
        </ReviewScore>
        <ReviewCount>{count}개의 강의평</ReviewCount>
      </ReviewSummaryRight>
    </ReviewSummary>
  );
};

const ReviewSummary = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;

  padding: 10px 0 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.divider};
`;

const ReviewSummaryLeft = styled.div`
  display: flex;
  flex-direction: column;
  margin-right: 10px;
`;

const InstructorName = styled(Subheading02)`
  margin-top: 3px;
  color: rgb(119, 119, 119);
`;

const ReviewSummaryRight = styled.div`
  display: flex;
  flex-direction: column;
`;

const ReviewScore = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-content: center;
`;

const ReviewCount = styled(Detail)`
  margin-top: 3px;
  color: rgb(102, 102, 102);
  white-space: nowrap;
`;
