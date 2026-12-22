# longest-palindrome-20261222

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![make.fun rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/fahimrahman4090-ops/longest-palindrome-20261222/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![make.fun reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/fahimrahman4090-ops/longest-palindrome-20261222/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 program that writes, for each input line, the length of its longest palindromic substring. Characters compare exactly as written — case, spaces and punctuation all count, and an empty line answers 0. It runs Manacher's algorithm over the raw bytes of each line (odd and even radii in reused buffers), so even a 5,000-character line of one repeated character costs linear time. The work lives in `palindrome.mjs`, imported by a one-line `main.ts`.

## Run it

Place one input file in `/input` (for example `/input/test.in`, one string per line), then:

```sh
node main.ts
```

Answers are written to the matching file in `/output` (`/output/test.out`), creating `/output` if needed. Node.js built-in modules only, no network.

---

Built for [make.fun](https://make.fun/?ref=578mvb1t).
