import { useEffect, RefObject, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

interface Options {
    rowsLength: number;
    fetchNextPage: () => Promise<unknown>;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    rootRef: RefObject<HTMLElement>;
}

export const useInfiniteVirtualizer = ({ rowsLength, fetchNextPage, hasNextPage, isFetchingNextPage, rootRef }: Options) => {
    const virtualizer = useVirtualizer({
        count: hasNextPage ? rowsLength + 1 : rowsLength,
        getScrollElement: () => rootRef.current,
        estimateSize: () => 36,
        overscan: 60,
    });

    const fetchingRef = useRef(false);

    useEffect(() => {
        const last = virtualizer.getVirtualItems()[virtualizer.getVirtualItems().length - 1];

        if (!last) {
            return
        }

        if (last.index >= rowsLength - 3 && hasNextPage && !isFetchingNextPage && !fetchingRef.current) {
            fetchingRef.current = true;
            fetchNextPage().finally(() => {
                fetchingRef.current = false;
            });
        }
    }, [virtualizer.getVirtualItems(), rowsLength, fetchNextPage, hasNextPage, isFetchingNextPage]);

    return virtualizer;
};
