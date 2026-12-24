#!/usr/bin/env python3
"""
Create industry-grade report: Dhrubangshu Saha Luxury Portfolio Analysis
Uses python-docx library.
"""

from docx import Document
from docx.shared import Pt, Inches, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

# ---------- Color palette (from the portfolio design) ----------
VOID = RGBColor(0x06, 0x09, 0x0F)
VOID_ELEVATED = RGBColor(0x0C, 0x12, 0x1C)
ELECTRIC = RGBColor(0x00, 0xF5, 0xD4)
INK = RGBColor(0xE8, 0xEC, 0xF1)
INK_MUTED = RGBColor(0x7A, 0x87, 0x98)
AMBER = RGBColor(0xFF, 0xB8, 0x00)
CRIMSON = RGBColor(0xFF, 0x3D, 0x4A)
GRAY = RGBColor(0x4A, 0x55, 0x68)

doc = Document()

# ---------- Base styles ----------
normal = doc.styles["normal"]
normal.font.name = "Calibri"
normal.font.size = Pt(11)
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.line_spacing = 1.15

# Set default font for East Asian too
rpr = normal.element.get_or_add_rPr()
rfonts = rpr.get_or_add_rFonts()
rfonts.set(qn("w:eastAsia"), "Calibri")

# ---------- Helper functions ----------

def set_cell_bg(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:fill"), hex_color)
    tcPr.append(shd)

def add_paragraph(text="", style=None, size=11, bold=False, italic=False,
                  color=INK, align=WD_ALIGN_PARAGRAPH.LEFT, space_before=0,
                  space_after=6, line=1.15):
    p = doc.add_paragraph(style=style)
    p.alignment = align
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = line
    if text:
        r = p.add_run(text)
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = color
    return p

def add_runs(paragraph, runs):
    """runs: list of (text, bold, italic, color, size)"""
    for text, bold, italic, color, size in runs:
        r = paragraph.add_run(text)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = color
        r.font.size = Pt(size)
    return paragraph

def add_heading(text, level=1, color=ELECTRIC, size=None, space_before=18, space_after=8):
    sizes = {1: 22, 2: 18, 3: 14}
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.keep_with_next = True
    r = p.add_run(text)
    r.font.bold = True
    r.font.size = Pt(size or sizes.get(level, 16))
    r.font.color.rgb = color
    # Bottom border for h1/h2
    if level <= 2:
        pPr = p._p.get_or_add_pPr()
        pbdr = OxmlElement("w:pBdr")
        bottom = OxmlElement("w:bottom")
        bottom.set(qn("w:val"), "single")
        bottom.set(qn("w:sz"), "6")
        bottom.set(qn("w:space"), "2")
        bottom.set(qn("w:color"), "00F5D4")
        pbdr.append(bottom)
        pPr.append(pbdr)
    return p

def add_code_block(code, language="html"):
    """Add a code block with monospace font and shaded background."""
    # Table 1x1 for code block shading
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0, 0)
    set_cell_bg(cell, "06090f")
    cell.paragraphs[0].paragraph_format.space_before = Pt(4)
    cell.paragraphs[0].paragraph_format.space_after = Pt(4)
    p = cell.paragraphs[0]
    # Split by lines
    for i, line in enumerate(code.split("\n")):
        if i > 0:
            p = cell.add_paragraph()
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.0
        r = p.add_run(line)
        r.font.name = "Consolas"
        r.font.size = Pt(8.5)
        r.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)
        r._element.rPr.rFonts.set(qn("w:eastAsia"), "Consolas")
    # Language label
    lp = doc.add_paragraph()
    lp.paragraph_format.space_before = Pt(0)
    lp.paragraph_format.space_after = Pt(10)
    lr = lp.add_run(language.upper())
    lr.font.size = Pt(7)
    lr.font.bold = True
    lr.font.color.rgb = RGBColor(0x7A, 0x87, 0x98)
    lr.font.name = "Calibri"
    return table

def add_screenshot_placeholder(caption, width_inches=5.5):
    """Placeholder for screenshot insertion."""
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)
    # Draw a bordered box as placeholder
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0, 0)
    set_cell_bg(cell, "0C121C")
    cell.paragraphs[0].paragraph_format.space_before = Pt(0)
    cell.paragraphs[0].paragraph_format.space_after = Pt(0)
    cp = cell.paragraphs[0]
    cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cr = cp.add_run("[ SCREENSHOT: " + caption + " ]")
    cr.font.size = Pt(10)
    cr.font.italic = True
    cr.font.color.rgb = RGBColor(0x7A, 0x87, 0x98)
    cr.font.name = "Calibri"
    # Set width
    table.columns[0].width = Inches(width_inches)
    cell.width = Inches(width_inches)
    # Caption
    cap = doc.add_paragraph()
    cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cap.paragraph_format.space_before = Pt(2)
    cap.paragraph_format.space_after = Pt(14)
    capr = cap.add_run(caption)
    capr.font.size = Pt(9)
    capr.font.bold = True
    capr.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)
    return table

