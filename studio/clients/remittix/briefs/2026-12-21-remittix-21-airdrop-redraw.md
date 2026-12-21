# remittix-21 Airdrop Pass, round 2, the redraw

Filip on 21 Dec at 12:58, over a 1920 shot of the first scene with the ticket, the button and the
small print boxed in red. He said "more effort on this part, on the airdrop, make it more
interesting, more detailed scenery, bigger baloon/airdrop, more exciting - lets go another round
completely". Logged as REJECTED in taste.md the same turn.

## Where it stands

- Website repo mravicfilip-tech/remittix-website, branch claude/rtx-airdrop-pass at 2a20c4f, off
  main 7d982b7. Nothing of it is live. The preview remittix-rayutby41 shows ecf3438, the first scene.
- The first scene lives in `src/components/FigmaHero/airdrop/` (AirdropIntro, AirdropTicket,
  content.ts) and `public/airdrop/parachute.webp`. The opener wiring in FigmaHero.tsx,
  ticketVariant.ts and xmas/content.ts stays as it is.
- /uireview round 1 on the first scene. The sev 1 (the halo's hard rings) and the sev 2 (the
  11px fee on a phone) are fixed in 2a20c4f. Open sev 3 are F3 to F7 in
  `.state/ledger/remittix-21.json`. F3 is fixed on the way in this round, the button takes no
  focus or click until it has risen in.
- Art on hand. Render A is the parachute in the first scene. Render B, the second parachute of
  the first pair, is in `briefs/refs/2026-12-21-airdrop-render-b.webp`. The RTX coin of the
  Christmas scene is an SVG in `xmas/GiftScene.tsx` near line 78.
- Weave model GPT Image 2.6, id 96f53e1c-465d-44d6-90fd-38bcb9fada66, 8 credits a run at
  1152x1536, high, transparent png. Quote every run and get Filip's Approve through a prompt first.

## The direction, Sky drop (approved)

Filip approved it at 13:02 with "Build Sky drop", the button that also answers line 1, so the canopy
crosses the ticket's top rim. Build it as written.

Leo's ticket stays, since it is the client's design, and becomes a window on a sky full of
drops. The reference is our own Christmas popup, which Filip accepted. It has one big hero object
in the Golden Ticket finish, props that leave the frame, coins and chips round it, and light that
fades to nothing.

It refuses a new card, any change to the title, badge, button or small print, flat clip art, a
ground band under the box, and the hot air balloon reading of "baloon".

1. The hero parachute grows from about 300 to about 560 units wide, and its canopy crown crosses
   the ticket's top rim by about 40 units, at least 24 units clear of the title. To make room
   the ticket widens from 800 to about 880 units and the button and small print move down about
   70 units, still inside the 1078 unit frame. This moves layout and needs its own answer.
2. Scenery in three depths.
   - Back, inside the ticket. A deeper sky, a soft violet cloud bank low in the window, two small
     clouds passing slowly and fine star dust.
   - Middle, across the boxed area. A cloud bank each side of the ticket, partly behind it and
     lapping over its lower corners, each fading to nothing at its edges. Three small distant
     drops from render B, at 18 to 30 percent and softened, falling at different speeds on a loop.
   - Front. The hero parachute and box, then the coins.
3. Motion, about 4.2s to rest, the Santa's length.
   - From 0s the night, then the cloud banks part from the middle by 6 to 8 percent each way and
     the distant drops start falling.
   - At 0.25s the ticket rises and traces in on the electric wire, as now.
   - At 0.8s the hero drops in fast from above the frame with its canopy closed, squeezed to 55
     percent wide.
   - At 1.25s the canopy snaps open on a spring with a puff of light, the fall brakes, and it
     sways down.
   - At 2.4s it touches down. The box squashes, a ring of light runs out across the ticket and
     fades to 0, the wire surges, three to five RTX coins pop out of the box on arcs and settle in
     a slow orbit, and the chevrons pulse down.
   - From 2.8s the badge, title, button and small print rise in, as now.
   - At rest the hero bobs and sways, the clouds drift, a distant drop falls every few seconds,
     the coins orbit and the wire surges every 3.2s.
   - Reduced motion opens on the last frame with no loop.
4. Art, two renders, 16 Weave credits, each approved before it runs.
   - The hero, closer and richer. Canopy panels in violet and lavender with a satin sheen and
     seams, harness straps, the box in Leo's yellow lime with the Remittix mark embossed, in the
     Golden Ticket finish.
   - A cloud set. Three violet night clouds lit from above, soft edged, on transparent.
   - Free. The distant drops from render B and the coins from the Christmas coin.
5. Kept as is. Leo's words, the Optional badge with the fee, the indigo View in dashboard to
   #login, one popup per session, ?xmas for the Christmas popup, closing fades to the page.
6. Done means a preview at 1920, 1440 and 390, the page under it unchanged, and /uireview with
   no open sev 1.

## The next session

Starts fresh from this file, tasks.md and the client rules, on claude/rtx-airdrop-pass. The
/uireview ledger for remittix-21 needs Filip's "drop remittix-21" line before the redraw gets its
own round 1.
