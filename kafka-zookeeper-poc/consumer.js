const {Kafka} = require('kafkajs')

const kafka = new Kafka({
  brokers: ['localhost:9092'],
  clientId: 'my-first-consumer-app',
})

const consumer = kafka.consumer({
  groupId: 'test-group-reader'
})

const topic = 'test-topic'

const run = async() => {
  await consumer.connect()
  console.log('Consumer connected.');

  await consumer.subscribe({
    topic: topic,
    fromBeginning: true
  })
  console.log(`Subscribed to topic ${topic}. Waiting for messages...`);

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log('--- Message Received ---')
      console.log({
        Topic: topic,
        Partition: partition,
        Offset: message.offset,
        Value: message.value.toString(),
        Timestamp: new Date(parseInt(message.timestamp)).toISOString(),
      })
      console.log('------------------------')
      // NOTE: KafkaJS handles committing the offset automatically 
    },
  })
}
run().catch(console.error)