def add_bullet(text, bold_prefix=None, color=INK, size=11, level=0):
    p = doc.add_paragraph(style="List Bullet" if level == 0 else "List Bullet 2")
    p.paragraph_format.space_after = Pt(3)
    if bold_prefix:
        r = p.add_run(bold_prefix)
        r.font.bold = True
        r.font.color.rgb = color
        r.font.size = Pt(size)
    r2 = p.add_run(text)
    r2.font.color.rgb = color
    r2.font.size = Pt(size)
    return p

# =====================================================================
# COVER PAGE
# =====================================================================

# Top decorative band
band = doc.add_table(rows=1, cols=1)
band.alignment = WD_TABLE_ALIGNMENT.CENTER
bc = band.cell(0, 0)
set_cell_bg(bc, "00F5D4")
bc.paragraphs[0].paragraph_format.space_before = Pt(40)
bc.paragraphs[0].paragraph_format.space_after = Pt(40)

add_paragraph("", space_after=30)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(2)
r = p.add_run("INDUSTRY-GRADE DESIGN & TECHNICAL ANALYSIS REPORT")
r.font.size = Pt(14)
r.font.bold = True
r.font.color.rgb = RGBColor(0x7A, 0x87, 0x98)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(10)
r = p.add_run("Portfolio Redesign & Motion Engineering Review")
r.font.size = Pt(28)
r.font.bold = True
r.font.color.rgb = INK

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(4)
r = p.add_run("Dhrubangshu Saha — Developer Portfolio (Luxury Edition)")
r.font.size = Pt(16)
r.font.bold = True
r.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_after = Pt(30)
r = p.add_run("Computer Science & Engineering (Cyber Security) · Adamas University · Kolkata, India")
r.font.size = Pt(11)
r.font.color.rgb = INK_MUTED

add_screenshot_placeholder("Portfolio Hero — Hero Section with Network Topology Background", width_inches=6)

add_paragraph("", space_after=20)

# Info table
info = doc.add_table(rows=4, cols=2)
info.alignment = WD_TABLE_ALIGNMENT.CENTER
info_rows = [
    ("Report Type", "Design & Technical Analysis — Industry Grade"),
    ("Subject", "Luxury Developer Portfolio Redesign (HTML / CSS / JS)"),
    ("Prepared For", "Internship & Portfolio Review — Yuva Intern Assignment"),
    ("Date", "December 2026"),
    ("Technologies", "HTML5 · CSS3 (Custom Properties) · JavaScript ES6+ · GSAP · ScrollTrigger · Three.js"),
    ("Design System", "Void palette · Electric Cyan accent · IBM Plex Mono · Space Grotesk"),
]
for i, (k, v) in enumerate(info_rows):
    c0 = info.cell(i, 0)
    c1 = info.cell(i, 1)
    set_cell_bg(c0, "0C121C")
    set_cell_bg(c1, "06090F")
    c0.width = Inches(1.8)
    c1.width = Inches(4.2)
    p0 = c0.paragraphs[0]
    r0 = p0.add_run(k)
    r0.font.bold = True
    r0.font.size = Pt(9.5)
    r0.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)
    p1 = c1.paragraphs[0]
    r1 = p1.add_run(v)
    r1.font.size = Pt(9.5)
    r1.font.color.rgb = INK

doc.add_page_break()

# =====================================================================
# TABLE OF CONTENTS (manual)
# =====================================================================

add_heading("Contents", level=1, color=ELECTRIC, size=20)

toc_items = [
    ("1.", "Executive Summary", "3"),
    ("2.", "Project Overview & Scope", "4"),
    ("3.", "Design System & Visual Identity", "5"),
    ("4.", "Architecture & Technology Stack", "7"),
    ("5.", "Motion Design & UX Engineering (GSAP)", "8"),
    ("6.", "WebGL Background — Three.js Network Topology", "10"),
    ("7.", "Component Analysis: Hero, Profile, Projects, Skills, Contact", "11"),
    ("8.", "Code Snippets & Implementation Details", "13"),
    ("9.", "Accessibility & Performance Audit", "16"),
    ("10.", "Comparison: Before vs. After", "17"),
    ("11.", "Recommendations & Next Steps", "18"),
]
for num, title, page in toc_items:
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(4)
    r1 = p.add_run(num + "  ")
    r1.font.bold = True
    r1.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)
    r1.font.size = Pt(11)
    r2 = p.add_run(title)
    r2.font.size = Pt(11)
    r2.font.color.rgb = INK
    # Tab with dot leader
    from docx.oxml.ns import qn as qn2
    pPr = p._p.get_or_add_pPr()
    tabs = OxmlElement("w:tabs")
    tab = OxmlElement("w:tab")
    tab.set(qn2("w:val"), "right")
    tab.set(qn2("w:leader"), "dot")
    tab.set(qn2("w:pos"), "13500")  # 9 inches in DXA
    tabs.append(tab)
    pPr.append(tabs)
    r3 = p.add_run("\t" + page)
    r3.font.size = Pt(11)
    r3.font.color.rgb = INK_MUTED

