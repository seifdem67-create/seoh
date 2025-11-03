# Emotional AI Band - Design Guidelines

## Design Approach
**Reference-Based Approach**: Futuristic AI/Tech aesthetic inspired by companies like OpenAI, DeepMind, and modern health-tech platforms. The design emphasizes trust, innovation, and human-centric technology through clean interfaces and subtle sci-fi elements.

## Core Design Principles
- **Futuristic Minimalism**: Clean layouts with intentional glowing accents and subtle animations
- **Trust & Transparency**: Professional medical-grade feel balanced with approachable design
- **Clarity First**: Information hierarchy that makes complex AI technology understandable

## Color System
**Primary Palette:**
- Primary Blue: `#2979FF` (main brand color, CTAs, interactive elements)
- Accent Cyan: `#00E5FF` (glowing effects, highlights, secondary CTAs)
- Light Background: `#F5F7FA` (main background, cards)
- Neutral Gray: `#607D8B` (body text, secondary information)
- Dark Base: `#121212` (headings, footer, high contrast elements)

**Usage Guidelines:**
- Hero backgrounds: Dark Base (#121212) with gradient overlays
- Card backgrounds: Light Background (#F5F7FA) with subtle borders
- Glowing buttons: Primary Blue with Accent Cyan glow effects
- Text hierarchy: Dark Base for headings, Neutral Gray for body

## Typography
**Font Stack:**
- Primary: 'Inter' (Google Fonts) - Clean, modern, excellent readability
- Accent: 'Space Grotesk' (Google Fonts) - For headings, futuristic feel

**Hierarchy:**
- Hero Title: 3.5rem (desktop) / 2.25rem (mobile), Space Grotesk, Bold
- Section Headings: 2.5rem (desktop) / 1.875rem (mobile), Space Grotesk, SemiBold
- Subsection Headings: 1.5rem, Inter, SemiBold
- Body Text: 1.125rem, Inter, Regular, line-height 1.7
- Small Text: 0.875rem, Inter, Medium

## Layout System
**Spacing Scale:** Tailwind units: 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 for cards, gap-12 between major sections
- Container max-width: max-w-7xl

**Grid Usage:**
- Features section: 3-column grid (lg:grid-cols-3, md:grid-cols-2, mobile: single column)
- How It Works: 4-step process cards (lg:grid-cols-4, stacks on mobile)
- Asymmetric layouts for visual interest in hero sections

## Component Library

### Hero Section
- Full viewport height (min-h-screen) with dark gradient background
- Centered content with large hero image/illustration showing AI monitoring concept
- Glowing CTA buttons with backdrop blur
- Floating particle effects or subtle animated grid background
- Navigation bar with glass-morphism effect (backdrop-blur, semi-transparent)

### Navigation
- Sticky top navigation with blur background on scroll
- Logo on left, menu items center-right
- Glowing border bottom on active states
- Mobile: Hamburger menu with slide-in drawer

### Feature Cards
- Light background cards with subtle shadow and border
- Icon at top (use Font Awesome brain, shield, bell icons)
- Title in Space Grotesk
- Description in Inter
- Hover effect: subtle lift (translate-y-1) and increased glow

### How It Works Section
- Step-by-step process with numbered circular indicators
- Visual flow with connecting lines or arrows
- Each step: Icon + Title + Description
- Progressive disclosure with scroll-triggered animations

### Buttons
**Primary CTA:**
- Background: Primary Blue with Accent Cyan box-shadow glow
- Padding: px-8 py-4
- Rounded: rounded-full
- Font: Inter, SemiBold, 1rem
- Backdrop blur when on images: backdrop-blur-sm bg-opacity-90

**Secondary CTA:**
- Border: 2px solid Primary Blue
- Transparent background with hover fill
- Same dimensions as primary

### Contact Section
- Two-column layout: Contact form (left) + Contact info/map placeholder (right)
- Form inputs: Soft border, focus state with Primary Blue glow
- Large textarea for message
- Submit button: Primary CTA style

### Footer
- Dark Base background
- Three columns: About, Quick Links, Contact Info
- Social media icons with hover glow effect
- Newsletter signup with inline form
- Copyright and privacy links at bottom

## Images

**Hero Image:**
- Large, prominent hero illustration/image depicting AI monitoring technology
- Placement: Right side of hero section (60% width on desktop)
- Style: Futuristic illustration showing person with subtle AI interface overlay, soft glowing elements
- Alternative: Abstract visualization of neural networks or emotion detection sensors

**Feature Section Images:**
- Icon-style illustrations for each feature (real-time monitoring, privacy, alerts)
- SVG format for crisp rendering
- Consistent style: line art with gradient fills in brand colors

**How It Works Visuals:**
- Step diagrams showing: 1) Sensor detection 2) AI processing 3) Analysis 4) Alert notification
- Isometric or flat illustration style
- Consistent color scheme with glowing accents

**About Section:**
- Team photo or lab/technology setup image
- Professional but approachable aesthetic
- Placed within content, not as background

## Animations
**Subtle, Purposeful Only:**
- Hero: Gentle fade-in for content, slight floating effect for visual elements
- Scroll reveals: Fade-in with subtle slide-up (intersection observer)
- Button hovers: Glow intensity increase (smooth transition)
- Card hovers: Subtle lift and shadow enhancement
- NO excessive animations - maintain professional medical-tech credibility

## Accessibility
- Minimum contrast ratio 4.5:1 for body text, 3:1 for large text
- Focus indicators: 2px solid Accent Cyan outline
- All interactive elements keyboard accessible
- Alt text for all images
- ARIA labels for icon-only buttons

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hero: Stack vertically on mobile with image below headline
- Navigation: Hamburger menu below lg breakpoint
- Feature cards: Single column on mobile, 2 columns on tablet, 3 on desktop
- Typography scales down appropriately for mobile readability

## Performance Considerations
- Lazy loading for images below the fold
- WebP format for images with fallbacks
- Minimal animation complexity (CSS transforms only)
- Icon fonts via CDN for instant loading
- Critical CSS inline for above-the-fold content