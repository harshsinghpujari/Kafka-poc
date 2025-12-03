const { Kafka } = require('kafkajs');

const kafka = new Kafka ({
  clientId: 'my-consumer',
  brokers: ['localhost:9092']
});

const consumer = kafka.consumer({ groupId: 'demo-group' });

async function run() {
  await consumer.connect();
  console.log("Consumer connected");

  await consumer.subscribe({
    topic : 'demo-topic', 
    fromBeginning: true
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log("Received: ", message.value.toString());
    }
  });  
}

run().catch(console.error);