import { io } from 'socket.io-client';

const URL = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';

export const socket = io(URL, {
  autoConnect: false,
});
