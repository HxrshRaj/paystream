
const { Kafka } = require('kafkajs');
const kafka = new Kafka({ brokers:['kafka:9092']});
const producer = kafka.producer();

async function produce(topic, msg){
  await producer.connect();
  await producer.send({topic, messages:[{value:JSON.stringify(msg)}]});
}
module.exports={produce};
