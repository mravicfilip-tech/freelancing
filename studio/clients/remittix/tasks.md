# Tasks, remittix

Claude keeps this file current as a side effect of normal work and never asks first. A task is one
thing Filip would say out loud in a status call, titled the way he would say it. Keys run
`remittix-1`, `remittix-2` and so on, one higher than the highest key in this file.

Rules
- New work goes under Backlog, or under In progress when it starts at once.
- When the state changes, cut the whole task block and paste it under the new heading.
- Steps are the checklist under a task. Add them as the shape of the work becomes clear and tick
  each one the moment the conversation shows it done. Ticking a step never moves the task.
- Steps are for this file only. They never appear in anything sent to a client, a status note, an
  invoice line or a summary. Those read at task level.
- Put the preview URL, the ticket number or the design link in the task line.

Task format

```
- remittix-1 Pricing page prototype. Link https://example.com/preview
  - [x] Capture the reference
  - [ ] Build the page
```

## Backlog

## In progress

- remittix-17 Sleigh version into Figma. Filip on 14 Dec. A new file, Remittix Christmas, screens and art (Filip 10:46). Figma https://www.figma.com/design/8bzZpMMmh7VdYRyvdEa9E8
  - [x] Sleigh popup and hero slide at rest, dark and light, 1920, 1440 and 390, as an import
  - [x] Sleigh, box and goodies as separate image layers
  - [x] Filip's look at the file, the import rejected for no auto layout, no components and no sleigh (11:55)
  - [x] Kickoff answers for the rebuild, six defaults approved (Filip "Yes go")
  - [x] Variables with dark and light modes, type styles
  - [ ] Components for the popup and the hero slide
  - [x] Popup screens rebuilt on auto layout at 1920, 1440 and 390
  - [x] Nothing hangs past its frame, the popup scene is the full popup frame, the cards clip, the sleigh flies on the screen (Filip 14 Dec)
  - [x] Popup screen frames on auto layout, the three popup imports deleted, version saved before (Filip 14 Dec)
  - [ ] Hero screens rebuilt on auto layout, dark and light
  - [ ] The sleigh in the scene, with its motion
  - [x] Filip's call on motion inside instances, Figma's export holds it at 2s, his answer unlinked Motion copies ("yes go", 14 Dec)
  - [x] Motion copies of the three popup screens, scene, title and lights detached, the full 4.6s in the export (60:637, 59:2488, 60:2450)
  - [x] The 14 gallop frames at 1280 on the Art page, for the devs (59:637)
  - [x] Cover on the Diversify template, the popup on the MacBook, and a Getting Started page like the Markets file (Filip 14 Dec)

