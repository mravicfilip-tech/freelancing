# Remittix round 2 notes, 4 Dec 2026

Filip's notes on the wallet slide and the Earn screen, in the order he sent them.

1. Wallet hero slide. "The slider design is good but needs to be more better designed, polished,
   premium, this looks dull and boring. Like 50% polish, go more." Touches remittix-website 9b1abe5.
2. Wallet page. "Build the wallet page too." Touches remittix-website, the /wallet route the slide
   links to.
3. Dashboard Earn screen. "The dashboard looks boring too, build like slider, do something
   interactive." Touches the dashboard e63212b, the Earn hero.

Plan, one pass
- 1 keeps the direction and finishes the object. A real handset (metal frame, glass, thickness),
  a premium wallet screen (ink balance card with a sparkline, coin rows with change, a heads up
  notification), the brand's orbit rings behind with real coins riding them, icon chips and a
  download card with a progress ring.
- 2 reuses the finished stage beside the download block, then install steps, a short about and a
  safety line. Copy marked for Leo. The APK path is ready for the full file.
- 3 turns the Earn hero into an interactive earnings calculator in the slider's card language,
  using the real pool rates from remittix-earn, with Start earning beside it.

4. Wallet page hero. "Ew", with the BTC coin and the broken orbit ends boxed, then "this just looks
   fully messy, I mean the hero page", then "center the content, make it all 1 line, remove
   paragraph and put phone in between, make this idea look good and work more on the design".
   Filip picked the phone between the title and the download. Done in remittix-website 9698e07.
   The slide keeps its orbits, now drawn closed.
5. Wallet page phone and cards. "Remove this shine", "make mockup look realistic" with the status
   bar boxed, "make these cards full color with white text", "randomize the colors" and "reduce
   stroke on icon" on the download check. Done in remittix-website bd01a14. The glare is gone from
   the phone in the slide and the page, the page's phone has no wire, the three small cards are
   green, indigo and orange on the page only, and the ring is lighter in both.
6. Wallet app screen. "Work on app design more, get inspo from" the AHAI DOMA wallet prototype,
   "make it with our tokens, make it 1:1 more if needed", and a link to the wallet page. Done in
   remittix-website 7fb7ab7. The phone's screen takes the reference's portfolio layout in a 375
   wide phone's pixels (balance card with day change and three actions, tabs, search, holdings and
   activity in glass lists, floating tab bar) in the RTX dashboard's dark tokens, dark in both site
   themes. Its gauge hero and teal stay out. The other client's name stays out of the Remittix code.
   The link waits on the preview hold, so the pushed hash goes instead.
7. Previews. "previews on, deploy wallet page". Filip lifted the preview hold in his own words. The
   website deploys to the Vercel project remittix, which has no password or Vercel login on its
   previews, as before.
8. Notification coin. "use the lime green here", the Remittix coin in the heads up boxed. Done in
   remittix-website 9e37d24.
9. Tabs. "doesnt seem center to me", the Assets, Watchlist, History tabs boxed. Flat they measured
   1px each side; once the phone turns in 3D the picked tab met the ring. Each tab is now a fixed
   30px row with its label centred, with 3.5px round it. Done in 9e37d24.
10. Polish. "doesnt have that level of polish with gradients and backgrounds like Doma has". The
    ground takes five pools of light and grain, every surface a top highlight and soft gradient,
    Send a lit indigo, the picked tab a lit white. Done in 9e37d24.
11. Orbits. "add back these lines but behind the phone and better execute them somehow". Back on
    /wallet, and on both stages the rings and coins sit wholly behind the phone, fading to their far
    side, the inner ring in the 8 on 8 dash. Done in 9e37d24.
12. Download card. "less of a shadow here", under the download card on the dark page. Its two deep
    layers (55% and 60% black, 44px down) are one short layer now, dark theme only. Done in
    remittix-website 19ae12e, previewed at remittix-mui0nb934.
13. Orbit coins. "remove bevels", the ETH coin on the ring boxed. The four orbit coins are flat discs
    in their own colours with only a soft drop shadow, and ETH and USDT moved round the ring so all
    four stand clear of the cards at rest. Done in remittix-website 7dbb952, previewed at
    remittix-90euagi17.
