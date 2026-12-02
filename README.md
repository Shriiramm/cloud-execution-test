# cloud-execution-test

## Cloud execution test (`cloud-test-1`)

This branch checks that a cloud session can write, build, test and debug code end to end.

### What was built

- **`ts/`**: a small TypeScript statistics library.
  - `src/stats.ts` exports `mean`, `median` and `percentile(values, p)`. `percentile` uses linear interpolation between the closest ranks. Each function throws a clear error on an empty array, and `percentile` also throws when `p` is outside 0–100.
  - `test/stats.test.ts` holds 16 Vitest tests, including edge cases: one value, even count, p=0, p=100, empty input and no mutation of the input.
  - `tsconfig.json` uses strict mode (plus `noUncheckedIndexedAccess`) and writes output to `ts/dist`.
- **`rs/`**: a Rust crate using `serde` (derive) and `serde_json`. It parses a small JSON document into a `Measurement` struct and has one unit test.

### Debugging exercise

`median` was deliberately broken so that it returned the upper middle element for even-length arrays. The "even count" test then failed (`expected 3 to be 2.5`). From that output, `[1,2,3,4]` with `mid = 2` was returning `sorted[mid]` instead of averaging `sorted[mid-1]` and `sorted[mid]`. After the fix, all 16 tests passed again.

### Environment and measured times

Environment: Linux x86_64, 4 vCPU, 15 GiB RAM, Node v22.23.5, npm 10.9.9, cargo 1.97.0.

| Step | Wall time |
|---|---|
| `npm install --save-dev typescript vitest` (typescript 7.0.2, vitest 5.1.2) | 8.3 s |
| `npx tsc -p ts` | 0.8 s |
| `vitest run` (16/16 passed) | 0.7 s |
| `cargo build --release` (clean, includes deps) | 11.8 s |
| `cargo test` (1/1 passed) | 4.9 s |

The peak memory reading from `free -h` was 580 Mi used out of 15 Gi.

### Run it

```bash
cd ts && npm install && npx tsc -p . && npx vitest run
cd rs && cargo build --release && cargo test
```
