# Design Guidelines: Os Lusíadas Epic Game

## Design Approach
**Reference-Based:** Drawing from epic gaming experiences like *God of War*, *Assassin's Creed*, and *Sea of Thieves* websites. Combines dramatic storytelling with Portuguese Age of Discovery aesthetics - ornate baroque details, nautical navigation elements, and classical maritime typography.

## Typography
- **Display Font:** IM Fell English SC or Cinzel (Google Fonts) - for epic titles and chapter headings
- **Body Font:** Crimson Text - elegant serif for narrative content
- **Accent Font:** Pirata One - for nautical/adventure callouts
- **Hierarchy:** Hero titles (text-6xl to text-8xl), section headers (text-4xl to text-5xl), body (text-lg), captions (text-sm)

## Layout & Spacing
**Core Units:** Use Tailwind spacing of 4, 8, 12, 16, 24 (p-4, gap-8, mb-12, py-16, mt-24)
- Container: max-w-7xl with px-6
- Vertical rhythm: Section padding py-16 (mobile) to py-24 (desktop)
- Card spacing: gap-6 to gap-8 between elements

## Component Library

**Navigation**
- Fixed header with translucent background (backdrop-blur-lg)
- Compass-inspired logo position
- Navigation links with ornate separators (| or •)
- Prominent "Jogar Agora" CTA button

**Hero Section** (Full viewport 90vh)
- Dramatic maritime battle scene backdrop image
- Centered epic title with decorative baroque borders (CSS pseudo-elements)
- Subtitle with Camões quote in italic Crimson Text
- Two CTAs: Primary "Começar Aventura" + Secondary "Ver Trailer" with blurred backgrounds (backdrop-blur-md bg-white/10)
- Animated scroll indicator (anchor icon)

**Chapter/Canto Grid** (3 columns desktop, 1 mobile)
- Ornate card design with aged parchment aesthetic
- Each card: illustration, chapter number (Roman numerals), title, excerpt
- Hover: subtle lift effect (translate-y)

**Features Section** (2-column alternating layout)
- Left: Feature description with baroque bullet points
- Right: Game screenshot or concept art
- Alternate image/text sides for visual rhythm

**Character Showcase** (Horizontal scroll carousel)
- Large character portraits with naval backgrounds
- Character names in display font
- Role/description overlay on hover
- Navigation arrows styled as ship helm wheels

**Gameplay Timeline** (Vertical with nautical rope connector)
- Journey milestones connected by decorative rope/anchor line
- Alternating left/right card placement
- Icons: compass, ship, sword, quill for different gameplay types

**Testimonials/Reviews** (3 columns)
- Quote format with large decorative quotation marks
- Player avatar, name, star rating
- Background: subtle wave pattern

**CTA Section** (Full-width dramatic)
- Ocean sunset background image
- Large centered heading + subheading
- Primary CTA with glowing effect suggestion
- Supporting text about cross-platform availability

**Footer** (Rich, multi-column)
- Column 1: Logo + tagline + social links
- Column 2: Quick links (Sobre, Personagens, Gameplay)
- Column 3: Suporte (FAQ, Contato, Comunidade)
- Column 4: Newsletter signup with ornate border
- Bottom: Copyright, language selector (PT/EN), privacy links
- Background: Deep navy with subtle compass rose watermark

## Key Design Elements
- **Borders:** Ornate baroque-style frames using CSS borders/shadows
- **Accent Graphics:** Compass roses, rope knots, wave patterns as decorative elements
- **Cards:** Elevated with shadows, subtle aged paper texture backgrounds
- **Buttons:** Rounded (rounded-lg), prominent with nautical brass/gold accent feel in positioning
- **Dividers:** Decorative wave or rope patterns between sections

## Images
**Required Images:**
1. **Hero:** Epic naval battle scene - Portuguese caravel ships in stormy seas, dramatic lighting (1920x1080 min)
2. **Feature Screenshots:** 4-5 gameplay images showing combat, navigation, storytelling moments
3. **Character Portraits:** 6-8 key characters including Camões, Vasco da Gama, mythological figures
4. **Background Textures:** Aged parchment, ocean waves, compass elements for section backgrounds
5. **Chapter Illustrations:** 10 custom illustrations representing each Canto

**Hero Image Treatment:** Full-width background with dark gradient overlay (from transparent to black at 70% opacity) to ensure text readability. Parallax scroll effect suggested.