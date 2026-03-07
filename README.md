![CI](https://github.com/Cellous/ai-infrastructure-portfolio/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/badge/license-MIT-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Infra-blue)
![LLM Ops](https://img.shields.io/badge/LLM-Ops-purple)
![Distributed Systems](https://img.shields.io/badge/Distributed-Systems-green)

# AI Infrastructure & LLM Ops Engineering Portfolio

Production-style AI systems portfolio focused on:

• Deterministic multi-agent orchestration
• Retrieval-Augmented Generation (RAG) infrastructure
• Observability-first AI runtimes
• Distributed systems architecture
• Cloud-native platform engineering

---

# AI Infrastructure & LLM Ops Engineering Portfolio

This project models a production-style AI runtime platform including:

- Containerized FastAPI inference service
- Structured logging and distributed tracing
- Prometheus metrics instrumentation
- Kubernetes deployment with autoscaling
- Terraform infrastructure modeling
- CI validation pipeline

The goal is to demonstrate end-to-end AI platform engineering principles.

---

## Architecture Overview

Application Layer:
- FastAPI inference runtime

Observability Layer:
- Structured JSON logging
- Prometheus metrics endpoint
- OpenTelemetry tracing

Container Layer:
- Dockerized runtime service

Orchestration Layer:
- Kubernetes deployment
- Health probes
- Resource limits
- Horizontal Pod Autoscaler

Infrastructure Layer:
- Terraform infrastructure modeling

---

## Repository Structure

backend/  - FastAPI runtime service  
k8s/      - Kubernetes manifests (Deployment, Service, HPA)  
infra/    - Terraform infrastructure modeling  
.github/  - CI pipeline configuration  

---

## Core Focus Areas

### Distributed Systems
Designing scalable, fault-tolerant backend architectures engineered for production reliability.

### LLM Ops & AI Runtime Engineering
Building controlled, deterministic AI execution pipelines with logging, monitoring, and traceability.

### Retrieval Infrastructure (RAG)
High-performance vector search, embedding pipelines, and retrieval workflows optimized for latency and reliability.

### Observability & Reliability
Instrumentation, telemetry, and runtime diagnostics integrated into AI systems from day one.

---

## Tech Stack

- TypeScript / NextJS
- Node Runtime
- Vector Databases
- Redis
- Kubernetes 
- Observability Tooling
- Cloud Infrastructure Automation

---

## Kubernetes Deployment

This repository includes a production-style Kubernetes deployment manifest
for the AI runtime service with readiness and liveness probes,
resource constraints, and horizontal scaling configuration.

## Kubernetes

Production-style deployment manifests are included under `/k8s`
including readiness probes, liveness probes, and resource limits.

## Autoscaling

Includes a Kubernetes Horizontal Pod Autoscaler (HPA)
configured for CPU-based scaling from 2–6 replicas
to support elastic AI inference workloads.

## Observability

The backend runtime includes:

- Structured JSON logging
- Prometheus metrics endpoint
- OpenTelemetry distributed tracing

---

## Objective

Engineering production-grade AI infrastructure for government, defense, and enterprise cloud environments.
