# 📞 Paystream — Telecom Event Processing Engine

> Production-style distributed system simulating real-world telecom call workflows with retries, failure handling, and observability.

---

## 🚀 Why This Exists

Telecom + AI systems (like Superfone) must handle:

* Millions of concurrent call events
* Unpredictable failures (call drops, network issues)
* Real-time processing with reliability guarantees

This project simulates that **backend reality**, not just happy-path APIs.

---

## 🏗️ Architecture

```mermaid
graph TD
Client --> API[Node.js API Layer]
API --> KafkaProducer
KafkaProducer --> Kafka[(Kafka Topic: call-events)]
Kafka --> Consumer[Consumer Service]
Consumer --> Postgres[(DB Layer)]
Consumer --> DLQ[(Dead Letter Queue)]
Consumer --> Logs[Observability]
```

---

## 🔥 Core Capabilities

### ✅ Event-Driven Call Lifecycle

Simulates:

* CALL_STARTED
* CALL_IN_PROGRESS
* CALL_ENDED
* CALL_FAILED

---

### ✅ Failure Handling (Production Reality)

* Retries up to 3 times
* Failed events moved to **Dead Letter Queue (DLQ)**
* Ensures no silent data loss

---

### ✅ Observability (Critical in Telecom)

Every request logs:

* Request ID
* Latency
* Status
* Retry count

```json
{
  "requestId": "abc123",
  "event": "call_processed",
  "latency_ms": 142,
  "status": "success"
}
```

---

### ✅ High Concurrency Design

* Async Node.js APIs
* Kafka decouples ingestion from processing
* Stateless services for scaling

---

## 📊 API

```http
POST /call/start
POST /call/end
POST /call/failure
```

---

## ⚖️ Design Decisions

| Decision        | Reason                               |
| --------------- | ------------------------------------ |
| Kafka           | Handles high throughput + decoupling |
| DLQ             | Prevents data loss                   |
| Async APIs      | Efficient under heavy load           |
| Structured logs | Debugging in production              |

---

## 🚧 What Breaks in Production?

* Consumer crashes mid-processing
* Duplicate event delivery
* Kafka lag spikes
* DB write failures

This system is designed keeping these realities in mind.

---

## 📈 Scaling Strategy

* Scale Kafka consumers horizontally
* Partition-based parallel processing
* Stateless API autoscaling

---

## 🌍 Real-World Mapping

This mirrors how:

* Telecom calls → events
* AI agents process calls
* Failures retried
* Logs used to debug issues

---

## 👨‍💻 Author

Harsh Raj
Backend Systems | Distributed Systems | AI Infrastructure