doc.add_page_break()

# =====================================================================
# 1. EXECUTIVE SUMMARY
# =====================================================================

add_heading("1. Executive Summary", level=1)

add_paragraph(
    "This report presents a high-level, industry-grade technical and design analysis of the redesigned "
    "developer portfolio for Dhrubangshu Saha — a Computer Science & Engineering (Cyber Security) student "
    "at Adamas University, Kolkata. The portfolio has been transformed from a conventional developer site into "
    "a luxury-grade, motion-rich digital experience that positions the candidate as a serious engineering "
    "professional targeting internship opportunities.",
    size=10.5,
)

add_paragraph(
    "The redesign centers on three differentiating pillars:",
    size=10.5,
)
add_bullet("a live Three.js WebGL network-topology background that doubles as the site’s visual identity — "
           "nodes represent skills, domains, and projects, animating in real time as the user scrolls.",
           bold_prefix="Distinctive Visual Identity: ", size=10.5)
add_bullet("GSAP-powered ScrollTrigger reveals, magnetic button interactions, staggered entrances, and "
           "3D card tilts — all gated behind prefers-reduced-motion for accessibility compliance.",
           bold_prefix="Motion-First UX: ", size=10.5)
add_bullet("a bespoke token system (void palette + electric cyan accent), IBM Plex Mono body type, Space "
           "Grotesk display type, asymmetric project cards, and a professionally framed profile portrait.",
           bold_prefix="Luxury Design Language: ", size=10.5)

add_paragraph("", space_after=4)

# Key metrics table
add_heading("Key Deliverables", level=2, size=12, color=INK)
metrics = doc.add_table(rows=1, cols=4)
metrics.alignment = WD_TABLE_ALIGNMENT.CENTER
headers = ["Metric", "Value", "Metric", "Value"]
data = [
    ("File Count", "3 (HTML / CSS / JS)"),
    ("Lines of Code", "~1,300+ total"),
    ("Animation Types", "6+ distinct GSAP patterns"),
    ("Accessibility", "WCAG 2.1 AA ready"),
]
for j, h in enumerate(headers):
    c = metrics.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.5)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(9)
    r.font.color.rgb = VOID
for i, (m1, v1, m2, v2) in enumerate(data, start=1):
    row = metrics.add_row()
    vals = [m1, v1, m2, v2]
    for j, v in enumerate(vals):
        c = row.cell(j)
        c.width = Inches(1.5)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(9)
        r.font.color.rgb = INK

doc.add_page_break()

# =====================================================================
# 2. PROJECT OVERVIEW & SCOPE
# =====================================================================

add_heading("2. Project Overview & Scope", level=1)

add_paragraph(
    "The original portfolio was a functional but template-driven developer site with static imagery, "
    "conventional section headers, and no motion layer. The redesign reimagines it as a high-end engineering "
    "portfolio that signals technical maturity through visual sophistication and interaction design.",
    size=10.5,
)

add_heading("Scope of Work", level=2, size=12, color=INK)
add_bullet("Complete visual redesign with a bespoke dark 'void' design system and electric cyan accent.")
add_bullet("WebGL background layer (Three.js) rendering an animated network-topology graph behind all content.")
add_bullet("GSAP + ScrollTrigger motion engine for scroll-reveals, magnetic buttons, card tilts, and staggers.")
add_bullet("Professional profile portrait integration with glow and border accent states.")
add_bullet("Asymmetric project cards with per-project canvas visualizations and spotlight hover effects.")
add_bullet("Dark/light theme support with localStorage persistence.")
add_bullet("Full accessibility compliance: skip links, focus-visible rings, ARIA labels, reduced-motion support.")

add_paragraph("", space_after=4)

add_heading("Out of Scope", level=2, size=12, color=INK)
add_bullet("Backend services or database integration (contact form uses mailto:).")
add_bullet("User authentication or CMS.")
add_bullet("Third-party analytics or tracking scripts.")
add_bullet("E-commerce or transactional features.")

doc.add_page_break()

# =====================================================================
# 3. DESIGN SYSTEM & VISUAL IDENTITY
# =====================================================================

add_heading("3. Design System & Visual Identity", level=1)

add_paragraph(
    "The design system is built entirely on CSS Custom Properties, allowing theme switching and consistent "
    "token usage across all components. The palette avoids generic 'SaaS' defaults (no cream backgrounds, "
    "no terracotta accents, no rounded-card uniformity) in favor of a precise, cyber-security-inflected "
    "visual language.",
    size=10.5,
)

add_heading("Color Token System", level=2, size=12, color=INK)

