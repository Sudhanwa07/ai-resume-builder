# 🎨 Tailwind CSS Classes Reference - AI Resume Builder

Complete reference of all Tailwind CSS utility classes used in the modern UI design.

---

## 📐 Layout & Structure

### Container & Spacing
```css
min-h-screen           /* Full viewport height */
max-w-7xl             /* Maximum width container */
mx-auto               /* Center horizontally */
px-4 sm:px-6 lg:px-8 /* Responsive padding */
py-8, py-12           /* Vertical padding */
```

### Grid System
```css
grid                  /* CSS Grid */
grid-cols-1           /* 1 column on mobile */
lg:grid-cols-2        /* 2 columns on large screens */
md:grid-cols-3        /* 3 columns on medium screens */
gap-4, gap-6, gap-8   /* Grid gap spacing */
```

### Flexbox
```css
flex                  /* Flexbox display */
flex-col              /* Flex column direction */
sm:flex-row           /* Row on small screens+ */
items-center          /* Center vertically */
justify-center        /* Center horizontally */
gap-2, gap-4          /* Gap between items */
```

---

## 🎨 Background & Colors

### Gradients
```css
/* Background gradients */
bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50
bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
bg-gradient-to-r from-green-50 to-emerald-50
bg-gradient-to-br from-blue-500 to-indigo-600

/* Text gradients */
bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600
bg-clip-text text-transparent
```

### Solid Colors
```css
bg-white              /* White background */
bg-white/80           /* 80% opacity white */
bg-white/90           /* 90% opacity white */
bg-gray-50            /* Light gray */
text-gray-900         /* Dark gray text */
text-gray-600         /* Medium gray text */
text-blue-600         /* Blue text */
border-gray-200       /* Gray border */
```

---

## 🌊 Effects & Filters

### Backdrop Effects
```css
backdrop-blur-sm      /* Subtle blur behind element */
backdrop-blur-md      /* Medium blur behind element */
```

### Shadows
```css
shadow-sm             /* Small shadow */
shadow-lg             /* Large shadow */
shadow-xl             /* Extra large shadow */
shadow-2xl            /* 2X large shadow */
hover:shadow-2xl      /* Shadow on hover */
shadow-inner          /* Inner shadow */
```

### Opacity & Blend
```css
opacity-0             /* Fully transparent */
opacity-20            /* 20% opacity */
opacity-30            /* 30% opacity */
group-hover:opacity-100  /* Full opacity on group hover */
mix-blend-multiply    /* Multiply blend mode */
```

### Filters
```css
blur-xl               /* Extra large blur */
filter                /* Enable filters */
```

---

## 🎭 Borders & Rounded Corners

### Border Radius
```css
rounded-lg            /* Large radius */
rounded-xl            /* Extra large radius */
rounded-2xl           /* 2X large radius */
rounded-full          /* Fully rounded (circle) */
```

### Borders
```css
border                /* 1px border */
border-2              /* 2px border */
border-t              /* Top border only */
border-b              /* Bottom border only */
border-gray-100       /* Light gray border */
border-gray-200       /* Gray border */
hover:border-blue-200 /* Blue border on hover */
```

---

## 📝 Typography

### Font Size
```css
text-xs               /* Extra small: 0.75rem */
text-sm               /* Small: 0.875rem */
text-lg               /* Large: 1.125rem */
text-xl               /* Extra large: 1.25rem */
text-2xl              /* 2X large: 1.5rem */
text-3xl              /* 3X large: 1.875rem */
text-4xl              /* 4X large: 2.25rem */
text-5xl              /* 5X large: 3rem */
md:text-5xl           /* 5xl on medium+ screens */
```

### Font Weight
```css
font-medium           /* Medium weight (500) */
font-semibold         /* Semibold weight (600) */
font-bold             /* Bold weight (700) */
```

### Text Styling
```css
uppercase             /* Uppercase text */
tracking-wide         /* Letter spacing */
leading-relaxed       /* Line height 1.625 */
whitespace-pre-wrap   /* Preserve whitespace & wrap */
```

---

## 🎬 Animations & Transitions

### Transitions
```css
transition-all duration-200   /* Transition all properties, 200ms */
transition-all duration-300   /* Transition all properties, 300ms */
transition-colors             /* Transition colors only */
transition-opacity            /* Transition opacity only */
transition-transform          /* Transition transform only */
```

### Transforms
```css
transform             /* Enable transforms */
hover:scale-105       /* Scale to 105% on hover */
group-hover:scale-110 /* Scale on group hover */
-translate-x-1/2      /* Move left 50% */
-translate-y-1/2      /* Move up 50% */
```

### Animations
```css
animate-pulse         /* Pulsing animation */
animate-spin          /* Spinning animation */
```