- remittix-15 Christmas bonus, a Mystery Box as a gift with every purchase, with a Santa animation. Leo via Filip on 11 Dec, needed by Sat 12 Dec 12:00 UTC. Baseline live b8f59c6. Live from d8536d2 on https://remittix-gamma.vercel.app, website main d8536d2, two versions, standing Santa the default on ?xmas and the sleigh on ?xmas=sleigh, both with 12 Days of Remittix, fairy lights, goodies and the snow drift, the standing box reflecting Santa. Dashboard live on https://remittix-dashboard-ivory.vercel.app/dashboard from freelancing claude/rtx-dash-xmas 160d472. Client repo website 5780ebe, client repo dashboard 29f7239
  - [x] Website popup v1, the sleigh crosses the moon and drops three boxes, the big one bursts open
  - [x] Website popup v2 with Santa, he pulls up over the moon and throws a box, rejected 11 Dec and removed in 6867600
  - [x] Hero Christmas slide, first while it runs, AMA second
  - [x] Switches on at 12:00 UTC 12 Dec, off at the new year, `?xmas` before then
  - [x] Filip picks v1 or v2, v2 rejected so v1 stays
  - [x] Dashboard Christmas card in the promo slider, freelancing claude/rtx-dash-xmas ecd1108
  - [ ] Buff it to the Golden Ticket's pop level, no clip art, Weave renders allowed (Filip 11:45 UTC)
  - [x] Filip says yes to the worded direction
  - [x] Weavy box render, shut, open and the lid, cut apart in code
  - [x] Santa gallop pipeline proven, Weavy still to a Kling clip to a see-through WebP loop
  - [x] Santa board, 6 variants of the Golden Ticket robot as Santa, Filip picks a number
  - [x] Render pick 3 riding the sleigh, against the ticket creative
  - [x] Gallop loop of the picked Santa
  - [x] Popup, hero slide and dashboard card on the new art
  - [x] Santa 3 with 4's fedora standing, no sleigh, sleigh code out of both branches (Filip 13:07)
  - [x] Santa animated, Kling fedora tip loop keyed to a see-through loop, 82 credits approved (Filip 13:50)
  - [x] Smoother motion, one eased stroke per move, no shake, start after first paint (Filip 13:50)
  - [x] Confetti when the gift opens (Filip 13:50)
  - [x] Pills orchestrated better, three versions on ?pills=1, 2 and 3, Filip picked 2, the cascade with a sheen, 1 and 3 removed (Filip 13:50, 15:04)
  - [x] Ray tips fade out, no hard edges (Filip 14:55)
  - [x] Filip asks where the sleigh version went, it comes back as a second version beside the standing Santa (Filip 14:58, 15:04)
  - [x] Sleigh version, ray tips fade and the sleigh 1.6 times bigger in the popup, 1.46 in the slide, website claude/rtx-xmas-sleigh 55fae04 (Filip 15:04)
  - [x] Light version of the hero slide, a white window as the AMA slide's, on the standing and the sleigh builds (Filip 15:16)
  - [ ] Popup to hero animation on all 3, ask Filip which 3, the flight on X already exists on both builds (Filip 15:18)
  - [x] Ask Filip whether Leo sees both Santa versions or which one goes live, both live, standing the default, the sleigh on ?xmas=sleigh, live only and no client repos yet (Filip 15:40)
  - [x] Both versions on one build, each its own chunk so their styles never meet, shots match 4c9e9ed and 11b167f to the pixel, website 3038dd5
  - [x] Snow kept behind the popup's Buy button in both versions (Filip 15:52)
  - [ ] Popup Buy $RTX goes to #presale, which no element on the page has, same on live main, Filip to decide
  - [x] /uireview round 1 on 3038dd5, 0 sev 1, F1 the #presale gap, F2 phone pills at 12.5 to 13.5px, F3 a baselint false alarm
  - [x] Go live line from Filip, "push live", then website main, remittix-gamma and remittix-dashboard-ivory, live only
  - [x] Review, then live on Filip's go-live line
  - [ ] Bonus terms from Leo (minimum buy, which box, end date)
  - [x] Title reads 12 Days of Remittix on the popup and the hero slide, website 767a9b5 (Filip 16:08)
  - [x] Sleigh version off, standing Santa only, an old ?xmas=sleigh link shows standing, website 6e7a396 (Filip 16:14)
  - [x] More merry, fairy lights across the popup and the hero window, sparkles warm gold, website 63fa046 (Filip 16:14)
  - [x] Close fade kept to the popup, it had put out the hero window's stars and snow on landing
  - [x] Dashboard card title reads 12 Days of Remittix, def9159 (Filip 16:14)
  - [x] Previews of both, website and dashboard
  - [x] Box reflects Santa, the mirrored ghost "?" painted out of the open render, a red sheen on the face toward him, website and dashboard (Filip 16:24, 16:31)
  - [x] More merry in the four empty spots, one Weavy sheet for 13 credits, holly, candy cane, a small red gift and a snow drift with presents at Santa's feet, website 8f2b7e9 (Filip 16:26, 16:31)
  - [x] New previews of both, website 8f2b7e9 and dashboard 160d472
  - [x] Go live line from Filip, "push live" at 16:50, website main and remittix-gamma from 8f2b7e9, remittix-dashboard-ivory from 160d472, live only
  - [x] Sleigh version back on ?xmas=sleigh, standing still the default, with the 12 Days title, lights, gold sparkles, goodies and the drift, the box clean blue with no red sheen, website d8536d2 (Filip 17:20)
  - [x] Preview of the sleigh return, website d8536d2
  - [x] Go live line from Filip, "push live" at 17:40, website main and remittix-gamma from d8536d2, live only
  - [x] Both pushed to the client repo on "push both to repo", website branch 5780ebe from d8536d2, dashboard branch 29f7239 from 160d472, HANDOVER.md, .claude and .github left out