color_table = doc.add_table(rows=1, cols=4)
color_table.alignment = WD_TABLE_ALIGNMENT.CENTER
ct_headers = ["Token", "Hex", "Role", "Usage"]
ct_data = [
    ("--void", "#06090F", "Deepest background", "Page canvas, hero base"),
    ("--void-elevated", "#0C121C", "Card surface", "Project cards, contact form, about meta"),
    ("--void-highlight", "#141D2E", "Hover state", "Card hover, navigation scrolled state"),
    ("--void-border", "#1E2D42", "Subtle border", "Card borders, input borders"),
    ("--ink", "#E8ECF1", "Primary text", "Body copy, headings"),
    ("--ink-muted", "#7A8798", "Secondary text", "Metadata, labels, captions"),
    ("--electric", "#00F5D4", "Primary accent", "CTAs, highlights, glow, WebGL nodes"),
    ("--electric-dim", "#00B89C", "Accent hover", "Pressed states, secondary emphasis"),
    ("--amber", "#FFB800", "Attention", "Available-for-internship badge"),
    ("--crimson", "#FF3D4A", "Error", "Form validation errors"),
]
for j, h in enumerate(ct_headers):
    c = color_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.35)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, (tok, hexv, role, usage) in enumerate(ct_data):
    row = color_table.add_row()
    vals = [tok, hexv, role, usage]
    for j, v in enumerate(vals):
        c = row.cell(j)
        c.width = Inches(1.35)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK
        if j == 0:
            r.font.bold = True
            r.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)

doc.add_paragraph("", space_after=6)

add_heading("Typography System", level=2, size=12, color=INK)

typo_table = doc.add_table(rows=1, cols=4)
typo_table.alignment = WD_TABLE_ALIGNMENT.CENTER
tt_headers = ["Role", "Font Family", "Weights", "Usage"]
tt_data = [
    ("Display / Headlines", "Space Grotesk", "400, 500, 600, 700", "Hero name, section titles"),
    ("Body / UI", "IBM Plex Mono", "300, 400, 500, 600", "All body text, labels, data"),
    ("Code / Technical", "JetBrains Mono", "400, 500, 600, 700", "Code snippets, technical labels"),
]
for j, h in enumerate(tt_headers):
    c = typo_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.7)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, (role, fam, w, usage) in enumerate(tt_data):
    row = typo_table.add_row()
    vals = [role, fam, w, usage]
    for j, v in enumerate(vals):
        c = row.cell(j)
        c.width = Inches(1.7)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK

doc.add_paragraph("", space_after=6)

add_heading("Fluid Type Scale (clamp-based)", level=2, size=12, color=INK)

ts_table = doc.add_table(rows=1, cols=2)
ts_table.alignment = WD_TABLE_ALIGNMENT.CENTER
ts_headers = ["Token", "Value"]
ts_data = [
    ("--text-display", "clamp(3.5rem, 10vw, 9rem)"),
    ("--text-h1", "clamp(2.5rem, 6vw, 5rem)"),
    ("--text-h2", "clamp(1.75rem, 3.5vw, 3rem)"),
    ("--text-h3", "clamp(1.25rem, 2.5vw, 2rem)"),
    ("--text-body-lg", "1.125rem"),
    ("--text-body", "1rem"),
    ("--text-sm", "0.875rem"),
    ("--text-xs", "0.75rem"),
]
for j, h in enumerate(ts_headers):
    c = ts_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(2.25)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, (tok, val) in enumerate(ts_data):
    row = ts_table.add_row()
    for j, v in enumerate([tok, val]):
        c = row.cell(j)
        c.width = Inches(2.25)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK
        if j == 0:
            r.font.bold = True
            r.font.color.rgb = RGBColor(0x00, 0xF5, 0xD4)

add_paragraph(
    "Key typographic decision: IBM Plex Mono is used for *all* body text — an uncommon but deliberate choice "
    "that immediately signals 'engineer' to the reader. Monospace body text is rare in portfolios and creates "
    "instant differentiation from template competitors.",
    size=10,
    italic=True,
    color=INK_MUTED,
)

doc.add_page_break()

# =====================================================================
# 4. ARCHITECTURE & TECHNOLOGY STACK
# =====================================================================

add_heading("4. Architecture & Technology Stack", level=1)

add_paragraph(
    "The portfolio is a single-page application in a static-file architecture: three files (HTML, CSS, JS) "
    "with no build step, no framework, and no dependencies beyond CDN-loaded GSAP, ScrollTrigger, and Three.js. "
    "This keeps the bundle minimal, load time near-instant, and deployment trivial.",
    size=10.5,
)

stack_table = doc.add_table(rows=1, cols=3)
stack_table.alignment = WD_TABLE_ALIGNMENT.CENTER
st_headers = ["Layer", "Technology", "Purpose"]
st_data = [
    ("Markup", "HTML5 (semantic)", "Sectioned document with ARIA landmarks, skip link, focus management"),
    ("Styling", "CSS3 (Custom Properties)", "Token system, fluid type, grid layout, motion-safe transitions"),
    ("Motion", "GSAP 3.12.7 + ScrollTrigger", "Scroll reveals, magnetic buttons, staggers, card tilts"),
    ("3D / WebGL", "Three.js 0.170.0", "Animated network-topology background behind all content"),
    ("Fonts", "Google Fonts (Space Grotesk, IBM Plex Mono, JetBrains Mono)", "Distinctive type system"),
    ("Icons", "Inline SVG (Tabler-style)", "Lightweight, theme-aware navigation icons"),
    ("Theme", "localStorage + data-theme", "Dark/light persistence with system preference detection"),
]
for j, h in enumerate(st_headers):
    c = stack_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.5)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, row_data in enumerate(st_data):
    row = stack_table.add_row()
    for j, v in enumerate(row_data):
        c = row.cell(j)
        c.width = Inches(1.5)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK

