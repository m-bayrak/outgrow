# Publishing notes

What we learn from posting the pieces on social platforms, and the rules we take from it. Numbers are the owner's own post statistics, recorded by hand. Links to analytics pages are not stored here.

Rules about the film itself (opening, ending, pacing) live in [`STYLE.md`](./STYLE.md). This file is about the post around the film: text, cover, timing.

## LinkedIn

### Results

Snapshot taken on 2026-12-09. All three posts used the same kind of cover: the last frame of the video, with the full final words.

| Post | Project | Posted | Age at snapshot | Impressions |
| --- | --- | --- | --- | --- |
| The story behind Outgrow (profile retrospective + story) | [outgrow](./projects/outgrow/) | ~2026-12-02 | 1 week | 256 |
| Why your thoughts aren't who you are | [visitor](./projects/visitor/) | ~2026-12-07 | 2 days | 136 |
| Straight Nail | [straight-nail](./projects/straight-nail/) | 2026-12-09 | 5 hours | 1,033 |

Straight Nail reached four times the impressions of Outgrow in a fraction of the time. The animation style is the same across all three and so is the cover type, so the difference is most likely in the post text and the topic.

Re-check Straight Nail at 72 hours (2026-12-12). That is the fair number to compare later posts against.

### What likely worked in the Straight Nail post

1. **The first line is a question about the reader**: "How much of yourself do you give up to fit in?" LinkedIn shows two or three lines before "…more", and they decide whether people stop. The other two posts opened with the author or the process ("I create motion design systems…", "AI can accelerate implementation…").
2. **A work context.** "At work, as in life": conformity at work is close to the LinkedIn audience. The soul outgrowing a shape, or thoughts not being you, read as more abstract there.
3. **A clear frame**: "27-second animated story". The viewer knows the cost before pressing play.
4. **A series name**: "The Threads Within — familiar stories, a different perspective". The post reads as part of a rubric.
5. **Sound named in the text** ("tactile ASMR sound design").
6. **A closing question that is easy to answer** from real life ("How do you stay open to feedback without losing your own voice?"). "What shape are you outgrowing?" is beautiful but harder to answer in a comment.

### Fixes for the next posts

- **One spelling of the series name: "The Thread Within", handle `@the.thread.within`** (the owner, 2026-12-18). Use it everywhere: post texts, the site, and the watermark in the video. Straight Nail's post said "The Threads Within", and the uploaded copy of The Pebbles carries the same slip in its watermark; check the handle before every export.
- **Three to five precise hashtags** instead of 12–16, e.g. `#MotionDesign #CreativeCoding #Animation` plus one or two for the topic (`#Leadership`, `#MentalHealth`). Drop broad ones such as `#motivations`, `#storytimes`, `#wisdomquotes`.
- **Keep the process (Claude, Codex, TypeScript) out of the story post.** Put it in the first comment or in a separate "how it's made" post.

### Post formula

