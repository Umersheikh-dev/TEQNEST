# Design Guidelines for Dynamite Accessories E-Commerce Website Replication

## Project Objective
Create a **pixel-perfect replication** of the Dynamite Accessories e-commerce website (https://dynamiteaccessories.pk/). Every aspect must match the reference site exactly: layout, styling, spacing, fonts, colors, structure, and responsiveness.

## Design Approach
**Reference-Based Exact Replication**: This project requires precise matching of the existing website design. All design decisions are derived from analyzing the reference site, not from creating new interpretations.

## Typography
- Extract and match exact font families from reference site (likely Google Fonts or system fonts)
- Match font sizes, weights, and line heights precisely for:
  - Product titles
  - Prices (original/discounted with strikethrough)
  - Category headings
  - Navigation menu items
  - Body text
  - Button text
- Maintain exact text hierarchy as shown in reference

## Layout System
- Use Tailwind spacing units that match reference site measurements
- Product grid: Match exact column counts (desktop: 4 columns, tablet: 2-3 columns, mobile: 1-2 columns)
- Container max-widths matching reference site
- Section padding and margins exactly as reference
- Grid gaps between product cards matching reference

## Color Scheme
Extract and match exact colors from reference site:
- Primary accent color (appears to be orange/red for CTAs and discounts)
- Background colors (white, light grays)
- Text colors (dark for headings, gray for body text)
- Discount badge colors
- Button colors and hover states
- Border colors for product cards

## Component Library

### Header
- Logo placement and size matching reference
- Navigation menu with exact categories (AirPods, SmartWatches, Speakers, Phone Covers, HeadPhones, Chargers, etc.)
- Search bar styling
- Shopping cart icon
- Mobile hamburger menu behavior

### Hero Section
- Large promotional banner with image background
- Text overlay positioning and styling
- CTA button placement

### Product Cards
- Image aspect ratio and sizing
- Title styling and truncation
- Star ratings display (5-star system with count)
- Original price with strikethrough
- Current price styling (larger, bold)
- Discount badge (-50% style)
- "Select options" button styling
- Quick view, wishlist, compare icons on hover

### Category Grid
- Category name styling
- Category icon images
- Card hover effects
- Grid layout (3-4 columns desktop, responsive)

### Why Shop Section
- Three-column layout with icons
- Heading and description styling
- Background treatment

### Promotional Banners
- Four-card grid layout
- Image sizing and styling
- Link behavior

### Trending Items Section
- "View All" button
- Product grid with same card styling as featured products
- Section heading styling

### Footer
- Multi-column layout
- Link styling
- Contact information formatting
- Social media icons
- Newsletter signup (if present)

## Images
- **Hero Section**: Large promotional banner image (full-width, significant height)
- **Product Images**: Square/rectangular product photos with consistent aspect ratio
- **Category Icons**: Circular or square icons representing each category
- **Promotional Banners**: Four promotional images in grid layout
- All images should maintain quality and aspect ratios from reference site

## Responsive Behavior
Match exact breakpoints and layout shifts from reference:
- **Desktop**: Full navigation menu, multi-column product grids
- **Tablet**: Collapsed navigation or adjusted menu, 2-3 column grids
- **Mobile**: Hamburger menu, single/double column grids, stacked sections

## Interactions & Effects
- Product card hover effects (shadow, scale, reveal quick action icons)
- Button hover states
- Smooth transitions matching reference
- Dropdown menu behavior
- Cart/wishlist interactions

## Critical Constraints
1. **No additions**: Do not add features, pages, or design elements not in reference
2. **Exact matching**: Spacing, colors, fonts, and layout must replicate reference precisely
3. **Same content structure**: Maintain identical page sections and organization
4. **Browser compatibility**: Ensure consistency across major browsers