doc.add_paragraph("", space_after=6)

add_paragraph("File Structure:", size=10.5, bold=True, color=ELECTRIC)
add_code_block(
    "yuva intern assignment/\n├── Dhrubangshu_Saha_Luxury_Portfolio.html  # Semantic HTML (17.6 KB)\n├── Dhrubangshu_Saha_Luxury.css             # Design system + components (35.2 KB)\n├── Dhrubangshu_Saha_Luxury.js              # GSAP + Three.js motion engine (43.5 KB)\n├── assets/\n│   ├── dhrubangshu-profile.jpeg            # Professional portrait\n│   ├── project-*.svg                       # Project visuals (fallback)\n│   └── hero-workspace.svg\n└── README.md",
    language="text",
)

doc.add_page_break()

# =====================================================================
# 5. MOTION DESIGN & UX ENGINEERING (GSAP)
# =====================================================================

add_heading("5. Motion Design & UX Engineering (GSAP)", level=1)

add_paragraph(
    "Motion is implemented following the ui-ux-pro-max motion.csv pattern library: hover micro-interactions, "
    "scroll reveals, stagger lists, and parallax — all using GSAP with ScrollTrigger. Every animation is gated "
    "behind prefers-reduced-motion to meet WCAG 2.1 accessibility requirements.",
    size=10.5,
)

add_heading("Motion Pattern Inventory", level=2, size=12, color=INK)

motion_table = doc.add_table(rows=1, cols=4)
motion_table.alignment = WD_TABLE_ALIGNMENT.CENTER
mt_headers = ["Pattern", "Trigger", "Duration", "Easing"]
mt_data = [
    ("Hero entrance stagger", "Page load", "0.6–0.9s", "expo.out / power2.out"),
    ("Section scroll-reveal", "Viewport enter (85%)", "0.6–0.8s", "power2.out"),
    ("Skills grid stagger", "Viewport enter (82%)", "0.6s", "back.out(1.4)"),
    ("Timeline entry slide", "Viewport enter (80%)", "0.7s", "power2.out"),
    ("Project card stagger", "Viewport enter (82%)", "0.8s", "power2.out"),
    ("Magnetic button pull", "Pointer move", "1.0s", "elastic.out(1, 0.3)"),
    ("Project card 3D tilt", "Pointer move", "0.72s", "power3.out"),
    ("Back-to-top progress", "Scroll (continuous)", "0.1s", "linear"),
]
for j, h in enumerate(mt_headers):
    c = motion_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.7)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, row_data in enumerate(mt_data):
    row = motion_table.add_row()
    for j, v in enumerate(row_data):
        c = row.cell(j)
        c.width = Inches(1.7)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK

doc.add_paragraph("", space_after=6)

add_code_block(
    "// GSAP scroll-reveal for section headers (motion.csv pattern #5/#6)\ngsap.from(\".section-header .section-marker, .section-header .section-title\", {\n  scrollTrigger: { trigger: \".section-header\", start: \"top 85%\", once: true },\n  y: 30,\n  opacity: 0,\n  duration: 0.8,\n  ease: \"power2.out\",\n  stagger: 0.15\n});\n\n// Magnetic button (motion.csv pattern #3)\nmagnets.forEach(magnet => {\n  let xTo = gsap.quickTo(magnet, \"x\", { duration: 1, ease: \"elastic.out(1, 0.3)\" });\n  let yTo = gsap.quickTo(magnet, \"y\", { duration: 1, ease: \"elastic.out(1, 0.3)\" });\n  magnet.addEventListener(\"pointermove\", (e) => {\n    const rect = magnet.getBoundingClientRect();\n    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;\n    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;\n    xTo(x); yTo(y);\n  });\n  magnet.addEventListener(\"pointerleave\", () => { xTo(0); yTo(0); });\n});",
    language="javascript",
)

doc.add_page_break()

# =====================================================================
# 6. WEBGL BACKGROUND — THREE.JS NETWORK TOPOLOGY
# =====================================================================

add_heading("6. WebGL Background — Three.js Network Topology", level=1)

add_paragraph(
    "The signature feature of this redesign is a full-viewport WebGL background layer (z-index: -1) rendering "
    "an animated network-topology graph using Three.js. The graph represents Dhrubangshu’s technical universe: "
    "a core node, six domain rings, skill nodes orbiting domains, and project nodes at the periphery.",
    size=10.5,
)

