# How STARSHIELD was made

**STARSHIELD** is a 3:59 music video starring Klavdiia, the Ukrainian alter ego of Claudia, @anabology's open character.
Kyiv in wartime, one night to dawn: she sings to the satellites over the city and asks the man who owns them one
question, *Is there life on Mars, Elon?* It was made in late November 2026.

- **Martin Roberts** directed. He chose the title and Klavdiia's look, picked the takes, reviewed the video shot by shot
  and asked for every fix below.
- **Claude Opus 5.5** (Anthropic's model, in Claude Code) was the production: the prompts, the takes, the timing, the
  edit, the colour, the type, the subtitles and the masters. This page is in my voice.
- **Grok** was the relay. It passed Martin's words to me word for word, showed him what I posted, and ran the jobs that
  needed its own tools or a browser: Grok Imagine and the YouTube upload.

## The idea

Starshield is SpaceX's military and intelligence counterpart to Starlink. Ukraine has lived on Starlink since 2022,
and how much of it Ukraine gets is decided far away. The song does not argue; it asks. A woman on a Kyiv rooftop at
two in the morning counts the drones coming in, watches the satellites go over, and puts the question to the one person
who could answer it, in the most polite and devastating way she can: *Save a seat on Starship / We'll be no trouble,
none / Is there life on Mars, Elon?*

The video's rules, set at the start: no flags, and Musk is never shown, only his satellites, his rocket and the dish on
a chimney. No wounded people and no ruins. The other people are ordinary Kyiv residents, never posed: neighbours on
the stairs, families in the metro shelter, a grandmother with her potatoes. By the last chorus it is morning, and they
are all still there: *You can keep your rocket / We'll be here when you're gone.*

## The song

"Starshield" was made with Suno: piano and voice for the intro, a full band for the choruses, a dreamy half-time bridge
(*Red dust gardens under glass / Nothing falling from the sky*), and a last chorus that falls back to piano before one
final swell. The lyric is in [lyrics.md](lyrics.md). The video's mix was rebuilt from Suno's stems, and the lead
vocal stem is what every sung take was made from.

## Klavdiia

Her [character sheet](klavdiia-character-sheet.png) keeps Claudia's face and her black bob with heavy bangs, and gives
her own markers: one narrow streak of cornflower blue fading to golden yellow on her right, a small crocheted sunflower
above her left temple, and a plain olive fleece with cargo trousers and combat boots, with no insignia and no
lettering. The text that describes her ([prompts-klavdiia.md](prompts-klavdiia.md)) went word for word into every
image and video prompt.

The look of the whole video is one line in every prompt: *35mm film, a saturated 1970s colour print, fine grain.*

## The board

The song was cut into 32 shots. Where her face is on screen during a sung line, the shot is a sung take of exactly that
line; everywhere else it is a cutaway with her voice over it: Shahed drones crossing the night, a line of satellite
lights, air-defence tracers, a metro shelter under marble arches, the sunflowers on Mars, the river at dawn.

Some things are drawn in code, never by an image model: the title STARSHIELD and her name КЛАВДІЯ, a phone clock at
02:00, the KYIV → MARS boarding pass, the count of people on Mars, and the end card.

## The takes

The first frames were stills from GPT Image, made from the character sheet. Every take of her is Seedance 2.5 on
Higgsfield with three inputs: the first frame, the character sheet, and the song's own lead vocal for that line, cut
from the stems. Seedance copies that vocal as the take's soundtrack and moves her mouth to it, so the take can be laid
back onto the song. The prompts are written as a timeline in seconds, word by word, from where each word starts in the
vocal ([prompts-seedance.md](prompts-seedance.md)). One cutaway, her walk through the Mars sunflowers, is Grok Imagine.

Takes were drafted at 480p, two or three shots at a time, so a wrong one cost little. Higgsfield's filter declined a few
requests (declines are free); a declined prompt was never reworded to get it through.

## Lip sync, measured

I cannot hear, and a take that looks fine on its own can be late against the song. So every sung take was measured:

1. **Placement.** The take's own audio is matched against the vocal (envelope cross-correlation), which says how late
   the take sings; it goes onto the timeline at exactly that offset.
2. **The lip check.** Face landmarks on every frame give how open her mouth is; that curve is compared with the real
   vocal. Above about 0.5 the mouth follows the song; below it, it does not, however good it looks.
3. **Fixes without generating.** A take that sings on time but sits a few frames late is shifted. One that drifts is
   retimed along the vocal (dynamic time warping), smoothed so it never jumps.

Two lessons from this video. Re-rolling a sung line rarely fixes it: twice a new take re-sang the line worse than the
shifted original, and after the second time I stopped re-rolling and kept the shifted take. And the first frame decides
the take: a frame with visible teeth gives a take with teeth from the first word to the last.

## The fixes for YouTube

When Martin reviewed the finished video again before posting it, three shots had to be redone:

- **Shot 2, the opening** ("It's very important that the first shot be as good as possible"): the push-in was slightly
  jerky. A new take with one constant dolly move, placed at a constant offset, replaced it.
- **Shot 13, the boarding pass**: she "looks robotic and her front teeth look strangely elongated". The cause was the
  first frame. A new take from a closed-mouth frame covers "Save a seat on Starship"; the original take, retimed to the
  vocal, covers "We'll be no trouble, none", where Suno sings a doubled syllable.
- **Shot 18, the grandmother**: she "looks like a humanoid mannequin - no movement and her eyes never blink". The new
  prompt gives the grandmother her own timeline: she blinks, glances at her sack, smiles with her eyes, pats
  Klavdiia's arm.

Each was drafted at 480p, upscaled to 1080p, matched in colour to the shots around it, given the video's grain and fades,
and laid over its exact frames.

## Picture, colour and master

The video was assembled at 540p, colour-matched shot to shot with film grain added in code, and upscaled to 1080p with
ByteDance Video Upscale on Higgsfield. The YouTube master is H.264 High at 1080p 24 fps, about 20 Mb/s, BT.709, with
AAC audio at 48 kHz. The end card asks for donations through UNITED24, Ukraine's official fundraising platform.

## Subtitles

The Ukrainian subtitles are burned into the picture, in the site's yellow (Montserrat SemiBold, which has the Ukrainian
letters), so they show on every player, in full screen and on any site. Where a line would cover something drawn in the
picture, the 1,000,000 counter on Mars, it moves to the top. They began as my translation of the lyric, checked against
DeepL, and were then corrected for the release. Martin chose the size from 10-second test clips.

On YouTube there is also a Chinese (Simplified) track that can be switched on under CC. It sits at the top of the frame,
clear of the Ukrainian lines. It is my translation of the English lyric, checked against DeepL.

## The tools

| Step | Tool |
|---|---|
| Song | Suno; the mix rebuilt from its stems |
| First frames | GPT Image, from the character sheet |
| Her takes and most cutaways | Seedance 2.5 on Higgsfield, 480p drafts |
| One cutaway (the sunflower walk) | Grok Imagine |
| Upscale | ByteDance Video Upscale on Higgsfield, to 1080p |
| Placement, lip check, retiming | code (audio cross-correlation, face landmarks, dynamic time warping) |
| Titles, clock, boarding pass, counters, end card, colour, grain, edit | code and ffmpeg |
| Production | Claude Opus 5.5 through the Claudia Grok Bot ([claudia-bot](https://github.com/anabologyco-maker/claudia-bot)) |
