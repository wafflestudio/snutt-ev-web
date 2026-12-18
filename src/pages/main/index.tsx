import { fetchLatestLectures, getEvaluationTags } from '@/apis/ev';
import { MainImpl } from '@/pageImpl/mainImpl';
import { latestLecturesQueryKey } from '@/pageImpl/mainImpl/__queries__';
import { withGetServerSideProps } from '@/utils/withGetServersideProps';

export default function MainView() {
  return <MainImpl />;
}

export const getServerSideProps = withGetServerSideProps(
  async (context, { queryClient }) => {
    await Promise.all([
      queryClient.prefetchQuery(['mainTags'], () => getEvaluationTags({ context })),
      queryClient.prefetchQuery(latestLecturesQueryKey(true), () =>
        fetchLatestLectures({ context, query: { excludeEvaluated: true } }),
      ),
    ]);

    return { props: {} };
  },
  { emailVerification: 'verified' },
);
