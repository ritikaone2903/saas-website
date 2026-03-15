# AI SaaS 3D Interactive Website Guidelines

This document serves as the master reference for all UI/UX design, configuration, text, and architectural decisions when building the 3D interactive website for the AI SaaS startup. Agents and developers should refer to this document for layout, style, interactions, 3D elements, and core UX principles.

## 1. Core UX Principles
- **Clarity over creativity**: Be exceptionally clear about what the product does.
- **Speed over complexity**: Fast load times and snappiness are critical to retaining users.
- **Conversion over decoration**: The ultimate goal is to convert users, not just look pretty.
- **5-Second Rule**: Visitors must understand *What the product does*, *Who it is for*, and *Why it is valuable* within the first 5 seconds.
- **Simplicity**: Avoid confusing layouts or experimental navigation.

## 2. Information Hierarchy
Every page must follow a clear visual hierarchy. Order of attention:
1. **Headline** (Must be the largest visual element)
2. **Subheadline**
3. **Primary CTA** (Must visually stand out from the rest of the layout)
4. **Visual or Product Demo**
5. **Supporting Information**
- Secondary information should never compete with the main message.

## 3. Layout & Grid System
- **Grid Structure**: 12-column grid-based layout.
- **Spacing System**: 8px base spacing system (8px, 16px, 24px, 32px, 48px, 64px, 96px).
- **Proportions**: Sections should have generous spacing to create a premium SaaS feel.
- **Section Structure Pattern**: Headline -> Explanation -> Visual element -> Supporting details.
- Avoid long paragraphs. Use cards, icons, and feature blocks to improve content scannability.

## 4. Navigation UX
- Navigation must remain simple and intuitive. Max 6 items in the navbar.
- **Typical Structure**: Product, Features, Pricing, Docs, Company, Login.
- **Visibility**: Primary CTA must **always** be visible.
- **Behavior**: Navbar should become sticky on scroll.

## 5. Hero Section
- The hero section must communicate the product instantly without overloading the user.
- **Required Components**: Headline, Subheadline, Primary CTA, Secondary CTA, Product visual.
- Keep the hero strictly focused on the core value proposition.

## 6. Typography
- **Font Hierarchy**:
  - H1: 48px to 72px
  - H2: 32px to 40px
  - H3: 24px
  - Body: 16px to 18px
- **Rules**: Use maximum 2 fonts. Recommended styles are modern sans-serif fonts (Examples: Syne and Impact).
- Avoid decorative fonts at all costs.

## 7. Color System
- Use a highly focused, limited palette typical for an AI SaaS.
- **Palette Elements**: Dark background, Bright accent color, Neutral grays.
- **Structure**: Background, Primary color, Accent color, Text color, Border color.
- **Usage**: Accent colors should ONLY highlight CTAs, hover states, and key interactive elements.

## 8. Component Design
- **Buttons**:
  - Primary button = Filled
  - Secondary button = Outlined
  - Minimum button height: 44px
  - Must include defined hover states.
- **Cards**: Used to display features, use cases, and pricing plans.
  - Rules: Soft shadow, rounded corners, consistent padding.
  - Contents: Icon, Title, Short description.

## 9. Product Visualization
- SaaS websites should show the actual product early.
- **Methods to Visualize**: UI screenshots, interactive product previews, animated UI walkthroughs.
- Users should completely understand how the product works without having to read long explanations.

## 10. Microinteractions & Motion Design
- **Microinteractions**: Improve perceived quality (e.g., hover animations, button ripple effects, card lift on hover, animated icons).
- **Motion Flow**: Motion should guide user attention (e.g., section reveal animations, scroll-triggered transitions, parallax layers, animated gradients).
- **Timing**: Animation duration should be between 200ms and 600ms.
- Motion must feel subtle, smooth, and natural. Avoid distracting effects.

## 11. 3D Interaction Guidelines
- 3D should enhance storytelling rather than act as a gimmick.
- **Examples**: Floating UI panels, AI network particles, interactive data nodes, workflow diagrams.
- **Interactivity Focus**: 3D interactions should seamlessly respond to mouse movement, scroll progress, and hover events.
- **Rule of Thumb**: Avoid heavy 3D assets that slow loading speed.

## 12. Scroll Experience
- Scrolling should feel dynamic.
- **Recommended Techniques**: Parallax scrolling, section snapping, layered content reveals.
- Each section should feel like a brand new "scene".

## 13. Conversion & Trust
- **Conversion UX**: Conversion must remain the primary goal. Important elements include visible CTAs, short forms, social proof, and clear pricing. Visitors should always know the next step.
- **Trust Elements**: SaaS products require high trust. Automatically include: Customer logos (e.g., "Trusted by 5,000+ companies"), testimonials, user statistics, and security badges.

## 14. Mobile UX & Performance
- **Mobile Readability**: The site must remain fully usable on mobile screens. Implement touch-friendly buttons, stacked layouts, and simplified animations. 
- 3D elements should degrade gracefully on smaller screens where performance overhead is an issue.
- **Performance Optimization**: Fast load speed is critical. Optimize images, lazy load animations, and minimize heavy 3D models.
- **Target Load Time**: Under 3 seconds.

## 15. UX Anti-Patterns to Avoid
Absolutely avoid these common mistakes:
- Too many animations
- Hidden or complex navigation
- Long, dense text blocks
- Complex onboarding flows
- Confusing product messaging

The final interface must always feel simple, premium, and inherently intuitive.
