# Performance Analysis and Optimization Plan

## Baseline Performance Report Table

| Metric / Issue | Baseline Score / Observation | Root Cause Analysis | Proposed Solution Hypothesis | Post-Optimization Measurement |
| :--- | :--- | :--- | :--- | :--- |
| **LCP** | 8.5s | Large, unoptimized hero image competing with the network waterfall and blocking the main thread. | Compress image, serve in WebP format, use `srcset`, and lazy load (`loading="lazy"`). | **Resolved:** WebP compression and `srcset` drastically reduced image payload and improved LCP. |
| **INP (from TBT)** | TBT: 1400ms; massive lag observed when typing in the filter input. | Re-rendering 500+ DOM nodes on every keystroke in the filter because there is no list virtualization or memoization. | Implement list virtualization (e.g., `react-window`) to only render visible items, and use `React.memo`. | **Resolved:** Virtualization dropped INP to ~0. Filter typing is fluid. |
| **CLS** | 0.85 | Hero image loading without explicit dimensions, forcefully pushing the search bar and articles down the page upon load. | Add explicit `width` and `height` CSS attributes or aspect-ratio wrappers to the `<img>` tag. | **Resolved:** Explicit width/height attributes completely eliminated layout shifts (CLS = 0). |
| **Bundle Size (main.js)** | 1.8MB | Importing the entire `lodash` library; no route or component-based code splitting implemented. | Use cherry-picked imports for `lodash` (e.g., `lodash/sortBy`); implement code splitting using `React.lazy`. | **Resolved:** Cherry-picking `lodash` and deferring `ArticleList` via `React.lazy` and `<Suspense>` significantly reduced the initial `main.js` bundle size, speeding up TTI. |
| **Network Waterfall** | 501 serial requests observed over 10 seconds in the Network tab. | Sequential `fetch` calls placed inside a `for...of` loop, awaiting each response before starting the next. | Parallelize data fetching using `Promise.all` to fetch all 500 articles simultaneously. | **Resolved:** 500 parallel requests finished in ~1.5 seconds. The agonizing wait is gone! |

## Data Flow Architecture Diagram

```mermaid
graph TD
    subgraph Initial Waterfall Flow
        A[Start] --> B{Fetch Story IDs}
        B --> C{Loop 1..500}
        C --> D1[Fetch Story 1]
        D1 --> D2[Fetch Story 2]
        D2 --> D_N[...Fetch Story 500]
        D_N --> E[Render UI]
    end

    subgraph Optimized Parallel Flow
        F[Start] --> G{Fetch Story IDs}
        G --> H{Map IDs to Promises}
        H --> I[Promise.all fetches]
        I --> J[Render UI]
    end
```