14. Bevels and nav on /wallet. "you hallucinated and added bevels on top whole cards and ui for
    this page", "neither does the navigation look like that". The homepage bar moved into SiteNav,
    which the hero and /wallet both render, and the /wallet cards are the homepage's flat cards
    (a fill at 12px, no ring, shadow or lit edge). Done in remittix-website 887874f.
15. Hero cards. "do cards like i told you here... keep the phone as is though", the homepage
    slide's three small cards boxed. They are full colour with white type on both stages now, with
    no bevel on any card of the slide, and the phone is unchanged. Done in 887874f.
16. Android icon. "add android circle icon", the Download for Android button's end boxed. Both
    download buttons end in a disc with the Android head. Done in 887874f, previewed at
    remittix-cx3t5zsbj.
17. Lower sections. "execute the 2nd screenshot content better idk what is this AI slop garbage",
    the steps, about with facts and the safety line. A redraw, so proposed in words first, on the
    homepage's How to buy and Audits sections. Filip said "build". The steps are the How to buy
    band with a phone scene per step, the about is the Audits band with the five facts on its
    lattice and the download and safety line under it. Done in remittix-website 966aef6,
    previewed at remittix-7n51y26fn.
18. Phone highlights. "I see no comments done here about the bevels", then "where is this comment
    done?". Every card outside the phone is flat in 887874f. The top edges left are inside the
    phone's app screen, kept under "keep the phone as is". Asked whether to strip them too.
19. Hero button intro. "this button has a weird intro animation", "https://remittixpresale.io/
    check this", the hero's Download the RTX Wallet boxed. Recorded frame by frame on the new
    production (remittix-gamma) and on remittixpresale.io, the same on both. The button fades in
    at 94% scale and 16px low, holds there about 1.5s, then jumps to full size. Cause, the
    entrance tween (scale and y, back.out) fights the button's own CSS transition on transform,
    so the transform only lands when the timeline clears its props. Filip said "go". The
    transition is off for the intro and the slide swap, and the props clear when the pill lands,
    so it pops in once and settles in about 0.7s. Done in remittix-website 40dac87, previewed at
    remittix-b02ah8u99. remittixpresale.io keeps the bug until the client takes this code.
20. About facts. "add icons here and more spacing", the top of the facts lattice on /wallet
    boxed. Filip said "go". An Audits style glyph above each label (Android head, tag, calendar,
    download tray, gift) and the Audits cell padding, 40px above and 44px below. Done in
    remittix-website 40dac87, previewed at remittix-b02ah8u99.
Ship line for 40dac87. "push this to live", after the b02ah8u99 preview link. Production is
remittix-r0e41w0am on remittix-gamma, checked live for the button intro and the facts.
Also found. remittix-site.vercel.app is pinned to an older build of project remittix (its hero
opens on RTX Earn Is LIVE!), not the production deployed on the ship line.
21. Client repo. "push this to the proper repos site and dashboard". The proper repo is
    mravicfilip-tech/remittix, one branch per app. Dashboard pushed at 169ab2f, the same tree as
    the live e6f110d with the client's HANDOVER.md kept. The website branch there is the Token
    Launch line (Golden Ticket popup, On Air), which the live wallet line never had, so a copy
    would have deleted it. Filip picked merging onto it. Merged in remittix-website 48f6e03 on
    claude/wallet-on-token-launch, slides Wallet, Golden Ticket, RTX Earn, globe, bars, chest, a
    first visit still opens on the Golden Ticket where its popup lands. Previewed at
    remittix-9uq955qo4. Push to the client branch waits on the ship line.
22. Other repos. "push them to rtx-dash and rtx-site repos too". Read as the ship line for
    48f6e03, so the client repo website branch is at ebcdc80. No rtx-dash or rtx-site repo is
    visible, not in the session's repo list, not on Vercel, and add_repo under mravicfilip-tech
    finds neither. Asked Filip for the owner and name.
23. Dashboard Markets and PayFi. The client, forwarded by Filip at 15:21, "Also can you now look
    at sorting out the markets and payfi tabs in the dashboard just make them look a lot better
    same as how you have done earn". Live baseline is remittix-dashboard-ivory at e6f110d. Both
    tabs open on the plain ProductHero band (pill, title, body, button), where Earn has the
    interactive hero in the slider's card. Task remittix-5, kickoff sent.
