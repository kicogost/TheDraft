"""Monthly Instagram review table.

Reads every Business Suite export in data/instagram/*.csv, keeps the newest
numbers for each reel, and prints one markdown table with rates per 100
people reached. Run: python3 scripts/ig-review.py [YYYY-MM]
"""
import csv, glob, os, re, sys
from datetime import datetime

month = sys.argv[1] if len(sys.argv) > 1 else None
posts = {}
for path in sorted(glob.glob("data/instagram/*.csv"), key=os.path.getmtime):
    with open(path, encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            posts[row["Post ID"]] = row  # later exports overwrite earlier ones

def n(v):
    try:
        return int(v)
    except (TypeError, ValueError):
        return None

def rate(x, reach):
    return f"{100 * x / reach:.1f}" if x is not None and reach else "n/a"

rows = []
for p in posts.values():
    when = datetime.strptime(p["Publish time"], "%m/%d/%Y %H:%M")
    if month and when.strftime("%Y-%m") != month:
        continue
    kw = re.search(r"[Cc]omment\s+([A-Z]{2,})", p["Description"])
    reach = n(p["Reach"])
    rows.append((when, p["Description"].split("\n")[0][:60], p["Duration (sec)"], n(p["Views"]), reach,
                 n(p["Saves"]), n(p["Shares"]), n(p["Follows"]), kw.group(1) if kw else "", p["Permalink"]))

rows.sort(key=lambda r: (r[7] or 0), reverse=True)
print("| Date | Reel | Sec | Views | Reach | Saves /100 | Shares /100 | Follows /100 | Follows | Keyword |")
print("|---|---|---|---|---|---|---|---|---|---|")
for when, hook, sec, views, reach, saves, shares, follows, kw, link in rows:
    print(f"| {when:%d %b} | [{hook}]({link}) | {sec} | {views} | {reach or 'n/a'} | {rate(saves, reach)} | {rate(shares, reach)} | {rate(follows, reach)} | {follows if follows is not None else 'n/a'} | {kw} |")
print(f"\n{len(rows)} reels. Rates are per 100 people reached. Watch time and skip rate are not in the export: read them from data/instagram/screens/.")