- remittix-1 RTX Wallet download banner and page on the website. Slide and /wallet at remittix-website 40dac87 on claude/rtx-wallet-download, merged onto the Token Launch line in 48f6e03, live https://remittix-gamma.vercel.app/wallet from 7ac9dd9
  - [ ] Get the full APK, the chat upload stopped at 25.0 MiB and the file does not open
  - [x] Kickoff answers from Filip
  - [x] Banner on the front screen, bold like the hero sliders
  - [x] Polish the slide, a real handset, orbits, cards and a download ring
  - [x] Wallet page with a few lines on the wallet and the download
  - [x] Centre the wallet hero, title on one line, phone between title and download, no paragraph
  - [x] Realistic handset, no shine, colour cards, lighter download ring
  - [x] App screen redrawn as a dark glass wallet after the reference wallet, in RTX tokens
  - [x] Reference polish on the app, lime notification coin, tabs centred with room
  - [x] Orbits back on /wallet, behind the phone on both stages
  - [x] Preview deployed once Filip lifted the hold
  - [x] Hero button intro fixed, icons and Audits spacing on the About facts
  - [x] Merge onto the Token Launch line picked, remittix-website 48f6e03 on claude/wallet-on-token-launch, preview https://remittix-9uq955qo4-filip-mravic-s-projects.vercel.app
  - [x] Pushed to the client repo mravicfilip-tech/remittix, branch website at ebcdc80
  - [x] rtx-site is mravicfilip-tech/remittix-website, main brought up to 9e22153
  - [ ] rtx-dash, Filip creates mravicfilip-tech/rtx-dash on GitHub (the session's GitHub access can't create repos), then push the client dashboard branch 0aadebe as its main
  - [ ] Filip's review of the wallet page and its app screen

## Review

- remittix-25 Airdrop secured animation for the Telegram buybot. Filip on 28 Dec, "just like 'AIRDROP SECURED' little animation if possible". Files in `briefs/refs/airdrop-secured/`, MP4 1.08 MB and GIF 2.47 MB, 4.6 seconds. Not yet seen by Filip
  - [x] Format settled from Telegram's own docs, a silent MP4, with a GIF as the spare
  - [x] The loop, the drop locked on the bullseye and the two words
  - [ ] Which event sends it, a pass purchase or every RTX buy
  - [ ] Filip's yes on the loop
  - [ ] Seen playing in the real bot

- remittix-24 Airdrop Pass popup after a purchase on the dashboard. Filip on 28 Dec, "a pop-up within the dashboard when a user buys tokens", "Make it like the airdrop is arriving on a bullseye field", button Get Airdrop Pass. Dashboard claude/rtx-dash-airdrop-buy 5b2de74e off live 5fcbc423. Live 28 Dec, https://remittix-dashboard-ivory.vercel.app/dashboard?airdropbuy
  - [x] The field and bullseye as a real render, five light states, no credits spent
  - [x] The popup in the dashboard, opened by a purchase
  - [x] Review, round 1 and the re-check, one open sev 1, the pass has no checkout
  - [x] Preview link for Filip
  - [x] The bullseye field in the ticket on the campaigns card too (Filip 28 Dec)
  - [ ] Where the button goes, the pass needs a checkout link
  - [x] Filip's go live line, "push the dashboard link live" (28 Dec), dashboard 5b2de74e, dpl_C6RXdyuMbA2Gm2xpMPkbEWwVswch