### Animation Delay (Custom)
```html
style={{ animationDelay: '2s' }}
style={{ animationDelay: '4s' }}
```

---

## 🔘 Interactive States

### Hover States
```css
hover:bg-blue-700     /* Background on hover */
hover:shadow-2xl      /* Shadow on hover */
hover:scale-105       /* Scale on hover */
hover:border-blue-200 /* Border color on hover */
group-hover:opacity-100  /* Opacity on group hover */
```

### Focus States
```css
focus:outline-none    /* Remove default outline */
focus:ring-2          /* 2px ring */
focus:ring-4          /* 4px ring */
focus:ring-blue-500   /* Blue ring color */
focus:ring-blue-500/20  /* Blue ring with 20% opacity */
focus:border-blue-500 /* Border on focus */
```

### Disabled States
```css
disabled:opacity-50   /* 50% opacity when disabled */
disabled:cursor-not-allowed  /* Not-allowed cursor */
disabled:hover:scale-100     /* No scale on hover when disabled */
```

---

## 🖼️ Positioning

### Position Types
```css
relative              /* Relative positioning */
absolute              /* Absolute positioning */
fixed                 /* Fixed positioning */
```

### Position Values
```css
inset-0               /* top: 0, right: 0, bottom: 0, left: 0 */
top-1/2               /* Top 50% */
left-1/2              /* Left 50% */
-top-40               /* Negative top position */
-right-40             /* Negative right position */
```

### Z-Index
```css
z-10                  /* z-index: 10 */
```

---

## 🎯 Specific Components

### Icon Badges
```css
w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 
rounded-xl flex items-center justify-center shadow-lg
```

### Input Fields
```css
w-full h-96 p-5 border-2 border-gray-200 rounded-xl 
focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 
transition-all duration-200 resize-none text-gray-700 
placeholder-gray-400 bg-gray-50/50
```

### Buttons (Primary)
```css
group relative px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 
text-white text-lg font-semibold rounded-xl shadow-lg 
hover:shadow-2xl hover:scale-105 transition-all duration-200 overflow-hidden
```

### Cards
```css
bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg 
hover:shadow-2xl transition-all duration-300 p-8 
border border-gray-100 hover:border-blue-200
```

### Section Headers
```css
text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide 
flex items-center
```

### Accent Bars
```css
w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 
mr-3 rounded-full
```

---

## 🌈 Complete Button Examples

### Primary Action Button
```html
<button className="group relative px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200 overflow-hidden">
  <span className="relative z-10">Button Text</span>
  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
</button>
```

### Success Button
```html
<button className="group relative px-10 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 overflow-hidden">
  <span className="relative z-10">Download PDF</span>
  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
</button>
```

### Secondary Button
```html
<button className="group relative px-10 py-4 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200 overflow-hidden">
  <span className="relative z-10">Start Over</span>
  <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
</button>
```

---

## 🎨 Color Reference

### Blue Shades
- `blue-50`: #eff6ff
- `blue-100`: #dbeafe
- `blue-200`: #bfdbfe
- `blue-500`: #3b82f6
- `blue-600`: #2563eb
- `blue-700`: #1d4ed8

### Indigo Shades
- `indigo-50`: #eef2ff
- `indigo-100`: #e0e7ff
- `indigo-200`: #c7d2fe
- `indigo-500`: #6366f1
- `indigo-600`: #4f46e5

### Purple Shades
- `purple-200`: #e9d5ff
- `purple-500`: #a855f7
- `purple-600`: #9333ea

### Green/Emerald Shades
- `green-50`: #f0fdf4
- `green-600`: #16a34a
- `emerald-50`: #ecfdf5
- `emerald-600`: #059669

### Gray Shades
- `gray-50`: #f9fafb
- `gray-100`: #f3f4f6
- `gray-200`: #e5e7eb
- `gray-500`: #6b7280
- `gray-600`: #4b5563
- `gray-700`: #374151
- `gray-900`: #111827

---

## ✨ Tips & Best Practices

### Combining Classes
```css
/* Glassmorphism effect */
bg-white/90 backdrop-blur-sm

/* Gradient text */
bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent

/* Hover card effect */
hover:shadow-2xl hover:scale-105 transition-all duration-300

/* Focus with ring */
focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500
```

### Responsive Design
```css
/* Mobile-first approach */
px-4 sm:px-6 lg:px-8
text-4xl md:text-5xl
grid-cols-1 lg:grid-cols-2
flex-col sm:flex-row
```

### Group Hover Effects
```css
/* Parent */
<div className="group">
  /* Child with group hover */
  <div className="group-hover:opacity-100"></div>
</div>
```

---

All classes are production-ready and optimized for performance! 🚀
