import { useMemo, useRef } from 'react';
import { useReactTable, getCoreRowModel, ColumnDef, flexRender } from '@tanstack/react-table';
import { GridCellUpdate } from '@/types';
import { useCellRenderer } from './useCellRenderer';
import { useInfiniteVirtualizer } from './useInfiniteVirtualizer';
import scss from './styles.module.scss';

type Row = { id: number; data: Record<string, string | number> };

interface Props {
    rows: Row[];
    onUpdate: (data: GridCellUpdate) => void;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

export const DataGrid = ({ rows, onUpdate, hasNextPage, isFetchingNextPage, fetchNextPage }: Props) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const renderCell = useCellRenderer(onUpdate);

    const columns = useMemo<ColumnDef<Row>[]>(() => {
        if (!rows.length) return [];
        return Object.keys(rows[0].data).map(key => ({
            accessorKey: `data.${key}`,
            header: key,
            cell: ({ row, getValue }) => {
                const initialValue = getValue();
                const { localValue, handleChange, handleSelect, handleKeyDown, handleCommit } = renderCell(row.original.id, key, initialValue);

                if (typeof initialValue === 'number') {
                    return <input type="number" value={localValue} onChange={handleChange} onBlur={handleCommit} onKeyDown={handleKeyDown} />;
                }

                if (['Option1', 'Option2', 'Option3'].includes(initialValue)) {
                    return (
                        <select value={localValue} onChange={handleSelect}>
                            <option>Option1</option>
                            <option>Option2</option>
                            <option>Option3</option>
                        </select>
                    );
                }

                return <input type="text" value={localValue} onChange={handleChange} onBlur={handleCommit} onKeyDown={handleKeyDown} />;
            },
        }));
    }, [rows, renderCell]);

    const table = useReactTable({ data: rows, columns, getCoreRowModel: getCoreRowModel() });
    const { rows: tableRows } = table.getRowModel();

    const virtualizer = useInfiniteVirtualizer({ rowsLength: tableRows.length, fetchNextPage, hasNextPage, isFetchingNextPage, rootRef });
    const virtualItems = virtualizer.getVirtualItems();
    const totalSize = virtualizer.getTotalSize();

    return (
        <div ref={rootRef} className={scss.root}>
            <table className={scss.table}>
                <thead className={scss.tableHeader}>
                {table.getHeaderGroups().map(hg => (
                    <tr key={hg.id} className={scss.tableHeaderRow}>
                        {hg.headers.map(header => (
                            <th key={header.id} className={scss.tableHeaderCell} style={{ width: header.getSize() }}>
                                {flexRender(header.column.columnDef.header, header.getContext())}
                            </th>
                        ))}
                    </tr>
                ))}
                </thead>
                <tbody className={scss.tableMain} style={{ height: `${totalSize}px` }}>
                {virtualItems.map(virtual => {
                    if (virtual.index >= tableRows.length) {
                        return (
                            <tr key="loader" className={scss.tableRow} style={{ transform: `translateY(${virtual.start}px)`, height: `${virtual.size}px` }}>
                                <td className={scss.tableCell} colSpan={columns.length}>Loading...</td>
                            </tr>
                        );
                    }
                    const row = tableRows[virtual.index];
                    return (
                        <tr key={row.id} className={scss.tableRow} style={{ transform: `translateY(${virtual.start}px)`, height: `${virtual.size}px` }}>
                            {row.getVisibleCells().map(cell => (
                                <td key={cell.id} className={scss.tableCell} style={{ width: cell.column.getSize() }}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    );
                })}
                </tbody>
            </table>
        </div>
    );
};