- remittix-19 Sharper sleigh on 2x screens. Filip on 14 Dec ("yes go"). Preview https://remittix-dqkgjznyl-filip-mravic-s-projects.vercel.app/?xmas=sleigh from website claude/rtx-sleigh-2x 814e49f, off main 4dec0f7. Not live
  - [x] The same 14 gallop frames keyed again at 1280 wide, 1.17 MB, frame for frame with the live loop
  - [x] srcset picks it on 2x screens only, 1x screens keep the 640 file
  - [x] Before and after shots, sharpness 117 to 330 at 1440 on 2x, layout unchanged
  - [x] Filip's go live line for the preview, "publish live" on hkksrchfd (21 Dec)
  - [x] Live, website main 90ded3b, https://remittix-gamma.vercel.app
  - [x] Golden screen airdrop-pass-popup

- remittix-18 RTX AMA On X popup on the dashboard, Sun 20 Dec 4pm UTC. Leo via Filip on 14 Dec. Live from bf503880 on https://remittix-dashboard-ivory.vercel.app/dashboard, freelancing claude/rtx-dash-ama-popup, was 1e9391f8. Client repo dashboard 6dab384
  - [x] Kickoff answers, the event card enlarged, each sign-in until closed, popup only and no slider card (Filip 10:46)
  - [x] Popup on the dashboard, closes only on its X, a click on the card adds the event to the calendar, a new invite apart from the 12 Dec one
  - [x] Stops by itself after the AMA ends, 5pm UTC on 20 Dec
  - [x] Both themes, desktop and phone, and the preview
  - [x] Top banner once the popup is closed, text and Add to calendar, its own X, gone until the next sign-in (Filip 14 Dec)
  - [x] The banner in the brand indigo so it stands out, both themes (Filip 14 Dec)
  - [x] Filip's go live line, "push live dashboard" (14 Dec)
  - [x] Leo's X Space link in the invite, the popup and the banner, preview https://remittix-dashboard-1vitk6dn8-filip-mravic-s-projects.vercel.app/dashboard?amapop from bf503880 (Leo via Filip 14 Dec)
  - [x] Filip's go live line for the X Space link preview ("push live", 14 Dec), live as dpl_CqnkZnqKjeanyvTqdVysr7Spsrpb
  - [ ] The length from Leo, an hour until then

- remittix-2 RTX Earn is live screen in the dashboard. Dashboard e6f110d on claude/rtx-earn-live, live https://remittix-dashboard-ivory.vercel.app/earn
  - [x] Kickoff answers from Filip
  - [x] Replace the Earn coming soon screen with Earn is live, up to 22% APY
  - [x] Interactive hero in the slider's card, earnings card on the real pool rates
  - [x] Pushed to the client repo mravicfilip-tech/remittix, branch dashboard at 169ab2f
  - [ ] Leo's answer on 22% against the pool's 21.4% top
  - [ ] Filip's review of the interactive hero

## Done

- remittix-22 The Airdrop Pass on the dashboard too. Filip on 22 Dec, "Do same for dashboard as we did before". Read as a card leading the promo slider, as Token Launch, the AMA and Christmas each went on it; the popup version stays withdrawn ("nevermind this was my mistake keep it on website", 21 Dec). Brief in briefs/2026-12-21-remittix-22-airdrop-dashboard.md. Live from 5fcbc423 on https://remittix-dashboard-ivory.vercel.app/dashboard, was bf50388, on claude/rtx-dash-airdrop. Client repo dashboard e350912
  - [x] Where the dashboard stands, what the card needs from the website
  - [x] The card, the website popup's scene on the Christmas card's shape, Leo's words, 5fcbc423
  - [x] The Christmas Bonus moves to second and the Golden Ticket to third, both unchanged
  - [x] Shots at 1920, 1440 and 390 in both themes, the rest of the dashboard unchanged against live
  - [x] /uireview, no open sev 1, one sev 2 for Filip, the button's destination
  - [x] Preview https://remittix-dashboard-hs3hn55pk-filip-mravic-s-projects.vercel.app/dashboard, from 5fcbc423
  - [x] Filip's go live line for that preview, "Push to live" (22 Dec), live as dpl_DCqMj3pwoGMXsQUVLMzKkYAnTxYQ
  - [x] Golden screen dashboard-airdrop-pass, kit card airdrop-pass-card
  - [x] Client repo dashboard e350912, "push to repo" (22 Dec)
  - [ ] The review ledger's line, ship, fix or drop
  - [ ] Where Get Airdrop Pass goes, Filip to add. It goes to the buy panel until the pass has a checkout

