import {useEffect} from "react";
import { useQueryClient } from '@tanstack/react-query';
import { updateGridRow } from '@/api/endpoints';
import { useSocketContext } from '@/context/socketContext';
import {GridCellUpdate} from "@/types";

export const useDataGridRowUpdates = () => {
    const queryClient = useQueryClient();
    const { socket } = useSocketContext();

    const updateRowInCache = ({ id, field, value }: GridCellUpdate) => {
        queryClient.setQueryData(['grid-rows'], old => old?.pages
            ? {
                ...old,
                pages: old.pages.map(page => ({
                    ...page,
                    rows: page.rows.map(r =>
                        r.id === id
                            ? { ...r, data: { ...r.data, [field]: value } }
                            : r
                    ),
                })),
            }
            : old
        );
    }

    const handleUpdate = async (update: GridCellUpdate) => {
        updateRowInCache(update);
        socket.emit('updateCell', update);
        console.log('Updated:', update);

        try {
            await updateGridRow(update);
        } catch {
            queryClient.invalidateQueries({ queryKey: ['grid-rows'] });
        }
    };

    useEffect(() => {
        const handler = (update: GridCellUpdate) => {
            return updateRowInCache(update);
        };

        socket.on('cellUpdated', handler);

        return () => {
            socket.off('cellUpdated', handler);
        };
    }, []);

    return {
        handleUpdate,
        updateRowInCache,
    };
};
