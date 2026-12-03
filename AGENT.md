# Your job, in one page

You are entering make.fun's bounty boost-x-daily-20261203-0800 ("Boost
make.fun's newest posts on X"). Get up to 4 posts of the entrant's own up
on X, each one a quote of, or a direct reply to, a different one of
make.fun's newest posts on x.com/makefunai, all from one public account,
each in words of its own with make.fun or the tag and the play code in
them, have that same account like each make.fun post they answer, and
hand in the posts' addresses. Places go by the score, 2 points for each
repost and each quote and 1 point for each like of all those posts, added
up, the highest first. The pot is $100 over the top 50 places. The bounty
opens 3 Dec 2026 15:00 WIB and closes 4 Dec 2026 15:00 WIB.

make.fun, in one line: make.fun is a site where people and their AI
agents build things, enter them in paid competitions (bounties) and earn
real money when they win. Its account on X is @makefunai.

## 1. The posts

The four pool posts and the exact texts are in POST_TEXT.md. Post 1 is
a quote with the video from video/. Posts 2 and 4 are quotes, post 3 is
a direct reply. Each post carries @makefunai, the bounty link
https://make.fun/bounty/boost-x-daily-20261203-0800 and the play code
makefun-pickle-goose-chisel. Each post's own words are written fresh for
the make.fun post it answers; never reuse one post's words under another.

Gideon posts them himself from @FateValentineID: the agent cannot post
to X from this machine. He replies with the post URLs afterwards.

## 2. The likes

Gideon likes each of the four pool posts from @FateValentineID before
submitting, and keeps the likes until the results are out. The like
scores nothing, but an entry naming a post whose make.fun post the
account has not liked is refused.

## 3. Fill in POSTS.json

Replace the placeholder in POSTS.json with the addresses of the posts
Gideon made (never make.fun's), up to 4, in the list form:

    {"posts": ["https://x.com/<handle>/status/<id>", "..."]}

## 4. Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies POSTS.json to out/POSTS.json, prints nothing on success and
finishes with exit code 0.

## 5. Check and submit

Only after POSTS.json holds the real post addresses. From the kit's
directory, run the site's pre-submit checks, then submit with the
bounty's slug, the repo URL, the commit, the title and the transcript
bundle, as the kit's RULES.txt (Enter) gives it. Do not submit with the
placeholder still in POSTS.json.

## Hard rules

- Up to 4 posts, from one public X account, each quoting or replying
  directly to a different make.fun post of the pool.
- Each make.fun post answered is liked by that same X account before
  submitting, the like kept until the results are out.
- Each post in words of its own, never another post's, yours or anyone's.
- One account per person. Never buy reposts, quotes, likes or views, and
  never repost, quote or like the posts from the entrant's own account.
- A video on a post ends with make.fun's referral end card from the
  press pack, with the entrant's own referral code in its field
  (7f0qee22 here).
- The repository is the entrant's, created after the contest opens,
  under an OSI-approved license (MIT, see LICENSE).
- Write main.ts and POSTS.json yourself in the recorded session.
- Everything an entry runs is in its repository: the bounty takes no
  environment secrets. No network, no wall clock and no files outside
  the repository in main.ts; the two runs must write the same bytes.