- remittix-23 Airdrop Pass, the load flicker and a more exciting drop. Filip on 21 Dec after go live, "the site flickers on load", "make this part when parachute drops more EXCITING". Website claude/rtx-airdrop-pass off live 90ded3b
  - [x] Flicker reproduced, two light flashes on a throttled load, the bare page while the script loads and the popup's night faded from 0
  - [x] Flicker fixed, website 2b980a6, preview https://remittix-ld58z2lk4-filip-mravic-s-projects.vercel.app
  - [x] Filip's go live line for the flicker fix ("Push live", 21 Dec). Live from 2b980a6 on remittix-gamma, dpl_CFFuknXa9y1iAiUyKBUMB1zyBYBf, website main fast-forwarded 90ded3b to 2b980a6. The three drops stay off main
  - [x] Three drops on ?drop=1|2|3, website 3e49f3b, preview https://remittix-l4k91yivk-filip-mravic-s-projects.vercel.app, board in briefs/refs/2026-12-21-remittix-21-drop-board.jpg
  - [x] Filip's pick of the drop, 3 Through the camera ("Go with 3 please"), the default in website 35b2ac8, preview https://remittix-d37xgit1k-filip-mravic-s-projects.vercel.app
  - [x] Filip's go live line for that preview ("push drop 3 live", 21 Dec). Live from 35b2ac8 on remittix-gamma, dpl_9oYoFmXxvFWxRSVovUDohG477Pk2, website main fast-forwarded 2b980a6 to 35b2ac8. Client repo not touched
  - [x] Client repo website 221d3a7, "push to repo" (22 Dec), pushed with the lime dot still in it

