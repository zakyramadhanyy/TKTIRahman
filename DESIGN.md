# DESIGN.md — Kindergarten School Website

## 1. Product Identity

Design a professional, welcoming, and visually engaging company profile website for a Kindergarten (Taman Kanak-Kanak).

The website serves two primary purposes:
1. Help parents understand the school's learning approach, curriculum, daily activities, facilities, teachers, and the child's learning experience.
2. Encourage parents to contact the school, arrange a visit, ask questions, or begin the enrollment process.

### Brand personality
- Happy and cheerful, without looking childish or chaotic.
- Warm, caring, safe, and trustworthy.
- Curious, imaginative, and encouraging.
- Professional enough to build confidence with parents.
- Modern, memorable, and approachable.

### Design keywords
`Happyful` · `Playful` · `Friendly` · `Illustrative` · `Warm` · `Premium` · `Modern` · `Trustworthy`

The visual experience should feel like entering a bright, imaginative learning world. Keep the presentation polished and structured so parents can scan information easily.

---

## 2. Visual Direction

Use the supplied reference image as the primary visual direction.

### Core visual language
- Editorial landing-page composition with clear section hierarchy.
- Large, colorful, custom flat-vector illustrations.
- Soft pastel backgrounds balanced with clean white sections.
- Organic landscape shapes, curved edges, hills, clouds, trees, flowers, sun, and playful environmental details.
- Rounded cards and buttons with restrained shadows.
- Large headlines, short supporting descriptions, and clear calls to action.
- Alternating image-and-copy sections to create a natural storytelling rhythm.
- Generous whitespace; avoid making the page feel crowded.

### Illustration direction
Illustrations are a key part of the brand identity, not decorative assets added at the end.

Create a consistent custom illustration system with:
- Children learning, reading, drawing, playing, exploring, and interacting with teachers.
- School buildings, classrooms, playgrounds, gardens, trees, flowers, clouds, sunshine, and hills.
- Friendly objects related to early childhood education: books, crayons, blocks, puzzles, backpacks, and toys.
- Expressive but simple characters with friendly proportions and approachable expressions.
- Layered scenes with foreground, middle ground, and background to create depth.

Illustration style:
- Flat vector with clean geometric forms and soft organic curves.
- Bold, simple silhouettes with rounded corners.
- Soft color transitions are allowed in the environment, but avoid excessive gradients.
- Consistent line weight and character proportions.
- Playful details without visual clutter.
- Use subtle texture only when it improves warmth and does not reduce clarity.

**Important:** Avoid generic corporate stock illustrations, overly realistic 3D characters, random illustration styles mixed together, or childish clip-art. All illustrations should look like they belong to one coherent world.

### Illustration composition
- Hero: one large landscape or school-life illustration that communicates joy, curiosity, and learning.
- Program sections: smaller illustrations that explain each learning activity.
- Facilities: illustrated scenes or real school photography where authenticity matters.
- Supporting sections: small environmental illustrations, icons, and decorative shapes.
- CTA: a cheerful school-themed illustration that supports the enrollment message.

Use real school photos for actual facilities, teachers, and activities whenever available. Never use illustrations to imply facilities or programs that the school does not have.

---

## 3. Color System

The school logo is the source of truth for the brand palette.

### Color rules
1. Extract the primary brand color from the supplied logo when available.
2. Build supporting colors from the logo's hue and visual character.
3. Use lighter tints for large background areas and stronger shades for important actions.
4. Keep text contrast accessible and readable.
5. Do not introduce unrelated saturated colors just to make the website look colorful.

### Suggested color roles
Replace these with logo-derived values when the logo is available.

| Token | Purpose | Direction |
|---|---|---|
| `Brand Primary` | Main CTA, active states, key highlights | Main logo color |
| `Brand Dark` | Strong text, dark buttons, emphasis | Deeper shade of primary |
| `Brand Soft` | Soft section backgrounds | Light tint of primary |
| `Accent Warm` | Cheerful highlights and illustration details | Warm pastel, e.g. peach or soft yellow |
| `Accent Green` | Nature, growth, learning illustrations | Soft natural green |
| `Accent Blue` | Sky, calm, supporting illustration details | Light sky blue |
| `Background` | Main page canvas | Warm white or very light neutral |
| `Surface` | Cards and content panels | White |
| `Text Primary` | Headlines and body copy | Deep neutral, high contrast |
| `Text Secondary` | Supporting descriptions | Muted neutral |

### Color application
- Keep most content areas white or warm off-white.
- Use pastel backgrounds selectively to distinguish sections.
- Use brand color consistently for primary actions and important links.
- Let illustrations carry much of the playful color.
- Avoid using multiple strong background colors next to each other.
- Do not use the full palette at equal intensity.

---

## 4. Typography

### Font family
Use **Plus Jakarta Sans** as the single font family across the entire website.

