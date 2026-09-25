---
name: portfolio-implementation
description: Implement Akinkunmi Victor's existing Figma portfolio designs accurately in code. Use this skill when building, modifying, or QA testing portfolio pages and components.
---

# Portfolio Implementation Skill

## Purpose

This project is an implementation of an existing portfolio design created in Figma.

The Figma design is the primary visual source of truth.

The goal is to reproduce the approved design accurately in a responsive, accessible and maintainable front-end implementation.

Do not redesign the portfolio unless explicitly asked.

The portfolio is an interactive MacBook-style desktop, not a scrolling website. Read [portfolio-experience.md](portfolio-experience.md) before working on the homepage, desktop elements, or project windows.

---

# Core Rule

Figma > assumptions.

When implementing a section, prioritize the provided Figma design over personal interpretation or generic design conventions.

Do not introduce visual changes simply because another approach seems better.

If something is unclear in the Figma design, ask before making a major design decision.

---

# Before Coding

Before implementing anything:

1. Inspect the project structure.
2. Inspect the available assets.
3. Understand the Figma design provided for the task.
4. Identify the required sections.
5. Identify reusable components.
6. Identify responsive behavior.
7. Identify interactions.
8. Then implement.

Do not immediately start coding without understanding the design.

---

# Figma Accuracy

When translating Figma into code, pay attention to:

- Layout
- Width
- Height
- Spacing
- Padding
- Margins
- Typography
- Font size
- Font weight
- Line height
- Letter spacing
- Border radius
- Borders
- Shadows
- Colors
- Image proportions
- Alignment
- Section spacing
- Component sizing

Do not approximate obvious values when they can be determined from the design.

---

# Assets

Use the provided assets whenever possible.

Do not replace provided:
- Images
- Icons
- Logos
- Illustrations
- Fonts

with random alternatives.

Do not generate replacement imagery unless explicitly requested.

Maintain the intended image cropping and aspect ratios.

---

# Typography

Use the exact fonts specified by the design when available.

Respect:

- Font family
- Font weight
- Font size
- Line height
- Letter spacing
- Text alignment
- Text width

Do not substitute fonts without permission.

---

# Components

Build reusable components where appropriate.

Examples:

- Header
- Navigation
- Buttons
- Project cards
- Project sections
- Footer
- Case study sections
- Image galleries

Do not create unnecessary abstraction.

The component structure should support accurate implementation and easy maintenance.

---

# Responsive Implementation

The desktop Figma design is not automatically the mobile design.

If mobile/tablet Figma designs are provided, follow them directly.

If only desktop is provided:

Use the desktop design as the visual reference while creating a sensible responsive implementation.

Do not distort the original design.

Pay attention to:

- Content stacking
- Typography scaling
- Spacing
- Image sizing
- Navigation
- Grid changes
- Button sizing
- Section height
- Horizontal overflow

---

# Interactions

Implement interactions shown or described in the design.

Examples:

- Hover
- Click
- Active states
- Navigation
- Scroll
- Image transitions
- Menu interactions
- Page transitions

If an interaction is not specified, keep it subtle and consistent with the design.

Do not add unnecessary interactions.

---

# Animation

Animation should support the existing design.

Do not add animations simply to make the website look more impressive.

Prefer:

- Short transitions
- Subtle reveals
- Smooth hover states
- Natural page transitions

Avoid:

- Excessive motion
- Bouncing
- Large unnecessary transformations
- Distracting effects

---

# Code Quality

Write clean, maintainable code.

Avoid:

- Duplicated code
- Giant components
- Unnecessary dependencies
- Unnecessary libraries
- Hardcoded repeated values
- Breaking existing functionality

Use reusable components where they genuinely improve maintainability.

---

# QA

After implementation, compare the result against the Figma design.

Check:

- Overall layout
- Spacing
- Typography
- Alignment
- Image sizing
- Colors
- Buttons
- Navigation
- Section heights
- Responsive behavior
- Hover states
- Mobile layout

Do not consider the task complete simply because the page works.

The implementation should visually match the approved design.

---

# Corrections

When I provide a QA correction:

Make the specific correction requested.

Do not redesign surrounding sections unless necessary for the correction.

Do not change unrelated components.

If I say:

"The spacing between the heading and button is too much."

Fix the spacing.

Do not redesign the entire section.

---

# Communication

Before making major changes, briefly explain what you are going to implement.

After implementation, briefly summarize:

- What was built
- What changed
- Any remaining issues

Keep explanations concise.

---

# Most Important Rule

Do not design what has already been designed.

Implement the Figma design accurately.
