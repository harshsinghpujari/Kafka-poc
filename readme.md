🚀 Kafka POC (Zookeeper/Kraft)

This repository contains a simple Kafka Proof-of-Concept using Node.js + KafkaJS and Docker.
There are two versions:

Kafka + Zookeeper (traditional mode)

Kafka in Kraft mode (no Zookeeper)


## To test
1) start kafka: 

```bash
docker compose up -d
```

2) check logs: 

```bash
docker logs -f kafka
```

3) Start Producer

```bash
node producer.js
```

4) Start Consumer

```bash
node consumer.js
```

📝 Notes

When using Kraft, topics may not auto-create unless producer runs first.

When using Zookeeper, auto topic creation is enabled by default.


✍🏻Author
```bash
Himanshu Singh
```