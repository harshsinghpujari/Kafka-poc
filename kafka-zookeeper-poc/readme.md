### Kafka POC (Zookeeper Mode)

This project demonstrates a basic Kafka setup using Zookeeper and a Node.js producer-consumer POC.

## Architecture

Zookeeper manages Kafka cluster metadata.

Kafka Broker handles topics, partitions, and messages.

Node.js Producer sends messages to a topic.

Node.js Consumer reads messages from the topic.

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

