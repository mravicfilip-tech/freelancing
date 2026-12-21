# remittix-21 Sky drop, notes on preview qsjeg0501 (website 3fb79b1)

Filip on 21 Dec, over 1920 shots of the preview, one after another.

1. "fade clouds better". Boxed, the outer edges of the side cloud banks, left of the ticket and
   right of it. Each bank stops on a straight vertical line where the frame clips it and the
   10% side fade of `.ai__sky` and `.ai__laps` cuts it.
2. "blur these better". Boxed, the two distant drops beside the title, left at the ticket's top
   left corner and right at its top right. They read sharp (`.ai__far`, blur 1.2px and 1.8px) and
   the same side fade slices them on a vertical line.

## Proposed fix, both notes, waiting on Filip's go

- The side banks and laps run past the frame into the night and each fades to nothing on its own
  oval mask, so no cloud ends on a straight line. The frame clips nothing on the sides.
- The distant drops blur to about 3px, the farthest to about 4px, a little dimmer, and sit inside
  the frame clear of any side fade.
- Nothing else moves. Shots at 1920, 1440 and 390 before and after.
