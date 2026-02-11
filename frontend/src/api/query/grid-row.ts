import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchGridRows } from '../endpoints';

export const useGrdRowsInfiniteQuery = () => {
    return useInfiniteQuery({
        queryKey: ['grid-rows'],
        queryFn: ({ pageParam = 1 }) => fetchGridRows(pageParam),
        getNextPageParam: (lastPage, allPages) => {
            const loaded = allPages.reduce((acc, p) => acc + p.rows.length, 0);
            return loaded < lastPage.total ? allPages.length + 1 : undefined;
        },
        initialPageParam: 1,
    });
};
