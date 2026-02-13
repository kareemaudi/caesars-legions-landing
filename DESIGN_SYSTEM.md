# Mubyn Design System

## Color Palette

### Primary Colors
```css
--background: #0B0B0F     /* Deep dark blue-black */
--foreground: #ffffff     /* Pure white */
--gold: #D4A843          /* Primary gold */
--gold-light: #F5C542    /* Light gold (hover states) */
```

### Tailwind Classes
```tsx
bg-background      // #0B0B0F
text-foreground    // #ffffff
bg-gold           // #D4A843
bg-gold-light     // #F5C542
text-gold         // #D4A843
```

### Opacity Modifiers
```tsx
text-white/70      // 70% opacity white
text-white/60      // 60% opacity white
text-white/40      // 40% opacity white
border-white/10    // 10% opacity white border
bg-white/5         // 5% opacity white background
```

---

## Typography

### Font Family
```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Text Scales
```tsx
text-5xl sm:text-6xl md:text-7xl  // Hero headline
text-2xl sm:text-3xl              // Hero subheadline
text-3xl sm:text-4xl              // Section headlines
text-xl                           // Section subheadlines
text-lg                           // Body text (large)
text-base                         // Body text (default)
text-sm                           // Labels, small text
text-xs                           // Badges, micro text
```

### Font Weights
```tsx
font-bold       // 700
font-semibold   // 600
font-medium     // 500
```

---

## Components

### Glassmorphism Card
```tsx
className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
```

**Usage:** Products, Pricing cards, Demo form

**Hover State:**
```tsx
hover:border-gold/50 hover:bg-white/10
```

---

### Buttons

#### Primary CTA
```tsx
className="rounded-lg bg-gold px-8 py-3 text-base font-semibold text-background transition-all hover:bg-gold-light hover:scale-105"
```

#### Secondary CTA
```tsx
className="rounded-lg border border-white/20 bg-white/5 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
```

---

### Input Fields
```tsx
className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
```

**States:**
- Default: `border-white/10`
- Focus: `border-gold` + `ring-1 ring-gold`
- Placeholder: `text-white/40`

---

### Badges
```tsx
// Live badge (green)
className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold"

// Popular badge (gold)
className="rounded-full bg-gold px-4 py-1 text-xs font-semibold text-background"
```

---

## Layout

### Container
```tsx
className="container mx-auto max-w-7xl px-4"
```

### Section Spacing
```tsx
className="py-20"  // Standard section padding
className="py-24 sm:py-32"  // Hero section padding
```

### Grid Layouts
```tsx
// 3-column responsive
className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"

// 4-column responsive (footer)
className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
```

---

## Animation

### Fade-in on Scroll
```tsx
// In component
<div className="fade-in-section opacity-0 transition-all duration-700">
  <Component />
</div>

// In CSS
.fade-in-visible {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
.fade-in-section {
  transform: translateY(20px);
}
```

### IntersectionObserver Setup
```tsx
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible')
        }
      })
    },
    { threshold: 0.1 }
  )

  const sections = document.querySelectorAll('.fade-in-section')
  sections.forEach((section) => observer.observe(section))

  return () => observer.disconnect()
}, [])
```

---

## Responsive Breakpoints

Tailwind's default breakpoints:
```
sm: 640px   // Tablet
md: 768px   // Small laptop
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

### Mobile-First Pattern
```tsx
// Mobile (default) → Tablet → Desktop
className="text-4xl sm:text-5xl md:text-7xl"
className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
className="flex-col sm:flex-row"
```

---

## Accessibility

### Focus Styles
```css
:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 2px;
}

:focus:not(:focus-visible) {
  outline: none;
}
```

### Smooth Scrolling
```css
html {
  scroll-behavior: smooth;
}
```

---

## Arabic Typography

### RTL Support (Future)
```tsx
// Prepare for RTL
<div dir="rtl" lang="ar">
  مبين
</div>
```

### Current Arabic Usage
```tsx
// Subtle Arabic branding
<span className="text-sm text-gold">مبين</span>
```

---

## Icons

**NO external libraries.** Use:
- Emoji: 💬 ⚙️ 🎯
- Inline SVG for custom icons
- Unicode symbols: ✓ • →

---

## Best Practices

1. **Always use Tailwind utilities** — avoid custom CSS
2. **Mobile-first** — start with mobile layout, add `sm:`, `lg:` for larger screens
3. **Consistent spacing** — use Tailwind's spacing scale (px-4, py-8, gap-6)
4. **Opacity for depth** — use `/10`, `/20`, `/40` modifiers for layering
5. **Transitions** — add `transition-all` for smooth interactions
6. **Gold sparingly** — use gold for CTAs, accents, and key numbers only
7. **White text hierarchy** — use opacity variations for visual hierarchy

---

## Quick Copy-Paste Components

### Card with Hover
```tsx
<div className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all hover:border-gold/50 hover:bg-white/10">
  {/* Content */}
</div>
```

### Stat Display
```tsx
<div className="text-center">
  <div className="text-5xl font-bold text-gold sm:text-6xl">$46B</div>
  <p className="mt-2 text-sm text-white/70">UAE AI market</p>
</div>
```

### Section Header
```tsx
<h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
  Headline
</h2>
<p className="mt-3 text-center text-lg text-white/60">
  Subheadline
</p>
```

---

**This design system ensures visual consistency across all Mubyn products.**
