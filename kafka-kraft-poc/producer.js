const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  brokers: ['localhost:9092'],
  clientId: 'my-producer',
});

const producer = kafka.producer();
const topic = 'demo-topic'


const run = async () => {
  await producer.connect();
  console.log("Producer connected...");

  setInterval(async () => {
    const message = {
    value: "Hello kafka kraft mode from producer",
    time: new Date().toISOString() ,
    }

    await producer.send({
    messages: [{value: JSON.stringify(message)}],
    topic: topic,
    });
    console.log("Sent: ", message);
    
  }, 2000); 
}

run().catch(console.error)