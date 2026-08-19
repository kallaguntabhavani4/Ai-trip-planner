# generate_pptx.py
import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette
    COLOR_BG = RGBColor(7, 9, 19)          # Deep obsidian #070913
    COLOR_CARD = RGBColor(15, 21, 38)       # Dark slate card #0F1526
    COLOR_GOLD = RGBColor(245, 158, 11)     # Warm Gold #F59E0B
    COLOR_WHITE = RGBColor(243, 244, 246)   # Crisp White #F3F4F6
    COLOR_MUTED = RGBColor(148, 163, 184)   # Muted slate #94A3B8
    COLOR_EMERALD = RGBColor(16, 185, 129)  # Emerald green #10B981
    COLOR_ROSE = RGBColor(244, 63, 94)      # Rose accent #F43F5E

    def set_slide_background(slide):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = COLOR_BG

    def add_slide_header(slide, title_text, category_text="AERO-TRIP AI 2.0 • FULL-STACK AI SYSTEM"):
        cat_shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.4), Inches(4.5), Inches(0.35))
        cat_shape.fill.solid()
        cat_shape.fill.fore_color.rgb = RGBColor(30, 41, 59)
        cat_shape.line.color.rgb = COLOR_GOLD

        tf_cat = cat_shape.text_frame
        p_cat = tf_cat.paragraphs[0]
        p_cat.text = category_text
        p_cat.font.size = Pt(10)
        p_cat.font.bold = True
        p_cat.font.color.rgb = COLOR_GOLD

        title_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.85), Inches(11.7), Inches(0.7))
        tf_title = title_box.text_frame
        p_title = tf_title.paragraphs[0]
        p_title.text = title_text
        p_title.font.size = Pt(26)
        p_title.font.bold = True
        p_title.font.color.rgb = COLOR_WHITE

    # SLIDE 1: PURE GRAND TITLE SLIDE
    slide1 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide1)

    # Center Hero Box
    hero_card = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.5), Inches(1.2), Inches(10.333), Inches(5.1))
    hero_card.fill.solid()
    hero_card.fill.fore_color.rgb = COLOR_CARD
    hero_card.line.color.rgb = COLOR_GOLD

    tf_hero = hero_card.text_frame
    tf_hero.word_wrap = True

    # Category Pill
    p_cat1 = tf_hero.paragraphs[0]
    p_cat1.text = "⚡ FULL-STACK AI TRAVEL ENGINE"
    p_cat1.alignment = PP_ALIGN.CENTER
    p_cat1.font.size = Pt(14)
    p_cat1.font.bold = True
    p_cat1.font.color.rgb = COLOR_GOLD
    p_cat1.space_after = Pt(24)

    # Main Project Title
    p_t1 = tf_hero.add_paragraph()
    p_t1.text = "AERO-TRIP AI"
    p_t1.alignment = PP_ALIGN.CENTER
    p_t1.font.size = Pt(54)
    p_t1.font.bold = True
    p_t1.font.color.rgb = COLOR_WHITE
    p_t1.space_after = Pt(16)

    # Tagline / Subtitle
    p_s1 = tf_hero.add_paragraph()
    p_s1.text = "Advanced Personalized AI Trip Planning & Dynamic Itinerary Optimization System"
    p_s1.alignment = PP_ALIGN.CENTER
    p_s1.font.size = Pt(20)
    p_s1.font.color.rgb = COLOR_MUTED
    p_s1.space_after = Pt(28)

    # Tech Stack Tags Footer
    p_f1 = tf_hero.add_paragraph()
    p_f1.text = "React.js  •  Node.js Express REST API  •  Anthropic Claude AI  •  Open-Meteo REST API  •  Vercel Cloud"
    p_f1.alignment = PP_ALIGN.CENTER
    p_f1.font.size = Pt(13)
    p_f1.font.bold = True
    p_f1.font.color.rgb = COLOR_GOLD

    # SLIDE 2: Project Links & Overview
    slide2 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide2)
    add_slide_header(slide2, "Project Resources & Access Links")

    links_card = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(11.733), Inches(5.2))
    links_card.fill.solid()
    links_card.fill.fore_color.rgb = COLOR_CARD
    links_card.line.color.rgb = COLOR_GOLD

    tfl = links_card.text_frame
    tfl.word_wrap = True

    link_items = [
        ("🌐 Live Cloud Application URL", "https://ai-trip-planner-chi-mauve.vercel.app", "Deployed 24/7 on Vercel Serverless Platform for instant worldwide access."),
        ("🐙 GitHub Code Repository", "https://github.com/kallaguntabhavani4/Ai-trip-planner", "Complete source code including React frontend, Express API backend, and setup documentation."),
        ("🔒 Enterprise Security Architecture", "Backend Secret Isolation", "Anthropic Claude API keys are strictly server-side (server/.env) with zero client leaks."),
        ("📱 Multi-Device Compatibility", "Mobile-First Responsive Design", "Tested across 320px to 1440px+ screens (Smartphones, Tablets, Laptops, Desktops).")
    ]

    for idx, (lt, lu, ld) in enumerate(link_items):
        p1 = tfl.paragraphs[0] if idx == 0 else tfl.add_paragraph()
        p1.text = lt + " ──> " + lu
        p1.font.size = Pt(15)
        p1.font.bold = True
        p1.font.color.rgb = COLOR_GOLD

        p2 = tfl.add_paragraph()
        p2.text = ld
        p2.font.size = Pt(12)
        p2.font.color.rgb = COLOR_WHITE
        p2.space_after = Pt(12)

    # SLIDE 3: Problem Statement
    slide3 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide3)
    add_slide_header(slide3, "Problem Statement — Key Pain Points in Travel Planning")

    problems = [
        ("🚨 Fragmented Research", "Travelers spend 5+ hours jumping across blogs, map apps, and travel sites to piece together an itinerary."),
        ("🌧️ Sudden Weather Disruptions", "Rain or heatwaves frequently ruin outdoor plans when itineraries lack real-time weather adaptation."),
        ("🚕 Disorganized Routing & Transit", "Randomly generated spots cause travelers to backtrack across cities, wasting fuel, time, and money."),
        ("💸 Budget Overruns & Hidden Costs", "Lack of itemized expenditure estimates leads to unexpected financial overspending during trips."),
        ("⚠️ Client-Side Security Leaks", "Many simple AI web apps leak secret AI API keys directly inside browser client source code.")
    ]

    for i, (p_title, p_desc) in enumerate(problems):
        y_pos = 1.6 + (i * 1.05)
        box = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(y_pos), Inches(11.733), Inches(0.95))
        box.fill.solid()
        box.fill.fore_color.rgb = COLOR_CARD
        box.line.color.rgb = COLOR_ROSE if i == 4 else COLOR_GOLD

        tf = box.text_frame
        tf.word_wrap = True
        p1 = tf.paragraphs[0]
        p1.text = p_title
        p1.font.size = Pt(15)
        p1.font.bold = True
        p1.font.color.rgb = COLOR_GOLD

        p2 = tf.add_paragraph()
        p2.text = p_desc
        p2.font.size = Pt(12)
        p2.font.color.rgb = COLOR_WHITE

    # SLIDE 4: Proposed Solution
    slide4 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide4)
    add_slide_header(slide4, "Proposed Solution — AERO-TRIP AI Engine")

    solutions = [
        ("⚡ 3-Second AI Generation", "Generates complete personalized day-wise itineraries tailored to destination, budget, duration, and interests in under 3 seconds."),
        ("🎟️ Boarding Pass Ticket UI", "Elevates user experience with an intuitive travel-ticket visual theme featuring flight codes, timeline cards, and gold accents."),
        ("🌦️ Weather & Spatial Intelligence", "Automatically clusters nearby spots and adapts outdoor/indoor activities based on live destination weather forecast metrics."),
        ("🔐 Decoupled Architecture", "Implements a secure server-side API proxy isolating all AI prompts, schema parsing, and API keys strictly on Node.js backend.")
    ]

    for i, (s_title, s_desc) in enumerate(solutions):
        col = i % 2
        row = i // 2
        x_pos = 0.8 if col == 0 else 6.8
        y_pos = 1.7 + (row * 2.6)

        box = slide4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x_pos), Inches(y_pos), Inches(5.7), Inches(2.4))
        box.fill.solid()
        box.fill.fore_color.rgb = COLOR_CARD
        box.line.color.rgb = COLOR_GOLD

        tf = box.text_frame
        tf.word_wrap = True
        p1 = tf.paragraphs[0]
        p1.text = s_title
        p1.font.size = Pt(16)
        p1.font.bold = True
        p1.font.color.rgb = COLOR_GOLD
        p1.space_after = Pt(8)

        p2 = tf.add_paragraph()
        p2.text = s_desc
        p2.font.size = Pt(13)
        p2.font.color.rgb = COLOR_WHITE

    # SLIDE 5: Key Features & Innovations
    slide5 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide5)
    add_slide_header(slide5, "Key Features & System Innovations")

    features = [
        "🎟️ Boarding Pass Ticket Design System with Morning, Afternoon & Evening timeline cards",
        "🔐 Backend-Only Secure AI Proxy ensuring zero API key exposure in client source code",
        "🌦️ Weather-Aware Planning with live Open-Meteo REST API temperature & precipitation alerts",
        "📍 Spatial Route Clustering grouping nearby spots to minimize transit time & travel costs",
        "💰 Smart Expenditure Breakdown across 5 itemized cost categories with auto savings",
        "🔄 Dynamic Trip Replanning on-the-fly when budget, duration, or travel style change",
        "💬 Context-Aware AI Assistant answering packing, dining, photography, and timing questions",
        "💾 Persistent Database Storage supporting trip saving, loading, and deletion library"
    ]

    card5 = slide5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(11.733), Inches(5.2))
    card5.fill.solid()
    card5.fill.fore_color.rgb = COLOR_CARD
    card5.line.color.rgb = COLOR_GOLD

    tf5 = card5.text_frame
    tf5.word_wrap = True

    for idx, feat in enumerate(features):
        p = tf5.paragraphs[0] if idx == 0 else tf5.add_paragraph()
        p.text = feat
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = COLOR_WHITE
        p.space_after = Pt(10)

    # SLIDE 6: System Architecture
    slide6 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide6)
    add_slide_header(slide6, "System Architecture & End-to-End Data Flow")

    arch_box = slide6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(11.733), Inches(5.2))
    arch_box.fill.solid()
    arch_box.fill.fore_color.rgb = COLOR_CARD
    arch_box.line.color.rgb = COLOR_GOLD

    tf6 = arch_box.text_frame
    tf6.word_wrap = True

    arch_steps = [
        ("1. React Frontend Client (Vite)", "Captures user destination, budget, duration, travellers, and interests in responsive Boarding Pass UI."),
        ("2. Express REST API Backend (Node.js)", "Validates input criteria, enforces CORS, and safely executes server-side operations."),
        ("3. Anthropic Claude AI Engine", "Constructs structured prompt JSON with activity location tags, timing notes, and packing checklist."),
        ("4. Open-Meteo Weather REST API", "Geocodes destination coordinates and retrieves live forecast temperature and precipitation probabilities."),
        ("5. Persistent Database Engine", "Saves user trips to persistent disk storage with memory & /tmp fallbacks for cloud serverless environments.")
    ]

    for idx, (step_t, step_d) in enumerate(arch_steps):
        p1 = tf6.paragraphs[0] if idx == 0 else tf6.add_paragraph()
        p1.text = step_t
        p1.font.size = Pt(15)
        p1.font.bold = True
        p1.font.color.rgb = COLOR_GOLD

        p2 = tf6.add_paragraph()
        p2.text = step_d
        p2.font.size = Pt(12)
        p2.font.color.rgb = COLOR_WHITE
        p2.space_after = Pt(8)

    # SLIDE 7: Technology Stack
    slide7 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide7)
    add_slide_header(slide7, "Technology Stack & Development Ecosystem")

    stacks = [
        ("Frontend UI Framework", "React.js, Tailwind CSS v4, Lucide Icons, Vite"),
        ("Backend Server API", "Node.js, Express.js REST API, CORS, Dotenv"),
        ("Artificial Intelligence", "Anthropic Claude AI (claude-3-5-sonnet & Intelligent Fallback Engine)"),
        ("External APIs", "Open-Meteo Weather & Geocoding REST API"),
        ("Database Storage", "Persistent JSON File Database with OS Temp Directory Fallback"),
        ("Cloud Deployment", "Vercel Cloud Serverless Engine + GitHub Automated CI/CD")
    ]

    for i, (st_t, st_d) in enumerate(stacks):
        y_pos = 1.6 + (i * 0.9)
        box = slide7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(y_pos), Inches(11.733), Inches(0.8))
        box.fill.solid()
        box.fill.fore_color.rgb = COLOR_CARD
        box.line.color.rgb = COLOR_GOLD

        tf = box.text_frame
        tf.word_wrap = True
        p1 = tf.paragraphs[0]
        p1.text = st_t + " ──> " + st_d
        p1.font.size = Pt(14)
        p1.font.bold = True
        p1.font.color.rgb = COLOR_WHITE

    # SLIDE 8: Smart Budget Engine
    slide8 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide8)
    add_slide_header(slide8, "Smart Expenditure & Cost-Reduction Engine")

    b_box1 = slide8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(5.7), Inches(5.2))
    b_box1.fill.solid()
    b_box1.fill.fore_color.rgb = COLOR_CARD
    b_box1.line.color.rgb = COLOR_GOLD
    tf_b1 = b_box1.text_frame
    tf_b1.word_wrap = True

    pb1_1 = tf_b1.paragraphs[0]
    pb1_1.text = "📊 5-Category Itemized Breakdown"
    pb1_1.font.size = Pt(16)
    pb1_1.font.bold = True
    pb1_1.font.color.rgb = COLOR_GOLD
    pb1_1.space_after = Pt(10)

    cats = [
        "🏨 Accommodation (40% allocation)",
        "🍽️ Food & Dining (28% allocation)",
        "🚌 Transportation (15% allocation)",
        "🎟️ Activities & Entry (12% allocation)",
        "🛍️ Shopping & Misc (5% allocation)"
    ]
    for c in cats:
        p = tf_b1.add_paragraph()
        p.text = "• " + c
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_WHITE
        p.space_after = Pt(8)

    b_box2 = slide8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.7), Inches(5.7), Inches(5.2))
    b_box2.fill.solid()
    b_box2.fill.fore_color.rgb = COLOR_CARD
    b_box2.line.color.rgb = COLOR_EMERALD
    tf_b2 = b_box2.text_frame
    tf_b2.word_wrap = True

    pb2_1 = tf_b2.paragraphs[0]
    pb2_1.text = "💡 Auto Cost-Reduction Recommendations"
    pb2_1.font.size = Pt(16)
    pb2_1.font.bold = True
    pb2_1.font.color.rgb = COLOR_EMERALD
    pb2_1.space_after = Pt(10)

    recs = [
        "WITHIN BUDGET (Emerald Badge) vs OVER BUDGET (Rose Badge) automatic calculation.",
        "When trip cost > allocated budget, system automatically generates itemized cheaper alternatives.",
        "Example Switch: 4-Star Resort → Boutique Heritage Homestay near city center.",
        "Calculated Savings: Itemized savings displayed in ₹ (INR) (e.g. Save ₹3,500)."
    ]
    for r in recs:
        p = tf_b2.add_paragraph()
        p.text = "• " + r
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_WHITE
        p.space_after = Pt(8)

    # SLIDE 9: Weather & Spatial Optimization
    slide9 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide9)
    add_slide_header(slide9, "Weather-Aware Route Optimization Engine")

    w_box1 = slide9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(5.7), Inches(5.2))
    w_box1.fill.solid()
    w_box1.fill.fore_color.rgb = COLOR_CARD
    w_box1.line.color.rgb = COLOR_GOLD
    tf_w1 = w_box1.text_frame
    tf_w1.word_wrap = True

    pw1_1 = tf_w1.paragraphs[0]
    pw1_1.text = "🌦️ Weather-Aware Scheduling"
    pw1_1.font.size = Pt(16)
    pw1_1.font.bold = True
    pw1_1.font.color.rgb = COLOR_GOLD
    pw1_1.space_after = Pt(10)

    w_items = [
        "Rain Probability >50%: System automatically replaces open beach activities with covered heritage museums, art galleries, and indoor cafes.",
        "Peak Heat Alerts (>32°C): Schedules outdoor walking tours early morning & late evening, reserving midday for indoor rest & dining."
    ]
    for w in w_items:
        p = tf_w1.add_paragraph()
        p.text = "• " + w
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_WHITE
        p.space_after = Pt(10)

    w_box2 = slide9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.7), Inches(5.7), Inches(5.2))
    w_box2.fill.solid()
    w_box2.fill.fore_color.rgb = COLOR_CARD
    w_box2.line.color.rgb = COLOR_GOLD
    tf_w2 = w_box2.text_frame
    tf_w2.word_wrap = True

    pw2_1 = tf_w2.paragraphs[0]
    pw2_1.text = "📍 Geographic Proximity Clustering"
    pw2_1.font.size = Pt(16)
    pw2_1.font.bold = True
    pw2_1.font.color.rgb = COLOR_GOLD
    pw2_1.space_after = Pt(10)

    s_items = [
        "Spatial Clustering: Activities are grouped into geographic clusters (e.g. North Goa spots on Day 1, Central Goa on Day 2).",
        "Transit Efficiency: Minimizes inter-city transit distance, saving fuel expenditure and reducing travel fatigue."
    ]
    for s in s_items:
        p = tf_w2.add_paragraph()
        p.text = "• " + s
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_WHITE
        p.space_after = Pt(10)

    # SLIDE 10: Conclusion & Future Scope
    slide10 = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_background(slide10)
    add_slide_header(slide10, "Conclusion & Future Enhancements")

    c_card = slide10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.7), Inches(11.733), Inches(5.2))
    c_card.fill.solid()
    c_card.fill.fore_color.rgb = COLOR_CARD
    c_card.line.color.rgb = COLOR_GOLD

    tfc = c_card.text_frame
    tfc.word_wrap = True

    c_points = [
        "🌟 Conclusion:",
        "  AERO-TRIP AI successfully replaces hours of manual research with an intelligent, weather-aware, full-stack travel engine.",
        "",
        "🚀 Future Enhancements Roadmap:",
        "  1. ✈️ Direct Flight & Hotel booking API integration (Skyscanner / Amadeus)",
        "  2. 👥 Multi-user collaborative group itinerary editing",
        "  3. 🗺️ Offline interactive map routing with GPS navigation markers",
        "  4. 🌐 Multi-language regional localization for global travelers"
    ]

    for idx, pt in enumerate(c_points):
        p = tfc.paragraphs[0] if idx == 0 else tfc.add_paragraph()
        p.text = pt
        if pt.startswith("🌟") or pt.startswith("🚀"):
            p.font.size = Pt(16)
            p.font.bold = True
            p.font.color.rgb = COLOR_GOLD
            p.space_after = Pt(4)
        else:
            p.font.size = Pt(13)
            p.font.color.rgb = COLOR_WHITE
            p.space_after = Pt(6)

    output_path = r"C:\Users\BHAVANI\Downloads\AERO_TRIP_AI_Title_Presentation.pptx"
    prs.save(output_path)
    print(f"SUCCESS: Grand Title presentation saved to {output_path}")

if __name__ == "__main__":
    create_presentation()
