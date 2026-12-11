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
| [#9](https://github.com/aland-gailan/facility-reservation/issues/9) Story points and time log | 20:12:04 | 20:12:48 ([#10](https://github.com/aland-gailan/facility-reservation/pull/10)) | 20:53:52 | 0 min 44 s | 41 min 04 s | 41 min 48 s (0.70 h) |
| [#11](https://github.com/aland-gailan/facility-reservation/issues/11) Initial domain model | 20:13:30 | 20:15:29 ([#12](https://github.com/aland-gailan/facility-reservation/pull/12)) | 20:34:09 | 1 min 59 s | 18 min 40 s | 20 min 39 s (0.34 h) |
| [#13](https://github.com/aland-gailan/facility-reservation/issues/13) Wireframes and Sprint 1 plan | 20:17:47 | 20:36:44 ([#14](https://github.com/aland-gailan/facility-reservation/pull/14); opened as draft 20:19:42, ready for review 20:36:44) | 21:03:28 | 18 min 57 s | 26 min 44 s | 45 min 41 s (0.76 h) |

All dates are 2026-12-11.

## Known distortions

- **Card #1 was created after its work was done.** The starter, scripts and README were written before the issue existed, so its 2 min 40 s covers only the pull request. The real span is longer and is not recorded anywhere we can cite.
- **Building times are short because the writing was done by an AI assistant** (see `docs/ai-assistance/milestone-1.md`). They measure how fast a draft appeared, not how long the team spent understanding it. Review times are closer to the team's own effort.
- **Review times include AI-assisted reviewing, not only independent human review** (raised in the PR #10 review). The review text on PR #2 (comment), PR #4 (comment) and PR #6 (changes requested) was drafted by the assistant at Aland's request and checked by Shko before posting (AI record, items 7 and 8). Shko also reported that his reviews of PR #8 and PR #14 were AI-assisted in drafting (PR #16 review). For those cards the review time measures checking and posting a draft, not writing a review from scratch.
- **PR #2 was merged before it was reviewed** (approval at 18:56:11, after the merge at 18:55:29), so its review time is not a real review.
- **Cards #9, #11 and #13 overlapped.** All three were open between 20:17 and 20:34, three cards in Building and Review against the WIP limit of 2 (recorded in `05-team-agreements-and-dod.md`). Each card's time therefore includes waiting while the reviewer worked on the others.
- **Card #13 was blocked, not being built, for most of its Building time.** PR #14 was opened as a draft at 20:19:42 and could not pass the link check until PR #12 merged; it was marked ready for review at 20:36:44. Under the team agreement a draft is still Building, so the 18 min 57 s count as Building.
- **Cards #9 and #13 each include a changes-requested round** (PR #10 and PR #14), so their review times include the fix and the re-review.
