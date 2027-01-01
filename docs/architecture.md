# CareerPilot AI — Architecture Decisions

## Initial architecture

A modular monolith:
- React + TypeScript frontend
- FastAPI backend
- PostgreSQL database
- SQLAlchemy persistence layer
- LangGraph reserved for multi-step reasoning workflows

## Why a modular monolith?

This is an individual portfolio project. A modular monolith keeps deployment and local development simple while preserving clear boundaries between API, services, database models, and agent workflows.

## Deterministic code vs LLM

Use deterministic code for parsing, validation, deduplication, persistence, scoring calculations, and state transitions.

Use LLMs for structured resume interpretation, evidence synthesis, and personalized draft generation. All generated facts must be checked against source data.

## Human approval

No email is sent without explicit user approval. Email delivery, suppression checks, and rate limits must be enforced in deterministic application code, not delegated to an LLM.

## Milestone 1 health contract

`GET /health` returns:
- `status`: `ok` or `degraded`
- `service`: API service identifier
- `database`: `connected` or `disconnected`
