# World News — 27 November 2026

A one-image summary of Friday 27 November 2026's world news, built for the
make.fun bounty `news-image-20261127`.

The lead story is Trump's remark that Putin "wants a deal", with Kyiv warning
of a new mass strike. Six briefs cover New Zealand's one-seat-short coalition,
Argentina's 141-0 ban on central-bank money for government, China's 20.1%
factory-profit jump, the AFP Forum cyberattack, Australia's Iran-linked arson
sanctions, and Hasina's planned 16 December return to Dhaka.

## Run

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the bundled `entry.png` (1024x1024) into the output
directory. No network is used and both runs write identical bytes.

## License

MIT — see `LICENSE`.