1. A question to the reader.
2. Two or three lines of a real situation from life or work.
3. "N-second animated story about …"
4. One line of conclusion (the film's final words).
5. A closing question that invites a comment.
6. The series name.
7. Three to five hashtags.

### Cover

- In the feed LinkedIn usually autoplays video muted, so the cover is seen briefly; the first one or two seconds of motion hold the viewer. Frame 0 must already show the lines and the orange point (see *Opening and ending* in `STYLE.md`).
- The last frame with the final words works as a headline and reads without sound, but it gives away the ending and does not show the story.
- Test option: a mid-story frame that shows the conflict (the soul striking the rings, the nail under the hammer), with the words left for the end of the video.
- Change only one thing between posts (cover **or** first line), otherwise the comparison says nothing.
- Possible series cover: one fixed composition for "The Thread Within", so the pieces look like one rubric on the profile.
- The site's posters come from the second passed to `scripts/encode-web.sh`. To match LinkedIn, new versions can use the last frame.

### Timing and cadence

- **Do not post a new video while the last one is still growing.** LinkedIn spreads a post over two or three days. A new video in that window takes impressions from the previous one.
- **Answer every comment in the first day**, ideally with a follow-up question. Conversation in the comments extends reach.
- **Tuesday to Thursday, 8:00–10:00** in the main audience's time zone. Weekends and Friday evening are weaker.
- **Holidays:** activity drops roughly from 21 December to 4 January. In 2026 the next post goes on **Tuesday 15 December**; a second one on Thursday 17 December if ready; then a pause until about 5–6 January.
- **One video a week**, same day and time, so viewers learn the rubric. Optionally one light post without video in between ("how it's made": process frames, Claude and Codex, code).

## YouTube Shorts

### What the first four shorts showed (December 2026)

The owner's analytics stay out of this public file; only the conclusions are here.

- **The first second decides distribution.** In all four shorts fewer than half of the viewers chose to watch rather than swipe away, and the film with the lowest share got the fewest views. Widely pushed Shorts are commonly said to keep well over half; treat that as a rough target, not a known threshold.
- **Moving at frame 0 is not enough.** Straight Nail moved from its first frame and still lost the most viewers at the start: its first second was a near-black frame with a tiny point. Outgrow, which opened on large rings filling the frame, kept the most. See the thumbnail test in `STYLE.md`.
- **Concrete trouble holds the middle; abstract change does not.** Those who stayed watched most of Straight Nail and Ship of Theseus (an object in trouble), but Outgrow and *A thought is a visitor* lost most of their remaining viewers between about 5 and 15 s.
- **Plato's Cave (fifth short) confirmed both.** Built as a montage with sound, it still kept the fewest viewers at the start: frame 0 was an abstract black shape with the title alone, the question arriving only at 1–1.75 s. Those who stayed left, on average, right where the turn came (about 12 s), after 8 s of diagram shots. It also changed several things at once (montage, hook, length, title hashtags), so the cause cannot be pinned on one. See `STYLE.md` *Opening and ending* and *Montage*.
- **Compare like with like.** Read the "stayed to watch" share and the average percentage viewed over the same window for every short (the first 19 hours worked), and change one thing between films where possible.
- **The Pebbles (sixth short) is the first clear success.** See *The Pebbles* below.

## The Pebbles on Instagram and YouTube (December 2026)

Read about a day and a half after posting. The owner's analytics stay out of this public file; only the conclusions are here. It was by far the strongest Reel so far and, on YouTube, well above the channel's usual range in views, share who stayed to watch and average percentage viewed.

- **The opening works; keep it.** Frame 0 had characters, an unfair situation and the question on screen, with the voice from the first moment. Few viewers swiped away on either platform.
- **The story holds the middle.** Retention fell only slowly from the first seconds to the resolution, and replays pushed YouTube's average view past the film's full length.
- **Viewers leave once the story is resolved.** On Instagram the drop starts at about 21 s, with "Debt forgiven"; on YouTube it is steepest in the last 2–3 s. After the last word the film holds almost still for about 1.5 s before the loop.
- **Watched and liked, but rarely shared, discussed or followed.** Reach came almost entirely from people who do not follow the account, and very few of them stayed.
- **The cause is not isolated.** Characters, colour, voice, topic and opening all changed at once, and one film can be luck. The next parable tests the formula.

For the next parable:

1. Keep the formula: a short parable, a clear unfair conflict, the question in frame 0, an unexpected move. Keep the pace of the opening and the middle.
2. Change only the ending. One shot of consequences instead of two, the final line right on the resolution, then about 0.3–0.5 s and the loop. This is a test: it is shorter than the 2–3 s hold in `STYLE.md`.
3. Keep the question to viewers off the screen: it would lengthen the part where they leave. Pin it as a comment straight after posting, easy to answer ("What would you have done?").
4. Say in the description that this is a series with more parables to come, so a new viewer knows what they would follow.
5. Compare at the same ages, 15 and 42 hours after posting.

Reading the numbers:

- **Instagram's average watch time appears to be per viewer, replays included**, not per view (total watch time divided by it gives roughly the reach). Do not read it as "almost everyone finished".
- **Check which film a YouTube assistant report is about** before acting on it; the advice for one short does not carry over to the next.

## X

From studying the posts of an artist who shares code-drawn animations there (December 2026; links in `projects/thought-experiments/references/REFERENCES.md`).

- **The process is the hook.** "Every frame drawn in code by an AI" is what made people stop, save and ask "how?". Unlike LinkedIn (see above), on X the process goes in the first line.
- **Ride the news.** The posts with hundreds of thousands of views came in the weeks a new model came out, some reposted by the model maker's own account. The same artist's later posts, of the same quality, drew a few tens of thousands.
- **Novelty fades fast.** A second film on the same template ("the life of a fruit fly", then "the life of a honey bee") drew some thirty times fewer views. Each film needs its own surprise.
- **One post every two or three days at most.** Four posts in under two days split the attention and none of them took off.
- **A character with a whole life beats a pretty journey.** Birth to death, a goal with obstacles and a payoff, a question that turns back on the audience; journeys without conflict, pure texture loops and familiar AI clichés (paper cranes) drew the least.

These are general patterns, not guarantees. Compare the owner's own numbers post to post and update this file when they disagree.
