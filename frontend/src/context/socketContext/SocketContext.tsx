import React, { createContext, useContext } from 'react';
import io, { Socket } from 'socket.io-client';

const apiUrl = import.meta.env.VITE_API_URL;

type SocketContextType = {
    socket: Socket;
};

const SocketContext = createContext<SocketContextType | null>(null);

export const useSocketContext = () => {
    const ctx = useContext(SocketContext);

    if (!ctx) {
        throw new Error('useSocketContext must be used within SocketProvider')
    }

    return ctx;
};

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const socket = io(apiUrl, {
        transports: ['websocket'],
        autoConnect: false,
    });

    socket.on('connect', () => {
        console.log('WS connected', socket.id);
    });

    socket.on('disconnect', (reason) => {
        console.log('WS disconnected', reason);
    });

    socket.connect();

    return (
        <SocketContext.Provider value={{ socket }}>
            {children}
        </SocketContext.Provider>
    );
};
