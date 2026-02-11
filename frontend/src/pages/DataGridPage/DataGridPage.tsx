import { DataGrid } from '@/components/DataGrid';
import { useGrdRowsInfiniteQuery } from '@/api/query';
import { useDataGridRowUpdates } from "./useDataGridRowUpdates"
import scss from "./styles.module.scss";

export const DataGridPage = () => {
    const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGrdRowsInfiniteQuery();
    const { handleUpdate } = useDataGridRowUpdates();

    const flatRows = data?.pages.flatMap(p => p.rows) ?? [];

    if (isLoading) {
        return (
            <div className={scss.overlay}>
                <div className={scss.spinner}></div>
            </div>
        );
    }

    return (
        <div className={scss.root}>
            <DataGrid
                rows={flatRows}
                onUpdate={handleUpdate}
                hasNextPage={!!hasNextPage}
                isFetchingNextPage={isFetchingNextPage}
                fetchNextPage={fetchNextPage}
            />
        </div>
    );
}