Use the same family for:
- Headlines
- Body text
- Navigation
- Buttons
- Labels
- Cards
- Forms
- Captions

### Typography character
- Friendly, rounded, modern, and highly readable.
- Headlines should feel confident and warm.
- Body copy should be simple and easy for parents to understand.
- Avoid overly decorative typography.

### Type hierarchy
| Element | Recommended style |
|---|---|
| Hero headline | Bold, large, concise |
| Section heading | Bold or semibold, clear hierarchy |
| Card title | Semibold |
| Body text | Regular, comfortable line height |
| Navigation | Medium |
| Button | Semibold |
| Caption / label | Medium, smaller size |

Use responsive type sizing. Keep headline line lengths controlled and avoid oversized text that pushes important information below the fold.

---

## 5. Layout & Grid

### Overall layout
- Desktop-first composition with carefully adapted tablet and mobile layouts.
- Use a centered content container with consistent horizontal spacing.
- Keep section widths and alignments consistent.
- Allow illustrations to extend beyond the content grid when this creates a more immersive composition.
- Use alternating layouts to prevent repetitive section patterns.

### Spacing
- Use a consistent spacing scale based on 4px or 8px increments.
- Provide generous vertical spacing between major sections.
- Keep card padding comfortable.
- Avoid cramped content and unnecessary decorative elements.

### Shape language
- Rounded cards and image containers.
- Soft organic shapes for illustration backgrounds.
- Gentle curves and landscape silhouettes.
- Avoid excessive pill shapes or rounded containers on every element.
- Use radius consistently according to component hierarchy.

---

## 6. Components

All components should feel elegant, premium, friendly, and modern. Reuse a consistent design language throughout the website.

### Navigation
- Clean navigation with the school logo on the left.
- Main links should be concise and easy to scan.
- Primary enrollment/contact CTA should be visually distinct.
- Use a simple mobile navigation pattern.
- Keep the header light and uncluttered.

### Hero section
- Large, clear headline communicating the school's educational value.
- Short supporting copy written for parents.
- Primary CTA: contact or enrollment.
- Secondary CTA: explore programs or school profile.
- Large custom illustration showing a cheerful learning environment.
- Optional small trust indicators, such as years of experience or number of students, only when verified.

### Feature / learning program cards
- White or soft pastel surfaces.
- Small illustration or icon.
- Clear title and short explanation.
- Consistent card dimensions and spacing.
- Subtle hover interaction.
- Avoid long paragraphs inside cards.

### Image and story sections
- Alternating image and text layouts.
- Use rounded image containers.
- Combine real school photography with custom illustrations.
- Headlines should explain the benefit or learning experience, not just name the section.

### Activity gallery
- Editorial image grid with varied but balanced image sizes.
- Use authentic photos of real school activities.
- Rounded corners and consistent image treatment.
- Avoid excessive decorative frames.
- Provide a clear link to view more activities when needed.

### Teacher / staff cards
- Friendly and professional presentation.
- Real portraits where available.
- Name, role, and concise relevant information.
- Avoid unnecessary badges or excessive metadata.

### Testimonial cards
- Clear parent quote.
- Parent name and relevant context only when approved.
- Soft surface, readable typography, and subtle visual emphasis.
- Do not fabricate testimonials.

### CTA section
- Use a distinctive pastel or brand-tinted background.
- Include a friendly illustration.
- One clear message encouraging parents to contact or visit the school.
- Strong primary CTA with sufficient contrast.

### Buttons
- Rounded rectangle shape with consistent radius.
- Primary button uses the brand primary color.
- Secondary button uses a subtle outline or neutral surface.
- Clear hover, focus, pressed, and disabled states.
- Labels should use direct action language, such as "Hubungi Kami", "Lihat Program", or "Jadwalkan Kunjungan".

### Forms
- Simple and welcoming.
- Clear labels and helpful input hints.
- Large, comfortable input fields.
- Visible validation and error states.
- Ask only for information needed to respond to the parent.
- Make the contact action easy to find.

### Icons
- Use one consistent icon family.
- Prefer simple rounded icons.
- Use icons to support meaning, not as decoration.
- Do not mix unrelated icon styles.

---

## 7. Content & Information Design

The website should answer the questions parents commonly have before choosing a kindergarten.

Prioritize clear information about:
- School introduction and educational philosophy.
- Learning programs and curriculum.
- Daily learning activities.
- Facilities and learning environment.
- Teachers and school team.
- School schedule and enrollment information.
- Location and contact details.

### Copywriting principles
- Use warm, clear, parent-friendly language.
- Explain what children will experience and learn.
- Focus on benefits and real learning activities.
- Keep paragraphs short.
- Use specific information instead of generic claims.
- Avoid exaggerated promises about children's development.
- Use Indonesian as the default website language unless another language is requested.

Do not invent school facilities, accreditation, achievements, teacher qualifications, student counts, curriculum details, or testimonials. Use clearly marked placeholders when information is not yet available.

