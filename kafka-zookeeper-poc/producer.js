const {Kafka} = require('kafkajs');

const kafka = new Kafka({
  brokers: ['localhost:9092'],
  clientId: 'my-first-producer-app',
})

const producer = kafka.producer()
const topic = 'test-topoic'

const run = async() => {
  await producer.connect()
  console.log('Producer connected.');

  const message = {
    value: 'Hello Kafka from Node.js !',
    timestamp: Date.now().toString(),
  }

  await producer.send({
    topic: topic,
    messages: [message],
  })
  console.log(`Message sent to topic ${topic}: ${message.value}`);

  await producer.disconnect();
  console.log('producer disconnected.');  
  
}

run().catch(console.error);