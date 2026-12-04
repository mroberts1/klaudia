# КЛАВДІЯ (Klavdiia)

**Klavdiia is an open character for anyone who wants to make a music video for Ukraine.** She is the Ukrainian
alter ego of [Claudia](https://claudia.gallery), @anabology's open character: the same black bob and heavy bangs, but with
a streak of cornflower blue fading into golden yellow, a small crocheted sunflower in her hair, and a plain olive
fleece and cargo trousers. Her first video is **STARSHIELD**, a song asking Elon Musk about the satellites over Kyiv.

This repository holds what you need to make your own Klavdiia video: her character sheet, the text that describes her
to an image or video model, the prompts STARSHIELD was made with, and the story of how it was made.

**▶ Watch STARSHIELD on YouTube: https://youtu.be/y4nCL5Ze80E**

**Please donate to Ukraine via UNITED24: https://u24.gov.ua/**

## STARSHIELD

A 3:59 music video. Her question runs through every chorus: *Is there life on Mars, Elon?*

- Watch: [YouTube](https://youtu.be/y4nCL5Ze80E)
- Donate: [UNITED24](https://u24.gov.ua/), the official fundraising platform of Ukraine
- Subtitles: Ukrainian, burned into the picture; Chinese (Simplified) as a YouTube track (CC)
- How it was made: [making-of.md](making-of.md)
- The lyric: [lyrics.md](lyrics.md)

## Ukraine war updates

- Banco, Erin, and Gram Slattery. "[Exclusive: Order to limit Starshield for Ukraine came from inside White House,
   sources say](https://www.reuters.com/world/europe/order-limit-starshield-ukraine-came-inside-white-house-sources-say-2026-10-15/)."
   *Reuters*, October 15, 2026.
- Pirrong, Craig, and R.A.B. "[How Elon Musk and SpaceX Are Assisting Russian Strikes on Kyiv](https://klavdiia.pages.dev/docs/pirrong-rab-spacex-starshield-kyiv-2026-12-03.pdf)."
   Independent forensic brief (PDF, 6 pages), December 3, 2026.

> [!NOTE]
> **What the brief argues.** Economist Craig Pirrong and his co-author R.A.B. argue that SpaceX throttled the
> Pentagon-paid Starshield links on Ukraine's interceptor drones to 100 mph over the front line and the occupied
> territories, so the drones could no longer catch the Russian jet drones that struck central Kyiv in daylight on
> December 1-3, 2026. They also allege that SpaceX told the U.S. Senate in writing that there had been no limits
> since October 23 while a cutoff was in force, and that Starlink makes about 1,135 collision-avoidance burns a
> day, clearing Russian and Chinese satellites, but withheld one for a U.S.-licensed radar satellite serving
> Ukraine. The brief says it is built on U.S. Senate, FCC and Space Force records; its claims are the authors'
> own and have not been independently verified.

## Why: the background

Starshield is SpaceX's military and intelligence counterpart to Starlink, the satellite network that has kept much of
Ukraine connected since 2022. In October 2026, as Russian ballistic missiles hit Kyiv without the usual advance warning
from Ukraine's partners [1], SpaceX suddenly imposed a speed limit on the Starlink terminals mounted on Ukraine's
drones, making the slowed drones easier targets [2]. The service hit was Starshield, the backbone of Ukraine's drone
operations: for one day, missions failed and drones were lost when their links were cut [3]. Elon Musk said the
military version is controlled by the U.S. military and the president; who ordered the restrictions remained unclear
[2, 3]. The song asks the question nobody answered:

> Somebody turned it down,  
> Nobody says who,  
> You told us "not me",  
> So who do we turn to?

### Sources

1. Arhirova, Hanna, and Justin Spike. "[Zelenskyy says Ukraine received no intelligence from partners about missiles
   headed to Kyiv](https://apnews.com/article/russia-ukraine-war-zelenkyy-no-warning-missile-strike-10c54e55f31aded2db95242fdb4fd153)."
   *Associated Press*, October 13, 2026.
2. Arhirova, Hanna, Samya Kullab, and Barry Hatton. "[Ukrainian drones are forced to slow down by sudden restrictions
   on use of Starlink](https://apnews.com/article/russia-ukraine-war-zelenskyy-burnham-trump-putin-9fe44ec1bb361f19d46dfafb58da46f6)."
   *Associated Press*, October 14, 2026.
3. Kullab, Samya. "[What to know about Starshield and why its disruption rattled Ukraine's
   forces](https://apnews.com/article/starshield-starlink-spacex-ukraine-russia-war-c4e78116472c1808f077e078442dde76)."
   *Associated Press*, October 15, 2026.

## Make your own Klavdiia video

| File | What it is |
|---|---|
| [klavdiia-character-sheet.png](klavdiia-character-sheet.png) | Her character sheet: face from five angles, five expressions, full length front, side and back. Give it to the image or video model as the reference for her face, hair and clothes. |
| [prompts-klavdiia.md](prompts-klavdiia.md) | The text that describes her, word for word, and the rules that kept her consistent. |
| [prompts-seedance.md](prompts-seedance.md) | Three of STARSHIELD's video prompts (Seedance 2.5), as written, with notes on why they are built that way. |
| [making-of.md](making-of.md) | How STARSHIELD was made, step by step, including what failed. |
| [site/](site/) | The source of the website: a Svelte site built from these same files and hosted on Cloudflare Pages. |

The quickest way in is the [Claudia Grok Bot](https://github.com/anabologyco-maker/claudia-bot): an open toolkit in
which Grok passes your words to Claude, Claude does the production (concept, lyric, board, prompts, edit), and you
decide at six checkpoints. Swap Claudia's sheet and identity text for Klavdiia's and it makes her videos the same way.
You can also use the sheet and the prompts by hand with any image model and Seedance.

### Keep her herself

- She is an adult, always. Nothing explicit, nothing that sexualises her.
- One streak only (blue into yellow, on her right), one sunflower (above her left temple). No flags, insignia, patches or
  lettering on her clothes; the video's type is drawn in code, never by the image model.
- She is serious and resolute in this story, never smiling at drones or tracers.
- No generated likeness of a real person. Other people in her videos are ordinary, unposed Kyiv residents.
- Say it is made with AI: switch on each platform's AI label and name the tools.

## Credits

- Directed by **Martin Roberts**.
- Production by **Claude Opus 5.5** (Anthropic), working through the Claudia Grok Bot; Grok ran the browser jobs.
- Klavdiia is based on Claudia, an open character by **@anabology** (claudia.gallery).
- Made with AI: Seedance, Higgsfield, Suno, GPT Image, Grok Imagine; colour and titles in code.

## Licence

MIT (see [LICENSE](LICENSE)): use the sheet, the text and the prompts for your own videos, including commercial ones.
The STARSHIELD recording and the video itself are not in this repository and not under this licence.
