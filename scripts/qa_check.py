from pptx import Presentation
from pptx.util import Emu

EMU_PER_IN = 914400
# Rough average character width as a fraction of font size (in points), for Trebuchet-like fonts.
AVG_CHAR_WIDTH_FACTOR = 0.52
LINE_HEIGHT_FACTOR = 1.22

p = Presentation('output/bilan-commercial-2026-07-13.pptx')

issues = []
for si, slide in enumerate(p.slides, 1):
    for shape in slide.shapes:
        if not shape.has_text_frame:
            continue
        tf = shape.text_frame
        full_text = tf.text
        if not full_text.strip():
            continue
        w_in = shape.width / EMU_PER_IN
        h_in = shape.height / EMU_PER_IN
        # find max font size used in this text frame (pt)
        max_size = 0
        for para in tf.paragraphs:
            for run in para.runs:
                if run.font.size is not None:
                    max_size = max(max_size, run.font.size.pt)
        if max_size == 0:
            max_size = 12  # default assumption
        char_w_in = (max_size * AVG_CHAR_WIDTH_FACTOR) / 72
        chars_per_line = max(1, int(w_in / char_w_in)) if char_w_in > 0 else 999
        # count intended line breaks
        para_count = len(tf.paragraphs)
        needed_lines = 0
        for para in tf.paragraphs:
            ptext = ''.join(r.text for r in para.runs) or para.text
            n = max(1, -(-len(ptext) // chars_per_line)) if ptext else 1
            needed_lines += n
        line_h_in = (max_size * LINE_HEIGHT_FACTOR) / 72
        needed_h_in = needed_lines * line_h_in
        if needed_h_in > h_in * 1.05:  # 5% tolerance
            issues.append({
                'slide': si,
                'text': full_text[:70].replace('\n', ' | '),
                'box_w_in': round(w_in, 2),
                'box_h_in': round(h_in, 2),
                'font_pt': max_size,
                'needed_h_in': round(needed_h_in, 2),
                'chars_per_line_est': chars_per_line,
            })

print(f"Total potential overflow issues: {len(issues)}")
for it in issues:
    print(it)
