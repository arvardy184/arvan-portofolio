---
title: "One container, one active shipment"
date: "2026-12-08"
excerpt: "A business rule in CargoFlow that belongs in the database, not just the interface."
draft: false
---

In CargoFlow, a container must not be assigned to two active shipments at the same time. A disabled button or an API check alone cannot guarantee this when two requests arrive concurrently.

The demo handles container assignment using a database row lock inside a transaction. The same transaction records the business change and its audit history. Keeping these operations together makes the rule enforceable even when requests overlap.

The project uses synthetic data; it is an engineering demonstration, not a running logistics business.

[CargoFlow source and architecture notes](https://github.com/arvardy184/cargoflow)
