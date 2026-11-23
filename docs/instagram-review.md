# Monthly Instagram review

First Friday of every month, 10:00 to 10:30, in the calendar as "Instagram review: export the data, then talk it through with Claude".

## Francisco, before the call (10 minutes)

1. **Stats.** Meta Business Suite → Insights → Content → Instagram → last 30 days → Export data → CSV. Drop it into `data/instagram/`.
2. **Watch time and skip rate.** The export leaves these out. In the Instagram app, open each reel from the month → View insights → scroll to the retention graph. Screenshot the part that shows average watch time, skip rate and the graph, and AirDrop the screenshots into `data/instagram/screens/`. One per reel; the filename doesn't matter.
3. Open Claude Code in TheDraft and say "Instagram review".

`data/` is git-ignored, so none of this leaves the Mac.

## Claude, when Francisco says "Instagram review"

1. Run `python3 scripts/ig-review.py YYYY-MM` for the month, plus the previous month for comparison.
2. Read every screenshot in `data/instagram/screens/` for watch time, skip rate and where the retention graph drops, and match each to its reel.
3. Pull signups per keyword from beehiiv (utm_source manychat, utm_campaign = the freebie's `lm_name`) for the month. Keywords are mapped in `docs/manychat/LAUNCHERS.md`.
4. Pull follower count at the start and end of the month.
5. Report, short:
   - The table, ranked by follows, with signups and watch time added.
   - What the winners share (topic, hook, format, length) and what the losers share.
   - Where retention drops, with the line of the script that loses people.
   - Three changes for the next script batch, plus a keyword or freebie to build.
   - Progress against the goal: 1,000 followers and 100,000 views by 31 December 2026.
6. Then talk it through with Francisco. Write the brief for the agency only after he agrees.

Baseline, 16 to 21 November 2026: the startup jobs list reel won everything (5,630 reach, 413 saves, 159 shares, 26 follows). The growth video list had the best follow rate (1.7 per 100 reached). Story and opinion reels got views but almost no follows.
