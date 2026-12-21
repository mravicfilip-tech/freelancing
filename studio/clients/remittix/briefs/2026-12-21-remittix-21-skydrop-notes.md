# remittix-21 Sky drop, notes on preview qsjeg0501 (website 3fb79b1)

Filip on 21 Dec, over 1920 shots of the preview, one after another.

1. "fade clouds better". Boxed, the outer edges of the side cloud banks, left of the ticket and
   right of it. Each bank stops on a straight vertical line where the frame clips it and the
   10% side fade of `.ai__sky` and `.ai__laps` cuts it.
2. "blur these better". Boxed, the two distant drops beside the title, left at the ticket's top
   left corner and right at its top right. They read sharp (`.ai__far`, blur 1.2px and 1.8px) and
   the same side fade slices them on a vertical line.
3. "execute these lines better". Boxed, the three chevrons on the stub (`.aat__chev`, flat
   `#cdc3ff` strokes 9 units wide with round caps). Leo's three down chevrons stay, only their
   execution changes. Beside the photoreal crate and clouds they read as flat clip art (inferred).
4. "these kinda float in randomly". Boxed, the empty night above the left distant drop, at 1920 on
   a tall window. Each drop falls in a column as tall as the popup frame (`.ai__fall`, translateY
   -22% to 104%), so it appears out of nothing at the frame's top edge, mid screen, instead of
   falling in from the top of the sky. Filip then, "they just pop up from a faded random spot in
   full opacity, theres no animation to it". The loop starts mid fall (negative delays) the moment
   the popup opens, at a fixed 0.6 opacity, so each drop is simply there, with no entrance.

## Proposed fix, all four notes, waiting on Filip's go

- The side banks and laps run past the frame into the night and each fades to nothing on its own
  oval mask, so no cloud ends on a straight line. The frame clips nothing on the sides.
- The distant drops (notes 2 and 4) move out of the frame into the full screen night and float
  in. None shows when the popup opens. From about 0.6s, one at a time about 1.2s apart, each comes
  in from above the window at 0 opacity, small and soft as if far off, and over its first second
  fades up, grows a little and sharpens while it sways down. Near the bottom it fades back to 0
  before it leaves, then the next pass starts from the top. They stay beside the popup, blur to
  about 3px, the farthest to about 4px, with no side fade slicing them.
- The chevrons are micro detail, so they go on one numbered board of three, built in the real
  popup, and Filip answers with a number.
  1. Neon tube. A white hot core with an indigo glow, like the crate's light strip, and a pulse
     of light running down the three.
  2. Machined metal. Brushed titanium with a bevel and a hot edge, like the crate's corner guards,
     and a glint passing down them.
  3. Light trail. Each chevron brightest at its point and fading to nothing at both tips, with a
     soft glow, per the 11 Dec rule that light never ends on an edge.
- Nothing else moves. Shots at 1920, 1440 and 390 before and after.

## Built, 21 Dec

Filip "and go execute all". Website a34a9ce, preview remittix-5xzpg8v0i. Clouds on their own oval
masks past the frame, drops in a full screen night layer floating in from 0.6s, chevrons on
`?chev=1|2|3` with 3 as the default until a pick. Also hidden the hero until its 0.8s drop, it
peeked in at the top of a short window before. The page under the popup matches 7d982b7.

## Round 2 notes, 21 Dec, on the chevron pick

Built first, Filip's pick "bring the chevrons closer together, use option 1", website 8d1473d, the
neon tube chevrons 56 apart. Not yet on a preview.

5. "this glow here needs to be better executed". Boxed, three patches of night left of the title,
   right of the title and far left of the ticket, at 2000 by 1019. All three sit on the edge of the
   backdrop's violet oval (`.ai .lsi__backdrop`, `radial-gradient(46% 38% at 50% 60%, rgb(106 76
   255 / 24%), transparent 72%)`). It falls in a straight line from 24% to nothing, so where it
   reaches zero it reads as a faint contour.
6. "can we make this part have lime green part?". Boxed, the clouds lapping over the ticket's lower
   left and lower right corners, either side of the crate.

## Proposed fix, notes 5 and 6, waiting on Filip's go

- Note 5. The backdrop glow becomes a wider oval that eases out over many stops to nothing at its
  rim, with no straight falloff, so no contour shows anywhere on the night.
- Note 6, Filip's answer, "I want the lime to be on the stroke/electric border that kinda overflows
  on the clouds as shadow barely". So a second electric wire in lime on the same outline, shown
  only round the two lower corners by a soft mask and fading into the violet wire along the bottom
  and the sides, surging with it. Its light reaches the lapping clouds at 10 to 15% at most and
  fades to nothing. No lime on the clouds themselves. Taste entry 14:30. Superseded below.
- Note 6, first proposal (superseded). The README keeps lime `#D9F24E` to corner marks and the countdown dot, and the crate is
  the one exception, from Leo's art. Lime in the clouds is Filip's ruling to make. Proposed as the
  crate's own light, a soft lime underglow on the cloud bottoms nearest the crate, strongest beside
  it and gone by the ticket's corners, rising with the crate's landing light at 2.4s. Logged as a
  taste ruling once Filip says go.

## Round 2 built, 21 Dec

Filip "Go on both". Website 24891a8, preview remittix-grh1my2id. A second electric wire in lime on
the ticket's outline, masked to its two lower corners, its light on the lapping clouds at 13% at
most from 0.9s. The backdrop's violet oval widened to 72% by 64% and eased over eight stops to
nothing. Baselint clean. The page under the popup matches 7d982b7, once the payout scene's two
state flake was ruled out (env.md).

## Round 3 notes, 21 Dec, on preview inlr827zd (website 4162e96)

7. "they should be more blurred when entering the clouds". Built at website 2c1f1d0 or later, a fog
   oval under each side bank with a 9px backdrop blur.
8. "use diff colors for the boxes". The green, indigo and orange of the wallet cards read as dark
   and alike. A board of three sets in `refs/2026-12-21-remittix-21-crate-colours-board.png`, 1
   token colours (USDT green, ETH blue, BTC orange), 2 neon (hot pink, cyan, amber), 3 precious
   metal (gold, silver, rose gold). Waiting on a number.
9. "and randomize their dropping more". The drops and coins fall in fixed lanes on fixed loops.
10. "clouds should have outburts of electricity". Boxed, the indigo glows already in the cloud art,
    in the left bank and the right.

## Proposed fix, notes 9 and 10, waiting on Filip's go

- Note 9. Each pass of a drop or a coin picks a new lane on its side of the popup, a new speed,
  size and sway, and waits a random 0 to 3s before it starts, so no two passes repeat.
- Note 10. Every 1.5 to 4s, at random, one cloud flashes from inside, a white and indigo glow at one
  of the electric spots in the art, with a short crackle of the wire's electricity on its edge,
  gone in about 0.3s. Now and then a second flash follows it. Clouds in the ticket included. None
  under reduced motion.
