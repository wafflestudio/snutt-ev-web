import { fetchCourseTags } from '@/apis/ev';
import { SearchImpl } from '@/pageImpl/searchImpl';
import { searchTagsQueryKey } from '@/pageImpl/searchImpl/__queries__';
import { withGetServerSideProps } from '@/utils/withGetServersideProps';

export default function SearchView() {
  return <SearchImpl />;
}

export const getServerSideProps = withGetServerSideProps(
  async (context, { queryClient }) => {
    await Promise.all([queryClient.prefetchQuery(searchTagsQueryKey, () => fetchCourseTags({ context }))]);

    return { props: {} };
  },
  { emailVerification: 'verified' },
);
