const apiUrl = import.meta.env.VITE_API_URL;

export const fetchGridRows = async (page: number, limit = 100) => {
    const res = await fetch(`${apiUrl}/grid-rows?page=${page}&limit=${limit}`);
    if (!res.ok) {
        throw new Error('Fetch grid row failed')
    }
    return res.json();
};

export const updateGridRow = async (update: {
    id: number;
    field: string;
    value: string;
}) => {
    const res = await fetch(`${apiUrl}/grid-rows/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(update),
    });

    if (!res.ok) {
        throw new Error('Grid row update failed')
    }
};