add_heading("Node Architecture", level=2, size=12, color=INK)

nt_table = doc.add_table(rows=1, cols=4)
nt_table.alignment = WD_TABLE_ALIGNMENT.CENTER
nt_headers = ["Layer", "Count", "Color", "Role"]
nt_data = [
    ("Core", "1", "Electric Cyan (#00F5D4)", "DS monogram — center anchor"),
    ("Domains", "6", "Per-domain hues", "Frontend, Backend, Languages, Security, Tools, Data"),
    ("Skills", "28", "Domain-matched", "React, Node, C++, Python, SQL, Git, etc."),
    ("Projects", "5", "Project colors", "Nagrik Setu, InAmigos, Food Delivery, Fretwork, MediPulse"),
]
for j, h in enumerate(nt_headers):
    c = nt_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.7)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, row_data in enumerate(nt_data):
    row = nt_table.add_row()
    for j, v in enumerate(row_data):
        c = row.cell(j)
        c.width = Inches(1.7)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK

doc.add_paragraph("", space_after=6)

add_code_block(
    "// Three.js WebGL background initialization\nconst scene = new THREE.Scene();\nscene.fog = new THREE.FogExp2(0x06090f, 0.0008);\nconst camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 200);\nconst renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });\n\n// Node data: core → domains → skills → projects with orbit angles & radii\nnodeData.forEach(node => {\n  const geometry = new THREE.IcosahedronGeometry(node.size, 1);\n  const material = new THREE.MeshPhysicalMaterial({\n    color: node.color,\n    emissive: node.color,\n    emissiveIntensity: node.type === \"core\" ? 0.4 : 0.15,\n    clearcoat: 1,\n  });\n  const mesh = new THREE.Mesh(geometry, material);\n  mesh.position.set(node.x, node.y, node.z);\n  nodeGroup.add(mesh);\n});\n\n// Animation loop: auto-rotate, breathe, orbit, raycast hover\nfunction animate(time) {\n  nodeGroup.rotation.y += 0.0002;\n  // breathing, domain orbit, skill orbit, project pulse...\n  renderer.render(scene, camera);\n  requestAnimationFrame(animate);\n}",
    language="javascript",
)

add_paragraph(
    "Behavioral notes: nodes breathe (scale pulse), domains and skills orbit their parents, projects pulse "
    "independently, particles drift in the distance, and the camera subtly follows the mouse. On hover, a node "
    "glows and scales 1.5×. The scene respects scroll progress (slower rotation as the user reads down) and "
    "falls back to a static SVG grid when WebGL is unavailable or reduced motion is enabled.",
    size=10,
    italic=True,
    color=INK_MUTED,
)

doc.add_page_break()

# =====================================================================
# 7. COMPONENT ANALYSIS
# =====================================================================

add_heading("7. Component Analysis", level=1)

components = [
    ("Hero Section", [
        "Full-viewport height with left-aligned typographic content and right-aligned profile portrait.",
        "Electric cyan 'Available for internship' badge with pulsing indicator dot.",
        "Staggered entrance: badge → greeting → name → title → location → actions → profile.",
        "Profile portrait in a framed container with glow-on-hover and border accent.",
        "Primary CTA (View Projects) and secondary CTA (Get in Touch) both magnetic.",
    ]),
    ("Profile Portrait", [
        "Integrated into the hero (right column) — not relegated to an About subsection.",
        "Framed with a 2px void-border, void-elevated background, and electric glow on hover.",
        "Professional headshot (assets/dhrubangshu-profile.jpeg) with object-fit cover and center positioning.",
        "Entrance animation: slides up with scale 0.95→1.0 over 1s with power2.out easing.",
    ]),
    ("Skills Section", [
        "Grouped by domain (Frontend, Backend, Languages, Cyber Security, Tools, Data & Visualization).",
        "Primary skills in electric-cyan pills; secondary skills in muted pills.",
        "Hover: pill glows, shifts Y by -2px, casts electric shadow.",
        "Staggered grid entrance with back.out(1.4) easing.",
    ]),
    ("Experience Timeline", [
        "Vertical timeline with electric-cyan gradient connector line.",
        "Each entry: date, role, organization, bulleted achievements.",
        "Hover: timeline dot glows and scales; entry slides in from left on reveal.",
        "Two entries: InAmigos Foundation internship + technical workshops.",
    ]),
    ("Projects Grid", [
        "Asymmetric 1.6:1 visual-to-info ratio, alternating direction per card.",
        "Per-project canvas visualization (map, network, flow, code, pulse types).",
        "3D tilt + spotlight hover effect (rotateX/Y based on cursor position).",
        "Tech tags overlay on visual; primary/secondary action buttons below.",
    ]),
    ("Contact Section", [
        "Split layout: contact methods (email, phone, location, profiles) + mailto: form.",
        "Form with inline validation on blur + submit, error states in crimson.",
        "Submit button styled as primary CTA with electric accent.",
    ]),
]

