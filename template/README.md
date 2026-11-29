# Stillflow Engine

A high-performance rendering engine where the compiler sees the entire tree and generates mutation plans (ISA) at build time. In runtime, there’s no VDOM diffing — only applying deltas.

## Why Stillflow?

- **Build-time tree analysis.** The `$` function compiles JSX into instruction sets (ISA), so the engine knows the full structure ahead of time.
- **Delta-based updates.** Runtime works with deltas from `FlushableCollection`: adds, removes, swaps, updates — applied in O(n) without extra tree traversals.
- **No virtual DOM diffing.** Reconciliation uses precomputed plans and dirty flags; no per-frame diff of the whole tree.
- **Performance baseline.** Synchronous benchmark on 500k nodes: mutation ~0.5 ms; further micro-stutters are platform limits (layout/paint), not the engine.

> Stillflow is designed to avoid issue #772 (direct DOM operations) while staying fully decoupled from DOM itself — you can plug in different backends (SSR, canvas, etc.) via targets.

---

## Quick Start

Use the official scaffold to get a ready-to-run project in under 3 minutes:

```bash
npm create stillflow.engine@latest my-app
cd my-app
npm run dev
```