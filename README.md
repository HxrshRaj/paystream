# 📞 Paystream — Telecom Event Processing Engine

> A high-throughput, event-driven backend system designed to simulate real-world telecom workflows including call routing, failures, retries, and observability at scale.

---

##  Problem

Modern communication systems (calls, WhatsApp, CRM workflows) must handle:

* Millions of concurrent events
* Unpredictable failures (call drops, network issues)
* Real-time processing with strict consistency
* Low latency under heavy load

Traditional synchronous architectures fail under these conditions.

---

## 🏗️ Architecture

```mermaid
graph TD
Client --> API[Node.js API Layer]
API --> KafkaProducer
KafkaProducer --> KafkaTopic[(Kafka Topic: call-events)]
KafkaTopic --> Consumer[Event Consumer Service]
Consumer --> Postgres[(Postgres DB)]
Consumer --> DLQ[(Dead Letter Queue)]
Consumer --> Metrics[Observability Logs]
```

---

## ⚙️ Tech Stack

* Node.js + Express (high concurrency API)
* Apache Kafka (event streaming)
* PostgreSQL (ACID-compliant storage)
* Docker Compose (local infra simulation)

---

## 🔥 Core Features

### ✅ Event-Driven Call Workflow

Simulates telecom lifecycle:

* `CALL_STARTED`
* `CALL_IN_PROGRESS`
* `CALL_COMPLETED`
* `CALL_FAILED`

---

### ✅ Failure Handling & Retry Logic

* Automatic retry (3 attempts)
* Failed events routed to **Dead Letter Queue (DLQ)**
* Ensures no event is silently lost

---

### ✅ ACID Compliance Layer

* Transactions simulated at consumer level
* Ensures consistency even during retries/failures

---

### ✅ Observability (Critical for Debugging)

Structured logs track:

* Latency per request
* Event success/failure
* Retry attempts
* Processing bottlenecks

Example log:

```json
{
  "event": "call_processed",
  "status": "success",
  "latency_ms": 132,
  "retry_count": 1
}
```

---

## 📊 API Endpoints

### Start Call

```http
POST /call/start
```

### End Call

```http
POST /call/end
```

### Simulate Failure

```http
POST /call/failure
```

---

## ⚖️ Design Decisions

| Decision           | Reason                               |
| ------------------ | ------------------------------------ |
| Kafka              | Decouples ingestion from processing  |
| Async I/O          | Handles high concurrency efficiently |
| DLQ                | Prevents data loss                   |
| Structured Logging | Enables production debugging         |

---

## 🚧 Failure Scenarios Considered

* Consumer crash mid-processing
* Kafka lag spikes
* DB transaction failure
* Duplicate event delivery

---

## 📈 Scaling Strategy

* Horizontal scaling of Kafka consumers
* Partition-based parallelism
* Stateless API layer for autoscaling

---

## 🌍 Real-World Mapping

This system simulates how telecom providers process:

* Incoming calls → event stream
* AI agent / CRM processing
* Retry on failures
* Observability for debugging call issues

---

##  Future Improvements

* Circuit breakers for DB failures
* Rate limiting for burst traffic
* Distributed tracing (OpenTelemetry)
* Multi-region Kafka clusters

---

## 👨‍💻 Author

Harsh Raj
Backend Systems | Distributed Systems | AI Infrastructure
