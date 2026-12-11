# Time log

Hours per card, logged when the card reaches Done. Used for the Sprint 1 comparison of actual hours with the forecast (Milestone 2) and for flow metrics (Milestone 4).

## How time is measured

Team decision, 2026-12-11: a card's hours are the **clock time on GitHub from the moment the card's issue is created to the moment its pull request is merged**. The timestamps come from `gh issue view` and `gh pr view`; nobody types them in.

This is **elapsed time, not effort**. It does not say how many minutes each person worked: the author and the reviewer overlap, and waiting for review counts as time. Effort per person is not recorded. Times are UTC; local time (Erbil) is UTC+3.

## Sprint 0

| Card | Issue created | PR opened | PR merged | Building (created to PR opened) | Review (PR opened to merged) | Total |
|---|---|---|---|---|---|---|
| [#1](https://github.com/aland-gailan/facility-reservation/issues/1) Starter, README and gate | 18:52:49 | 18:53:06 ([#2](https://github.com/aland-gailan/facility-reservation/pull/2)) | 18:55:29 | 0 min 17 s | 2 min 23 s | 2 min 40 s (0.04 h) |
| [#3](https://github.com/aland-gailan/facility-reservation/issues/3) Brief source of every fault | 19:15:25 | 19:16:10 ([#4](https://github.com/aland-gailan/facility-reservation/pull/4)) | 19:26:35 | 0 min 45 s | 10 min 25 s | 11 min 10 s (0.19 h) |
| [#5](https://github.com/aland-gailan/facility-reservation/issues/5) Vision and scope | 19:27:54 | 19:29:18 ([#6](https://github.com/aland-gailan/facility-reservation/pull/6)) | 19:58:28 | 1 min 24 s | 29 min 10 s | 30 min 34 s (0.51 h) |
| [#7](https://github.com/aland-gailan/facility-reservation/issues/7) Backlog and acceptance | 19:59:31 | 20:01:05 ([#8](https://github.com/aland-gailan/facility-reservation/pull/8)) | 20:10:10 | 1 min 34 s | 9 min 05 s | 10 min 39 s (0.18 h) |

All dates are 2026-12-11.

## Known distortions

- **Card #1 was created after its work was done.** The starter, scripts and README were written before the issue existed, so its 2 min 40 s covers only the pull request. The real span is longer and is not recorded anywhere we can cite.
- **Building times are short because the writing was done by an AI assistant** (see `docs/ai-assistance/milestone-1.md`). They measure how fast a draft appeared, not how long the team spent understanding it. Review times are closer to the team's own effort.
- **Review times include AI-assisted reviewing, not only independent human review** (raised in the PR #10 review). The review text on PR #2 (comment), PR #4 (comment) and PR #6 (changes requested) was drafted by the assistant at Aland's request and checked by Shko before posting (AI record, items 7 and 8). Shko also reported that his reviews of PR #8 and PR #14 were AI-assisted in drafting (PR #16 review). For those cards the review time measures checking and posting a draft, not writing a review from scratch.
- **PR #2 was merged before it was reviewed** (approval at 18:56:11, after the merge at 18:55:29), so its review time is not a real review.
