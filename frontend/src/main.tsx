import ReactDOM from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from "@/api/queryClient";
import { SocketProvider } from '@/context/socketContext/SocketContext';
import App from './App.tsx';
import './styles/index.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
        <SocketProvider>
            <App />
        </SocketProvider>
    </QueryClientProvider>,
);
