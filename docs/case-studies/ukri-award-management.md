# UKRI Funding Service — Award Management

**Engagement:** FornaxTech, working with Kerv Digital (London, UK)  
**Responsibilities:** Hands-on engineering and team leadership  
**Period:** December 2025 – August 2026  
**Delivery context:** Distributed team across India and the UK

## Summary

I led an India-based engineering team working on the UKRI Funding Service. My delivery responsibility included the Award Management module, which was delivered to production within the agreed timeline. The work combined hands-on engineering with team-level coordination alongside the UK-based client team.

## Technology

The engagement used Next.js, React, TypeScript, PostgreSQL, AWS and Docker. The solution work applied Domain-Driven Design (DDD) and Hexagonal Architecture.

## Architecture approach

The following explains the named architecture principles at a conceptual level. It is not a reproduction of the client's internal system topology, deployment design or proprietary implementation.

### Domain-Driven Design

DDD helps keep the model and business rules aligned with the problem domain. It encourages a shared language between engineering and domain stakeholders, and clear boundaries around related capabilities.

### Hexagonal Architecture

Hexagonal Architecture separates application and domain logic from infrastructure details. The application core communicates through ports; adapters connect those ports to external technologies and systems.

```mermaid
flowchart LR
    UI[Web interface] --> IN[Inbound adapter]
    IN --> CORE[Application and domain core]
    CORE --> PORT[Outbound ports]
    PORT --> DB[Persistence adapter]
    PORT --> EXT[External service adapter]
    DB --> PG[(PostgreSQL)]
    EXT --> CLOUD[External systems / cloud services]
```

This diagram illustrates the architectural concepts, not verified component names or actual UKRI system connections.

## Delivery and collaboration

My responsibilities included:

- Leading the India-based engineering team.
- Working hands-on across the application stack.
- Coordinating technical work with UK-based stakeholders.
- Supporting technical design, planning, code reviews and delivery.
- Delivering the Award Management module to production within the agreed timeline.

## Confidentiality

The client implementation and source code are private. This case study intentionally describes the engagement, technologies and architecture principles at a high level and does not disclose confidential system details.

## Interview discussion

Topics from this engagement include how DDD and Hexagonal Architecture help manage application complexity, how to keep business logic independent from infrastructure concerns, architectural trade-offs, distributed delivery and balancing hands-on implementation with technical leadership.