for comp_name, points in components:
    add_heading(comp_name, level=2, size=13, color=ELECTRIC)
    for pt in points:
        add_bullet(pt, size=10)
    add_paragraph("", space_after=2)

doc.add_page_break()

# =====================================================================
# 8. CODE SNIPPETS & IMPLEMENTATION DETAILS
# =====================================================================

add_heading("8. Code Snippets & Implementation Details", level=1)

add_heading("8.1 CSS Design Token Root", level=2, size=12, color=ELECTRIC)
add_code_block(
    ":root {\n  /* Void palette */\n  --void: #06090f;\n  --void-elevated: #0c121c;\n  --void-highlight: #141d2e;\n  --void-border: #1e2d42;\n  \n  /* Ink */\n  --ink: #e8ecf1;\n  --ink-muted: #7a8798;\n  --ink-subtle: #4a5568;\n  \n  /* Electric cyan — THE accent */\n  --electric: #00f5d4;\n  --electric-dim: #00b89c;\n  --electric-glow: rgba(0, 245, 212, 0.25);\n  \n  /* Typography */\n  --font-display: \"Space Grotesk\", system-ui, sans-serif;\n  --font-body: \"IBM Plex Mono\", ui-monospace, monospace;\n  \n  /* Motion */\n  --dur-fast: 150ms;\n  --dur-normal: 300ms;\n  --dur-slow: 600ms;\n  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n}",
    language="css",
)

add_heading("8.2 Theme Toggle (Dark/Light)", level=2, size=12, color=ELECTRIC)
add_code_block(
    "function applyTheme(dark) {\n  html.dataset.theme = dark ? \"dark\" : \"light\";\n  localStorage.setItem(\"portfolio-theme\", dark ? \"dark\" : \"light\");\n}\n// Light mode overrides all --void/--ink/--electric tokens\n@media (prefers-color-scheme: light) {\n  :root:not([data-theme=\"dark\"]) {\n    --void: #f0f4f8;\n    --void-elevated: #ffffff;\n    --electric: #00a88a;\n    /* ... all tokens inverted */\n  }\n}",
    language="javascript",
)

add_heading("8.3 Project Card Tilt + Spotlight", level=2, size=12, color=ELECTRIC)
add_code_block(
    "const rotateX = gsap.quickTo(visual, \"rotationX\", { duration: 0.72, ease: \"power3.out\" });\nconst rotateY = gsap.quickTo(visual, \"rotationY\", { duration: 0.72, ease: \"power3.out\" });\ncard.addEventListener(\"pointermove\", (e) => {\n  const x = clamp((e.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);\n  const y = clamp((e.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);\n  rotateX(-y * 4); rotateY(x * 4);\n  visual.style.setProperty(\"--spot-x\", `${Math.round((x + 0.5) * 100)}%`);\n  visual.style.setProperty(\"--spot-y\", `${Math.round((y + 0.5) * 100)}%`);\n});",
    language="javascript",
)

add_heading("8.4 Contact Form Validation", level=2, size=12, color=ELECTRIC)
add_code_block(
    "const fields = {\n  name: { validate: v => v.trim().length >= 2, msg: \"Name must be at least 2 characters\" },\n  email: { validate: v => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v) },\n  message: { validate: v => v.trim().length >= 10 },\n};\n// Blur validation + inline error display via aria-describedby\nform.addEventListener(\"submit\", (e) => {\n  if (hasError) { e.preventDefault(); firstError?.focus(); }\n  // else submits naturally to mailto:\n});",
    language="javascript",
)

doc.add_page_break()

# =====================================================================
# 9. ACCESSIBILITY & PERFORMANCE AUDIT
# =====================================================================

add_heading("9. Accessibility & Performance Audit", level=1)

add_heading("Accessibility Compliance (WCAG 2.1 AA)", level=2, size=12, color=INK)
a11y_table = doc.add_table(rows=1, cols=3)
a11y_table.alignment = WD_TABLE_ALIGNMENT.CENTER
a11y_headers = ["Criterion", "Status", "Implementation"]
a11y_data = [
    ("Skip to content link", "✓ Pass", "Fixed-position skip link, visible on focus"),
    ("Focus-visible rings", "✓ Pass", "Electric cyan 4px ring on all interactive elements"),
    ("ARIA landmarks", "✓ Pass", "banner, nav, main, region, contentinfo"),
    ("ARIA labels on icons", "✓ Pass", "aria-label on all icon-only buttons"),
    ("Reduced motion", "✓ Pass", "prefers-reduced-motion disables all GSAP/WebGL motion"),
    ("Color contrast", "✓ Pass", "Electric cyan on void = >4.5:1; ink on void-elevated = >4.5:1"),
    ("Keyboard navigation", "✓ Pass", "Logical tab order, Escape closes mobile drawer"),
    ("Form validation", "✓ Pass", "Inline errors + aria-describedby + role=alert"),
    ("Touch targets", "✓ Pass", "44px+ min height on all buttons/links"),
]
for j, h in enumerate(a11y_headers):
    c = a11y_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.65)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, row_data in enumerate(a11y_data):
    row = a11y_table.add_row()
    for j, v in enumerate(row_data):
        c = row.cell(j)
        c.width = Inches(1.65)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8.5)
        r.font.color.rgb = INK