---

## 8. Density

**Density: Medium-low / Informative**

The page should be informative without feeling crowded.

- One primary message per section.
- Short descriptions rather than long blocks of text.
- Use cards and visual storytelling to make information easier to understand.
- Keep enough whitespace around headings, illustrations, and content.
- Avoid showing too many cards in one section.
- Make important parent information easy to find.
- Use a clear hierarchy between primary information and supporting details.

The website should feel rich in visual content, not dense in interface elements.

---

## 9. Motion & Interaction

Motion should make the experience feel alive, cheerful, and seamless. It must support storytelling and usability rather than distract from content.

### Page transitions
- Smooth, subtle entrance animations as sections enter the viewport.
- Use fade-up and gentle directional movement.
- Stagger related cards slightly.
- Avoid animating every element independently.

### Illustration animation
Create light, delightful animations that bring the illustrated world to life:
- Clouds drifting slowly.
- Sun or small decorative elements moving gently.
- Leaves and flowers swaying.
- Birds flying across the background.
- Balloons floating subtly.
- Children performing simple playful movements where appropriate.
- Small objects gently bouncing or moving to suggest curiosity and energy.

Keep character animation tasteful and consistent. Avoid excessive movement, rapid bouncing, or distracting loops.

### Hover interactions
- Cards lift slightly with a soft shadow transition.
- Buttons change color or move subtly on hover.
- Illustration details may react gently when the related card is hovered.
- Navigation interactions should remain fast and predictable.

### Scroll interactions
- Use subtle parallax only for large decorative illustration layers.
- Background and foreground elements may move at different speeds.
- Keep text and interactive elements stable and readable.
- Avoid heavy scroll hijacking or effects that make navigation difficult.

### Motion accessibility
- Respect `prefers-reduced-motion`.
- Provide reduced or static alternatives for decorative animations.
- Do not make essential information dependent on animation.
- Ensure motion does not reduce performance on mobile devices.

---

## 10. Dials

| Dial | Level | Direction |
|---|---:|---|
| ENERGY | 3 | Cheerful, lively, colorful, and expressive through illustrations and small interactions. Keep the interface itself calm and readable. |
| RHYTHM | 2 | Balanced alternation between white space, pastel sections, illustration-led layouts, cards, and photography. |
| MOTION | 2 | Smooth and delightful micro-interactions, subtle parallax, and gentle illustration loops. Avoid excessive animation. |

---

## 11. Responsive Behavior

### Desktop
- Use spacious editorial layouts.
- Display large landscape illustrations.
- Use two-column image-and-copy sections where appropriate.
- Keep navigation visible and easy to use.

### Tablet
- Reduce horizontal spacing.
- Rebalance illustration and text proportions.
- Keep cards readable and avoid overly compressed grids.

### Mobile
- Prioritize a clear headline and primary CTA.
- Stack image-and-copy sections vertically.
- Scale illustrations without cropping important characters or details.
- Use one- or two-column card layouts depending on content.
- Keep buttons and form controls comfortable to tap.
- Simplify decorative animation to preserve performance.
- Ensure navigation and contact actions remain accessible.

---

## 12. Accessibility & Quality

- Maintain readable color contrast.
- Use semantic heading hierarchy.
- Provide meaningful alt text for informative images.
- Decorative illustrations should not create unnecessary screen-reader noise.
- Ensure keyboard navigation and visible focus states.
- Use sufficiently large touch targets.
- Avoid relying on color alone to communicate status.
- Optimize image formats and sizes.
- Lazy-load below-the-fold imagery where appropriate.
- Prevent layout shifts while images load.

---

## 13. Do & Don't

### Do
- Create a coherent illustrated world with a consistent visual style.
- Use cheerful pastel colors guided by the school logo.
- Balance playful visuals with professional information architecture.
- Use authentic school photos for real facilities and activities.
- Make programs and enrollment information easy for parents to understand.
- Use generous whitespace and clear content hierarchy.
- Keep animations gentle, purposeful, and performant.

### Don't
- Do not make the website look like a toy store or cartoon game.
- Do not use random clip-art or mix multiple illustration styles.
- Do not use too many bright colors across the interface.
- Do not overuse gradients, shadows, borders, or decorative blobs.
- Do not make every section a card grid.
- Do not use long, dense paragraphs.
- Do not invent school information or unsupported claims.
- Do not use excessive parallax or continuous motion.
- Do not sacrifice readability for visual effects.

---

## 14. Final Design Principle

**A joyful learning world, presented with the confidence of a professional school.**

The website should make children feel curious and excited through its illustrations, while making parents feel informed, comfortable, and confident through its content, structure, and visual quality.

Every visual decision should support at least one of these goals:
1. Communicate a warm and positive learning environment.
2. Help parents understand the school's educational experience.
3. Build trust through clear and authentic information.
4. Encourage parents to contact the school or arrange a visit.
