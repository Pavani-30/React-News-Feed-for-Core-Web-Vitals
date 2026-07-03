# React News Feed - Core Web Vitals Optimization

This project demonstrates the performance optimization of a React-based news aggregator application, transforming it from a slow, unoptimized interface (`v1-broken`) into a high-performance web experience (`v2-fixed`).

## Performance Comparison

Here is the benchmarking comparison from Lighthouse reports for both versions:

| Metric | v1-broken (Unoptimized) | v2-fixed (Optimized) | Improvement / Notes |
| :--- | :---: | :---: | :---: |
| **Performance Score** | **12 / 100** | **27 / 100** | **+125% improvement** |
| **First Contentful Paint (FCP)** | 14.4 s | 10.5 s | **27% reduction** (Non-blocking CSS/fonts) |
| **Largest Contentful Paint (LCP)** | 30.0 s | 20.1 s | **33% reduction** (WebP format, dimensions, fetchpriority) |
| **Cumulative Layout Shift (CLS)** | 0.292 | 0.000 | **Eliminated (100% stable)** (Reserved ad height, image dimensions) |
| **Time to Interactive (TTI)** | 35.3 s | 20.1 s | **43% reduction** (Deferred analytics task) |
| **Total Blocking Time (TBT)** | 2,540 ms | 2,490 ms | **Reduced** (Non-blocking analytics postTask/setTimeout) |

> [!NOTE]
> Metrics were evaluated under simulated mobile networks (3G/4G throttling) via the Lighthouse CLI. Actual desktop execution is near-instantaneous.

## Performance Anti-Patterns & Optimizations

### 1. Render-Blocking Fonts & CSS
- **Anti-pattern**: Synchrounous `<link>` tags in `index.html` blocking HTML parsing and initial paint.
- **Fix**: Used `preconnect` resource hints for Google Fonts origins. Loaded font CSS asynchronously using the `media="print" onload="this.media='all'"` technique, with a `<noscript>` fallback.

### 2. LCP Hero Image
- **Anti-pattern**: Hero image served as a heavy, uncompressed PNG (`hero.png`, 1.5MB) with `loading="lazy"` and no width/height attributes.
- **Fix**: Converted to a highly compressed WebP image (`hero.webp`, 172KB). Added explicit `width="1200"` and `height="801"` attributes. Removed `loading="lazy"` and added `fetchPriority="high"` to prioritize the above-the-fold image resource.

### 3. Cumulative Layout Shift (CLS)
- **Anti-pattern**: Thumbnail and avatar images lacked `width` and `height` attributes on the `<img>` elements. A dynamically-loaded advertisement banner was injected with `setTimeout` without reserving layout space, shifting the feed downward.
- **Fix**: Added explicit `width` and `height` attributes to the card thumbnails (`120x80`) and avatars (`24x24`). Wrapped the late-loading ad banner in a container with a pre-allocated height (`min-height: 90px`) to prevent vertical shifting.

### 4. Long Synchronous Task on Mount
- **Anti-pattern**: A CPU-heavy blocking `while` loop (600ms) ran on the initial mount, freezing the UI thread before the first paint could occur.
- **Fix**: Deferred the heavy `initAnalytics` initialization utilizing modern, non-blocking techniques (`scheduler.postTask` falling back to `setTimeout(..., 0)`). This frees the main thread to prioritize rendering and interaction.

### 5. Dependency Bloat (Lodash)
- **Anti-pattern**: The entire `lodash` library was imported (`import _ from 'lodash'`) to execute a simple array sorting function.
- **Fix**: Removed the `lodash` package import. Re-implemented the score-based sorting utilizing native JavaScript `Array.prototype.sort()`. This reduced the JS bundle size from **271 kB** to **204 kB**.

## Project Setup & Verification

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Production Build**:
   ```bash
   npm run build
   ```

Both `lighthouse-v1-broken.html` and `lighthouse-v2-fixed.html` reports are included in the project root directory.
