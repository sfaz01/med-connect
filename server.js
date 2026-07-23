const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3000;
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Pharmacy joins their own room to receive requests
    socket.on('join_pharmacy', (pharmacyId) => {
      socket.join(`pharmacy_${pharmacyId}`);
      console.log(`Socket ${socket.id} joined pharmacy_${pharmacyId}`);
    });

    // Customer joins their request room to receive responses
    socket.on('join_request', (requestId) => {
      socket.join(`request_${requestId}`);
      console.log(`Socket ${socket.id} joined request_${requestId}`);
    });
    
    // Chat threads
    socket.on('join_thread', (threadId) => {
      socket.join(`thread_${threadId}`);
      console.log(`Socket ${socket.id} joined thread_${threadId}`);
    });

    socket.on('new_request', (data) => {
      // Broadcast to all pharmacies
      io.emit('incoming_request', data);
      
      // Trigger mock bot responder for demo purposes
      setTimeout(() => {
        triggerMockResponders(data, io);
      }, 2000);
    });

    socket.on('pharmacy_response', (data) => {
      io.to(`request_${data.requestId}`).emit('new_response', data);
    });

    socket.on('send_message', (data) => {
      io.to(`thread_${data.threadId}`).emit('new_message', data);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  server.once('error', (err) => {
    console.error(err);
    process.exit(1);
  });

  server.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});

function triggerMockResponders(requestData, io) {
  const mockPharmacies = [
    { id: 'seed_pharmacy_1', name: 'Apollo Pharmacy', distance: 0.8, price: 25, status: 'AVAILABLE', rating: 4.8 },
    { id: 'seed_pharmacy_2', name: 'Wellness Forever', distance: 1.2, price: 22, status: 'AVAILABLE', rating: 4.6 },
    { id: 'seed_pharmacy_3', name: 'Care Pharmacy', distance: 0.5, price: null, status: 'OUT_OF_STOCK', rating: 4.2 },
  ];

  mockPharmacies.forEach((phar, index) => {
    setTimeout(() => {
      const response = {
        id: `resp_${Math.random().toString(36).substr(2, 9)}`,
        requestId: requestData.id,
        pharmacyId: phar.id,
        pharmacy: { storeName: phar.name, rating: phar.rating },
        status: phar.status,
        price: phar.price,
        distance: phar.distance,
        createdAt: new Date().toISOString()
      };
      
      io.to(`request_${requestData.id}`).emit('new_response', response);
    }, (index + 1) * 2000 + Math.random() * 1000);
  });
}
