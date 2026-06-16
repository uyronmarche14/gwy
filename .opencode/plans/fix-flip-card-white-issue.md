# Fix: Flip card shows white on hover

## Root cause
The `.flip-back` uses `absolute inset-0` which loses its dimension reference when the front face becomes invisible during the 3D rotation. CSS Grid fixes this by pinning both faces to the same grid cell.

## Changes

### 1. `components/cover-photo.tsx` — FlipCard

**Before:**
```tsx
<div className="flip-card relative">
  <div className="flip-front border-[3px]...">
    <img />
  </div>
  <div className="flip-back absolute inset-0 border-[3px]...">
    <span>{fallbackInitial} 🎓</span>
  </div>
</div>
```

**After:**
```tsx
<div className="flip-card grid grid-cols-1 grid-rows-1">
  <div className="flip-front col-span-1 row-span-1 border-[3px]...">
    <img />
  </div>
  <div className="flip-back col-span-1 row-span-1 border-[3px]...">
    <span>{fallbackInitial} 🎓</span>
  </div>
</div>
```

Also remove the wrapping `<>...</>` around the two divs (no longer needed since grid handles it).

### 2. `components/photo-gallery.tsx` — FlipCard

**Before:**
```tsx
<div className="flip-card relative">
  <div className="flip-front leading-[0]">
    <img />
  </div>
  <div className="flip-back absolute inset-0 bg-white...">
    <span>{username} 🎓</span>
  </div>
</div>
```

**After:**
```tsx
<div className="flip-card grid grid-cols-1 grid-rows-1">
  <div className="flip-front col-span-1 row-span-1 leading-[0]">
    <img />
  </div>
  <div className="flip-back col-span-1 row-span-1 bg-white...">
    <span>{username} 🎓</span>
  </div>
</div>
```

### 3. No changes needed
- `app/globals.css` — CSS classes stay the same
- `components/photo-viewer.tsx` — no changes
- `app/admin/dashboard/page.tsx` — no changes

## Verification
Run `npm run build` — should pass with no errors.
