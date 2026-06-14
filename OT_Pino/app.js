import express from 'express';
import pino from 'pino';

const transport = pino.transport({
  target: 'pino-opentelemetry-transport',
  options: {
    serviceName: 'pino-otel-demo',
    logLevel: 'info',
  },
});

const logger = pino(transport)

const PORT = parseInt(process.env.PORT || '8080');
const app = express();

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

app.get('/rolldice', (req, res) => {
  const result = getRandomNumber(1, 6);
  logger.info({ result }, 'Dado lanzado');
  res.send(result.toString());
});

app.listen(PORT, () => {
  logger.info(`Escuchando en el puerto http://localhost:${PORT}`);
});