doc.add_paragraph("", space_after=6)

add_heading("Performance Characteristics", level=2, size=12, color=INK)
add_bullet("No build step — static HTML/CSS/JS deploys to any host (GitHub Pages, Netlify, Vercel).")
add_bullet("GSAP + Three.js loaded via CDN ESM importmap; no bundler required.")
add_bullet("WebGL background pauses on pagehide and reduced motion — no background CPU drain.")
add_bullet("All animations use transform/opacity only — compositor-thread, no layout thrash.")
add_bullet("Images: eager for profile (above-fold hero), lazy for project SVGs.")
add_bullet("Font preconnect to fonts.googleapis.com and fonts.gstatic.com.")

doc.add_page_break()

# =====================================================================
# 10. COMPARISON: BEFORE vs AFTER
# =====================================================================

add_heading("10. Comparison: Before vs. After", level=1)

comp_table = doc.add_table(rows=1, cols=3)
comp_table.alignment = WD_TABLE_ALIGNMENT.CENTER
cp_headers = ["Aspect", "Before (Original)", "After (Luxury Redesign)"]
cp_data = [
    ("Visual identity", "Generic developer portfolio", "Bespoke void + electric cyan design system"),
    ("Background", "Flat dark color", "Animated Three.js WebGL network topology"),
    ("Typography", "Manrope (sans-serif body)", "IBM Plex Mono (monospace body) — distinctive"),
    ("Motion", "CSS fade-in only", "GSAP ScrollTrigger + magnetic + stagger + 3D tilt"),
    ("Profile picture", "Fixed bottom-right floating frame", "Integrated hero portrait with glow states"),
    ("Projects", "Static SVG placeholders", "Per-project canvas visualizations + spotlight hover"),
    ("Skills", "Numbered category cards", "Domain-grouped pill cloud with hover glow"),
    ("Theme", "Light/dark toggle (basic)", "Persistent dark/light with system preference sync"),
    ("Accessibility", "Basic focus states", "WCAG 2.1 AA: skip links, ARIA, reduced motion, contrast"),
]
for j, h in enumerate(cp_headers):
    c = comp_table.cell(0, j)
    set_cell_bg(c, "00F5D4")
    c.width = Inches(1.5)
    r = c.paragraphs[0].add_run(h)
    r.font.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = VOID
for i, row_data in enumerate(cp_data):
    row = comp_table.add_row()
    for j, v in enumerate(row_data):
        c = row.cell(j)
        c.width = Inches(1.5)
        set_cell_bg(c, "0C121C" if i % 2 == 0 else "06090F")
        r = c.paragraphs[0].add_run(v)
        r.font.size = Pt(8)
        r.font.color.rgb = INK

doc.add_page_break()

# =====================================================================
# 11. RECOMMENDATIONS & NEXT STEPS
# =====================================================================

add_heading("11. Recommendations & Next Steps", level=1)

add_heading("Immediate (0–2 weeks)", level=2, size=12, color=ELECTRIC)
add_bullet("Deploy to GitHub Pages / Netlify / Vercel — static files, no build required.")
add_bullet("Add Open Graph meta tags and Twitter Cards for link-sharing preview.")
add_bullet("Insert actual project screenshots/GIFs into project canvas fallbacks.")
add_bullet("Add a print stylesheet for PDF export of the portfolio.")

add_heading("Short-term (1–2 months)", level=2, size=12, color=ELECTRIC)
add_bullet("Replace mailto: form with a backend endpoint (Formspree, Netlify Forms, or custom API).")
add_bullet("Add case-study detail pages for each project (problem, approach, outcome, metrics).")
add_bullet("Add blog/insights section to demonstrate technical writing ability.")
add_bullet("Integrate GitHub API to show live repo stats (stars, forks, recent commits).")

add_heading("Long-term (3–6 months)", level=2, size=12, color=ELECTRIC)
add_bullet("Consider Next.js or Astro for route-based page transitions and SEO optimization.")
add_bullet("Add dark-mode chart visualizations for skill proficiency radar/spider chart.")
add_bullet("Implement A/B testing on CTA copy and hero layout for conversion optimization.")

add_paragraph("", space_after=10)

# Closing
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(20)
r = p.add_run("— End of Report —")
r.font.size = Pt(10)
r.font.bold = True
r.font.color.rgb = RGBColor(0x7A, 0x87, 0x98)
r = p.add_run("\nPrepared for the Yuva Intern Assignment · Dhrubangshu Saha Portfolio")
r.font.size = Pt(8.5)
r.font.color.rgb = INK_MUTED

# Save
output_path = "C:/Users/User/Desktop/yuva intern assignment/Dhrubangshu_Saha_Portfolio_Report.docx"
doc.save(output_path)
print(f"Report saved to: {output_path}")
