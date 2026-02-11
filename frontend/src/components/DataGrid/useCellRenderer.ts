import { useState, ChangeEvent } from 'react';
import { GridCellUpdate } from '@/types';

export const useCellRenderer = (onUpdate: (data: GridCellUpdate) => void) => {
    return (rowId: number, key: string, initialValue: string | number) => {
        const [localValue, setLocalValue] = useState<string | number>(initialValue);

        const handleCommit = () => {
            if (localValue !== initialValue) {
                onUpdate({ id: rowId, field: key, value: localValue } as GridCellUpdate);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                handleCommit()
            }
        };

        const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
            let value: string | number = e.target.value;
            if (typeof initialValue === 'number') {
                value = Number(value) || 0;
            }
            setLocalValue(value);
        };

        const handleSelect = (e: ChangeEvent<HTMLSelectElement>) => {
            let value: string = e.target.value;
            setLocalValue(value);

            if (initialValue !== value) {
                onUpdate({ id: rowId, field: key, value } as GridCellUpdate);
            }
        };

        return { localValue, handleChange, handleKeyDown, handleCommit, handleSelect };
    };
};
