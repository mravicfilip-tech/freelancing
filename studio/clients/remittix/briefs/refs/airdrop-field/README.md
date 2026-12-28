# The Airdrop Pass landing field

The bullseye field behind the dashboard's Airdrop Pass popup (remittix-24). A Blender render, no
credits spent. Needs a Python 3.13 environment with `bpy`, `numpy` and `pillow`.

1. Run `python field.py <state> 100 48 <absolute path>/g_<state>.png` for `off`, `r1`, `r2`, `r3` and `land`. About 3 minutes each on 4 cores.
2. The shipped picture has three marker lamps painted out, the outer left and right ones beside the popup's title and the front right one on the ticket's tear.
3. Run `python layers.py g <dashboard>/public/airdrop`. It writes the unlit field and what each light adds to it. `layers_s.py` writes the small set for the card.
