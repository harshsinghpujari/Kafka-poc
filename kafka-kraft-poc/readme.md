### Kafka POC (KRaft Mode)

This project demonstrates a modern Kafka setup without Zookeeper (KRaft mode) using Node.js producer-consumer POC.

## Architecture

Kafka brokers are self-managing (no Zookeeper needed).

Supports controller & broker roles in a single container.

Node.js Producer sends messages.

Node.js Consumer reads messages.

## How to Run
1) start docker services: 

```bash
docker compose up -d
```

2) Run Node.js producer

```bash
node producer.js
```

3) Run Node.js consumer

```bash
node consumer.js
```