- remittix-21 RTX Airdrop Pass popup on the front page, animated like the Santa. Leo via Filip on 21 Dec. Brief in briefs/2026-12-21-remittix-21-airdrop-pass.md. Round 2 plan in briefs/2026-12-21-remittix-21-airdrop-redraw.md. Live from website main 90ded3b on https://remittix-gamma.vercel.app (Sky drop, its hero slide in place of the Christmas one), shipped from preview hkksrchfd
  - [x] Leo's mock and words saved to the brief
  - [x] Filip's answers to the kickoff, the hardened eight defaults, taking over now ("yes go, take over now", 21 Dec)
  - [x] Parachute and lime RTX box art in Leo's look, render A of two (16 Weave credits, Filip approved)
  - [x] The popup in the Santa's beats, opening the homepage ahead of the Christmas one
  - [x] Shots at 1920, 1440 and 390, reduced motion, baselint, the page under it unchanged with 0 changed pixels
  - [x] Preview link for Filip
  - [x] /uireview round 1 on the first scene, the halo rings and the 11px phone fee fixed in 2a20c4f
  - [x] Filip's look, the first scene rejected as too thin, another round (12:58)
  - [x] Filip's yes on the round 2 plan, and his answer on the canopy crossing the rim ("Build Sky drop", 13:02)
  - [x] Renders, three pairs approved (GPT Image 2.6 16 credits and Nano Banana Pro 22, both called cartoonish; Nano Banana 2 18, used)
  - [x] The redrawn scene built, website 3fb79b1, shots at 1920, 1440 and 390, baselint, the page under it unchanged
  - [x] Preview link for Filip, https://remittix-qsjeg0501-filip-mravic-s-projects.vercel.app (3fb79b1)
  - [x] Notes round, cloud edges, drop blur, drops floating in, website a34a9ce, preview https://remittix-5xzpg8v0i-filip-mravic-s-projects.vercel.app
  - [x] Filip's pick of the chevron finish, 1 the neon tube, set 56 apart (website 8d1473d)
  - [x] Notes round 2, lime on the wire's lower corners and the softer backdrop glow, website 24891a8, preview https://remittix-grh1my2id-filip-mravic-s-projects.vercel.app
  - [x] The lime wire over the clouds, stronger and glowing, website c600181, preview https://remittix-qfoxpqiu1-filip-mravic-s-projects.vercel.app
  - [x] RTX coins falling in the night and a colour per distant crate, website 4162e96, preview https://remittix-inlr827zd-filip-mravic-s-projects.vercel.app
  - [x] Round 3, fog behind the side banks, token colour crates, random falls, electricity in the clouds, website 4f1473b, preview https://remittix-bko63x65a-filip-mravic-s-projects.vercel.app
  - [x] Bare falling coins, a smooth lime glow, website d3414ac
  - [x] The Airdrop hero slide in place of the Christmas one, the popup flying into it, website 09ffccf, preview https://remittix-mphluguri-filip-mravic-s-projects.vercel.app
  - [x] Falls dealt evenly across both sides, the button reads Get Airdrop Pass, website 90ded3b, preview https://remittix-hkksrchfd-filip-mravic-s-projects.vercel.app
  - [ ] Filip's answer, does the client see chevron finishes 2 and 3 (?chev=2|3)
  - [ ] /uireview on the redraw, no open sev 1 (skipped, Filip's go live line came first)
  - [x] Filip's go live line for the preview, "publish live" on hkksrchfd (21 Dec)
  - [x] Live, website main 90ded3b, https://remittix-gamma.vercel.app
  - [x] Golden screen airdrop-pass-popup
  - [ ] A lime dot sits on the canopy from 0.85s to 1.95s in the live popup, the sparks showing before their burst (drops.ts, immediateRender). Found 22 Dec while porting it to the dashboard, not fixed on the website
  - [ ] The real dashboard address for the button, Filip to add

- remittix-20 Remove the whole wallet popup on /wallet. Filip on 14 Dec ("remove full popup from walelt"). Live from 7d982b7 on https://remittix-gamma.vercel.app/wallet, website main 7d982b7, was 4dec0f7. Client repo website 38ea259
  - [x] WalletIntro and its CSS deleted, /wallet opens on the page on every visit and on ?intro
  - [x] Before and after shots at 1920, 1440 and 390, the new first visit matches the old page under the popup with 0 changed pixels
  - [x] The homepage popup still opens, the build passes, baselint clean
  - [x] Filip's go live line for the preview ("push live", 14 Dec), live as dpl_2zfgqaKdFRz7DJn5N34nKiYaqVRY

- remittix-16 Remove the loading screen on /wallet. Filip on 14 Dec. Live from 4dec0f7 on https://remittix-gamma.vercel.app/wallet, website main 4dec0f7, was d8536d2. Client repo website 27af453
  - [x] The Opening RTX Wallet bar and its charge wait out, the opener lands on its finished state
  - [x] Before and after shots and the preview
  - [x] Filip's go live line, "push it live" (14 Dec)
  - [x] Client repo, "push repo" (14 Dec)

- remittix-14 Do the AMA for the dashboard too. Ask on 10 Dec, baseline live dashboard 5809da7, built on claude/rtx-dash-ama c15eacf, live https://remittix-dashboard-ivory.vercel.app/dashboard from c15eacf, client repo dashboard 90dd6fe
  - [x] The Token Launch card of 26 Nov becomes the RTX Developer AMA, the same event card, Add to calendar with the same invite
  - [x] Three ticks from facts we have, no invented topics
  - [x] Reminder chip off on the dashboard, no room above the card and the third tick says it
  - [x] After the session the slider shows the Golden Ticket alone
  - [x] /uireview, no open sev 1, labels 12px, countdown 14px, the when said once a side
  - [x] Preview link for Filip
  - [x] Go live line from Filip, "Push live", then remittix-dashboard-ivory and the client repo dashboard branch
- remittix-13 Make the AMA popup look nicer with more details, more effort like the rest. Ask on 10 Dec, baseline live ac0834d, built on claude/rtx-dev-ama b8f59c6, live https://remittix-gamma.vercel.app from b8f59c6, website main b8f59c6, client repo website cdf521f
  - [x] Kickoff answers from Filip, "Do it" on the event card plan
  - [ ] From Leo, the developer's name and photo, 3 or 4 topics, where questions go, join link, length
  - [x] Live countdown in place of the fake clock
  - [x] Facts block under the waveform, date, time, your time
  - [x] Reminder chip on the card's corner
  - [x] Hero window, the card takes the window's date strip, which it repeated
  - [x] Preview link for Filip
  - [x] /uireview, no open sev 1, phone window fixed, one sev 3 left
  - [x] Go live line from Filip, "Push live", then website main, remittix-gamma and the client repo
- remittix-12 Change the AMA text to RTX DEVELOPER AMA. Ask on 10 Dec, baseline live 5601303, built on claude/rtx-dev-ama ac0834d, live https://remittix-gamma.vercel.app from ac0834d, client repo website 20ba57c
  - [x] Popup and hero window title, RTX DEVELOPER over AMA
  - [x] Calendar event named RTX Developer AMA
  - [x] Align the rest, hero, small print, format and loading line say RTX developer, no Lead or Voice
  - [x] Go live line from Filip, then website main, remittix-gamma and the client repo
- remittix-11 Lead Developer Voice AMA pop out banner on the website, Saturday 5pm UTC, click saves it to their calendar. Client ask on WhatsApp, 8 Dec 6.30pm, wanted by tomorrow, baseline remittix-website main c3293c8, built on claude/rtx-dev-ama 5601303, live https://remittix-gamma.vercel.app from 5601303, client repo website e344c76
  - [x] Kickoff answers from Filip, hardened plan accepted with "execute immediately"
  - [ ] From Leo, which Saturday, where the AMA happens and its join link, how long
  - [x] On Air popup retitled, player alone, one voice, local time line
  - [x] Add to calendar, Apple file with a 30 minute reminder, Google link, Outlook
  - [x] Hero slide first while it runs, same calendar button
  - [x] Switches itself off at the start, or Join now with a link
  - [x] Preview link for Filip
  - [x] /uireview, no sev 1, card shipped by Filip
  - [x] Go live line from Filip, then website main, remittix-gamma and the client repo
- remittix-9 Make that jumpout homepage animation for the wallet. remittix-website c3293c8 on claude/rtx-wallet-opener, live https://remittix-gamma.vercel.app/wallet, client repo website 7c3047f, remittix-website main c3293c8
  - [x] Kickoff answers from Filip, all defaults, /wallet only, dark screen phone, one opener per session
  - [x] Popup on the Earn opener's beats, the handset dark with the mark lit, flying onto the page's phone
  - [x] One opener per session across the site, none from the homepage, ?intro forces it
  - [x] Checked at 1920, 1440 and 390 in both themes, reduced motion, Tab and Escape, page layout unchanged
  - [x] Preview link to Filip
  - [x] /uireview, no open sev 1, two sev 3 left open, ledger not closed by a card line
  - [x] Filip's "i still need the popup too" after go live, then live, the client repo website branch and remittix-website main
  - [ ] The full APK from Leo, tracked under remittix-10

- remittix-10 Fix the live download button. remittix-website c0770db on claude/rtx-earn-opener, live https://remittix-gamma.vercel.app/wallet, client repo website 2dfa124, remittix-website main c0770db
  - [x] Both Download for Android buttons read Download coming soon until APK.ready, 1812a83
  - [x] Filip overruled coming soon, "dont make coming soon let it dl", "just put it"
  - [x] The 4 Dec chat APK in public/downloads, 26,214,400 bytes, cut off at the upload limit, buttons download again, c0770db
  - [x] Production on remittix-gamma after Filip's "go live", the auto mode check had blocked it
  - [x] Client repo website branch and remittix-website main
  - [ ] The full APK from Leo to replace the cut off copy

- remittix-8 Fix the mystery box too. Dashboard 5809da7 on claude/rtx-markets-payfi, live https://remittix-dashboard-ivory.vercel.app/mystery, client repo dashboard 0aadebe
  - [x] Open button's ETH and BTC cost from the live prices, box still priced in dollars
  - [x] Skeleton of the same width while loading, price unavailable on failure
  - [x] Preview link to Filip
  - [x] Filip opens the link and gives the ship line, then live and the client repo dashboard branch

- remittix-7 Fix the presale and PayFi prices too. Dashboard 7ecf0b8 on claude/rtx-markets-payfi, live https://remittix-dashboard-ivory.vercel.app/dashboard, client repo dashboard 7c4259f
  - [x] Presale Buy panel on live BTC, ETH, SOL and BNB prices, USDT and USDC at one dollar
  - [x] PayFi hero on the same live prices, corridor FX and fees left illustrative
  - [x] Loading skeletons at the same heights, Unavailable with Retry on failure
  - [x] Preview link to Filip
  - [x] Filip's ship line, then live and the client repo dashboard branch
  - [x] Filip decides whether the Mystery box moves off the static prices too, yes, remittix-8

- remittix-6 Markets pairs to BTC, ETH, SOL, BNB, TRX and XRP, with live prices. Dashboard 3b6fc2d on claude/rtx-markets-payfi, live https://remittix-dashboard-ivory.vercel.app/markets, client repo dashboard 67de977
  - [x] Swap the RTX and ETH perpetuals for TRX and XRP, with their marks
  - [x] Filip decides live prices or reseeded indicative ones, live
  - [x] Live prices, candles and book from Binance public market data, with loading and error states
  - [x] Preview link to Filip
  - [x] Filip's ship line, then live and the client repo dashboard branch

- remittix-5 Markets and PayFi tabs in the dashboard, make them look as good as Earn. Dashboard a9aaad1 on claude/rtx-markets-payfi, live https://remittix-dashboard-ivory.vercel.app/markets, client repo dashboard 6f6e446
  - [x] Kickoff answers from Filip, wider layout, Earn tab fixed in the same pass
  - [x] Markets hero, its pair picker drives the terminal
  - [x] PayFi hero, the calculator moves into it
  - [x] Earn tab bands, no pre-launch wording
  - [x] Preview link to Filip
  - [x] /uireview, no open sev 1, three sev 2 left for Filip
  - [x] Filip keeps PayFi as built, golden dashboard-payfi
  - [x] F3 and F4 fixed on Filip's line, one filled button on Markets, the pair table on the ticking prices
  - [x] Filip's ship line, then live and the client repo dashboard branch

- remittix-4 RTX Earn popup to open the site, the way the Golden Ticket did. Website 9e22153 on claude/rtx-earn-opener, live https://remittix-gamma.vercel.app, client repo website 97524a5
  - [x] Kickoff answers from Filip
  - [x] Build the popup and its landing into the Earn slide, remittix-website c06de55 on claude/rtx-earn-opener
  - [x] Redraw the popup's object, the full app window was rejected as too big
  - [x] Build the redraw, the dashboard Earn card and its deposit slider in the popup, remittix-website 29c6e3d
  - [x] Review the rebuilt popup
  - [x] Preview link to Filip
  - [x] Filip's ship line on the review card
  - [x] Live on remittix-gamma and the client repo website branch

- remittix-3 RTX Earn open to everyone banner on the website's front screen. remittix-website 7ac9dd9 on claude/rtx-earn-open-slide, live https://remittix-gamma.vercel.app, client repo website 83ff795
  - [x] Kickoff answers from Filip
  - [x] Direction approved in words, then dropped for a text change on the existing Earn slide
  - [x] First slide of the hero, per Filip
  - [x] Earn slide text says open to everyone, product scene kept
  - [x] Preview link to Filip
  - [x] Filip's ship line, live on remittix-gamma and on the client repo website branch
