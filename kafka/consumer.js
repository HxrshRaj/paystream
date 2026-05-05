
const { Kafka } = require('kafkajs');
const kafka = new Kafka({ brokers:['kafka:9092']});
const consumer = kafka.consumer({ groupId:'calls' });

async function startConsumer(){
  await consumer.connect();
  await consumer.subscribe({topic:'calls'});

  await consumer.run({
    eachMessage: async ({message})=>{
      let retries = 0;
      const event = JSON.parse(message.value.toString());

      while(retries < 3){
        try{
          if(Math.random()<0.2) throw new Error("fail");
          console.log("processed", event);
          return;
        }catch(e){
          retries++;
        }
      }

      console.log("DLQ:", event);
    }
  });
}
module.exports={startConsumer};
