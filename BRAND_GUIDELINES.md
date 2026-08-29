# Brand Guidelines & Design System

> **Tagline:** *"Invest with clarity, Trade with confidence"*  
> **Brand Identity:** High-Performance Financial Intelligence & Trading Architecture  
> **Visual Mode:** Dark Operator / Precision Fintech  
> **Core Symbol:** The Folded Hex-Rhombus (Continuous Momentum & Structural Alpha)

---

![Brand Kit Board](./assets/brand_kit_board.jpg)

---

## 1. Logo Identity & Symbolic Meaning

The brand mark is a **precision-folded geometric rhombus ribbon**. The origami-like faceted architecture symbolizes **multi-dimensional market insight**, dynamic continuity, and alpha generation.

```mermaid
graph LR
    A["Top-Left Ascending Fin"] --> B["Growth Momentum & Alpha"]
    C["Shaded Slate Inner Facets"] --> D["Deep Analytics & Structural Defense"]
    E["Electric Lime Outer Ribbons"] --> F["Execution Speed & Real-time Signal"]
    G["Continuous Central Aperture"] --> H["Total Transparency & Clarity"]
```

### 1.1 Mark Geometry & Construction
* **Grid & Angles:** Constructed on an isometric $30^\circ / 60^\circ$ diamond grid.
* **Faceted Planes:** 
  * **Outer Faces:** High-voltage Electric Lime (`#B7FF64` / `#A8E838`) delivering luminous contrast against dark surfaces.
  * **Inner Shaded Walls:** Deep Slate Gunmetal (`#163A38` / `#0D1818`) creating dimensional depth and an impossible-geometry loop illusion.
* **Fin Points:** Sharp $30^\circ$ exterior acute vertices indicating upward and forward momentum.

### 1.2 Clear Space & Sizing Rules
* **Clear Space Margin:** Minimum clearance is equal to **$X$** (where $X = 50\%$ of the mark's total height) on all four sides. No typography, UI boundaries, or graphic elements may intrude into this zone.
* **Minimum Digital Size:** 
  * With Wordmark: `32px` height.
  * Standalone App Icon / Favicon: `16px` (simplified solid single-color or high-contrast variant).
* **Minimum Print Size:** `8mm` height.

---

## 2. Color Palette & Token System

A disciplined dark palette optimized for continuous screen engagement, terminal workflows, and high-contrast data visualization.

### 2.1 Core Palette Tokens

| Token Name | Hex Code | OKLCH / RGB | Visual Role |
| :--- | :--- | :--- | :--- |
| `--canvas-void` | `#000C0C` | `rgb(0, 12, 12)` | Deep global backdrop canvas |
| `--surface-card`| `#0D1818` | `rgb(13, 24, 24)` | Primary container cards, widgets, modular tiles |
| `--accent-lime` | `#B7FF64` | `rgb(183, 255, 100)` | Primary brand accent, CTAs, active states, bull signal |
| `--accent-hover`| `#92E237` | `rgb(146, 226, 55)` | Button hover state, secondary highlights |
| `--signal-red`  | `#FF2C2C` | `rgb(255, 44, 44)` | Market dip, negative delta, warning states |
| `--card-border` | `#3D4646` | `rgb(61, 70, 70)` | Gradient border highlights (`60%` to `5%` alpha) |

### 2.2 Typography Colors & Alpha Tiers

| Token Name | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--text-primary` | `#FFFFFF` (`100%`) | Headers, key figures, active tab labels |
| `--text-secondary`| `#EAEBF4` (`85%`) | General body text, form labels |
| `--text-muted` | `#9DA6AB` (`60%`) | Metadata, column subheadings, timestamps |
| `--text-disabled`| `#52525B` (`40%`) | Inactive states, placeholder cues |

---

## 3. Typography Architecture

The typographic system pairs an ultra-clean European neo-grotesque font with high-density tabular monospace figures.

* **Primary Latin Font:** **`General Sans`** (`GeneralSans-Variable`, `sans-serif`)
  * Weights: `300` (Light), `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold)
* **Secondary / Bengali Regional:** **`Ador Noirrit`** (`adorNoirrit`)
  * Weights: `300`, `400`, `600`, `700`
* **Data & Numerical Monospace:** `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`

### Typographic Hierarchy

| Role | Size | Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display / H1** | `35px` | `35px` | `600` SemiBold | `-0.025em` |
| **Widget Header / H2** | `23px` | `30px` | `500` Medium | `-0.015em` |
| **Nav & Subheadings** | `16px–18px` | `24px–27px` | `500` Medium | `normal` |
| **Body & Data Table** | `14px–16px` | `20px–24px` | `400` Regular | `normal` |
| **Badges & Metric Pills**| `12px` | `18px` | `500` Medium | `+0.05em` |

---

## 4. Border Systems & Surface Elevation

Containers avoid flat, harsh solid lines. Instead, depth is achieved via soft **gradient-masked borders** and subtle **ambient backdrops**.

### 4.1 1px Gradient Border Recipe
```css
/* Container 1px Gradient Border */
.brand-card-container {
  padding: 1px;
  border-radius: 12px;
  background: linear-gradient(
    135deg,
    rgba(61, 70, 70, 0.60) 0%,
    rgba(61, 70, 70, 0.30) 50%,
    rgba(61, 70, 70, 0.05) 100%
  );
}

.brand-card-surface {
  background-color: #0D1818;
  border-radius: 12px;
  padding: 24px;
}
```

### 4.2 Radius Hierarchy
* **App Cards & Dashboard Widgets:** `12px` (`rounded-[12px]`)
* **Pill Action Buttons & Quick Badges:** `9999px` (`rounded-full`)
* **Search Bars & Metric Blocks:** `6px–8px` (`rounded-md`)
* **Table Headers:** `12px` top radius (`rounded-t-xl`)

---

## 5. UI Application Rules

* **Top Navigation Bar:** Floating glassmorphic container (`bg: #1E1E1E/20`, `backdrop-blur: 12px`, `border: 1px solid rgba(255,255,255,0.15)`).
* **Active State Indicator:** `2px` solid bar anchored at `-bottom-px` with `#B7FF64` background.
* **Primary CTAs:** Pill button in Electric Lime (`#B7FF64`) with solid black typography (`#000000`), scaling up on hover (`scale(1.05)`).
* **Executive Mockup & Print:** Deep matte black substrate (`#0A0D0D`) with spot debossed metallic lime green foil stamping.
