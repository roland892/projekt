import mqtt, { MqttClient } from 'mqtt';

const brokerUrl = process.env.NEXT_PUBLIC_HIVEMQ_BROKER_URL || '';
const username = process.env.NEXT_PUBLIC_HIVEMQ_USERNAME || '';
const password = process.env.NEXT_PUBLIC_HIVEMQ_PASSWORD || '';

let client: MqttClient | null = null;

export const connectToMqtt = (
  onMessage?: (topic: string, payload: string) => void,
  onConnect?: () => void,
  onError?: (err: Error) => void
): MqttClient | null => {
  // Prevent server-side initialization
  if (typeof window === 'undefined') {
    return null;
  }

  if (client && client.connected) {
    if (onConnect) onConnect();
    return client;
  }

  if (!brokerUrl) {
    const errorMsg = 'MQTT broker URL is missing in .env.local';
    console.error(errorMsg);
    if (onError) onError(new Error(errorMsg));
    return null;
  }

  try {
    // Connect using WebSocket
    client = mqtt.connect(brokerUrl, {
      username,
      password,
      protocol: 'wss',
      rejectUnauthorized: false,
    });

    client.on('connect', () => {
      console.log('Connected to HiveMQ Broker');
      if (onConnect) onConnect();
    });

    client.on('message', (topic, message) => {
      const payload = message.toString();
      console.log(`Received message on ${topic}:`, payload);
      if (onMessage) onMessage(topic, payload);
    });

    client.on('error', (err) => {
      console.error('MQTT Connection Error:', err);
      if (onError) onError(err);
    });
  } catch (err) {
    console.error('MQTT Setup Error:', err);
    if (onError && err instanceof Error) onError(err);
  }

  return client;
};

export const publishMessage = (topic: string, message: string) => {
  if (client && client.connected) {
    client.publish(topic, message, { qos: 1 }, (err) => {
      if (err) {
        console.error(`Publish error on ${topic}:`, err);
      } else {
        console.log(`Published to ${topic}: ${message}`);
      }
    });
  } else {
    console.error('Cannot publish, MQTT client is not connected');
  }
};

export const subscribeToTopic = (topic: string) => {
  if (client && client.connected) {
    client.subscribe(topic, (err) => {
      if (err) {
        console.error(`Subscription error on ${topic}:`, err);
      } else {
        console.log(`Subscribed to topic: ${topic}`);
      }
    });
  } else {
    console.error('Cannot subscribe, MQTT client is not connected');
  }
};
