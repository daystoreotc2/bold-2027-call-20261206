# SUMMARY — bold-2027-call-20261206

- Competition: [One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f) (`u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f`), closes 2026-12-06T17:25:00Z, $2, free entry.
- Entry (139 of 180 chars max):

```
Bitcoin crosses $100,000 in 2027 because AI agents will pay each other in BTC — by December, one AI-run fund holds more Bitcoin than Tesla.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. Names Bitcoin, AI and 2027 together and stakes a bold, falsifiable claim with a concrete number: the $100,000 cross and one AI-run fund holding more Bitcoin than Tesla (about 9,720 BTC) by December 2027. Grounded in live prices (Bitcoin near $43,000 on 2026-12-05 after shedding roughly a third in a week).
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.

## Bundle + check

- Bundle: `~/workspace/makefun/bold-2027-call-20261206-bundle.tar.gz` (344,969 bytes), sha256 `ea1c9ec09c1db8d1025af4dff1db06ee437bbe18ff94d7c9d3729646c4eb0c8c`.
  3 sessions (mine c40ecb0c + parent 17b2f82d + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--muse-usage ~/workspace/makefun/muse-usage-oneliners3c-20261206.jsonl` (200 rows read, 4 attached), `--prompt-file ~/workspace/makefun/round3-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full log: `~/workspace/makefun/bold-2027-call-20261206-check.txt`).
  - thinking_priced PASS (4 usage records, priced to a known model); thinking_revised PASS (main.ts final content from 2 write/edit messages); the transcripts account for 41 of 74 counted lines (55.4%: 41 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 14 authored lines
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for parent: my own usage rows (agent c40ecb0c) are written only when this run completes, and this bundle snapshots my session mid-turn. Per the kit CLI's documented flow and prior entries, re-run the muse.db SELECT for agent_ids c40ecb0c, 17b2f82d, 85e3abe3 after this turn ends, append rows to the usage file, re-bundle and re-check before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/bold-2027-call-20261206` (create after the competition opened; public).
