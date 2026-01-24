# 📘 Tailwind CSS Classes Reference - AI Resume Builder

## Complete guide to all Tailwind utility classes used in the project

---

## 🎨 **Page Layout**

### **Main Container**
```html
<div className="min-h-screen bg-gray-50">
```
- `min-h-screen` - Minimum height of 100vh
- `bg-gray-50` - Light gray background (#F9FAFB)

---

## 📋 **Header Section**

```html
<header className="bg-white border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <div className="text-center">
      <h1 className="text-3xl font-bold text-gray-900">AI Resume Builder</h1>
      <p className="text-gray-600 mt-2">Optimize your resume...</p>
    </div>
  </div>
</header>
```

**Classes Explained:**
- `bg-white` - White background
- `border-b` - Border bottom only
- `border-gray-200` - Light gray border
- `max-w-7xl` - Maximum width 1280px
- `mx-auto` - Center horizontally
- `px-4` - Horizontal padding 1rem (16px)
- `sm:px-6` - Padding 1.5rem on small screens
- `lg:px-8` - Padding 2rem on large screens
- `py-6` - Vertical padding 1.5rem
- `text-center` - Center text alignment
- `text-3xl` - Font size 1.875rem (30px)
- `font-bold` - Font weight 700
- `text-gray-900` - Very dark gray (#111827)
- `text-gray-600` - Medium gray (#4B5563)
- `mt-2` - Margin top 0.5rem

---

## 📝 **Input Section (Two-Column Layout)**

```html
<div className="grid lg:grid-cols-2 gap-6">
  <div className="bg-white rounded-lg shadow p-6">
    <label className="block text-sm font-semibold text-gray-700 mb-3">
      Job Description
    </label>
    <textarea 
      className="w-full h-80 p-4 border border-gray-300 rounded-lg 
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                 resize-none text-sm text-gray-800 placeholder-gray-400"
    />
    <p className="mt-3 text-xs text-gray-500">Helper text...</p>
  </div>
</div>
```

**Classes Explained:**

### Grid Layout
- `grid` - CSS Grid layout
- `lg:grid-cols-2` - 2 columns on large screens (1024px+)
- `gap-6` - Gap 1.5rem between grid items

### Card
- `bg-white` - White background
- `rounded-lg` - Border radius 0.5rem (8px)
- `shadow` - Box shadow (soft)
- `p-6` - Padding 1.5rem all sides

### Label
- `block` - Display block
- `text-sm` - Font size 0.875rem (14px)
- `font-semibold` - Font weight 600
- `text-gray-700` - Dark gray (#374151)
- `mb-3` - Margin bottom 0.75rem

### Textarea
- `w-full` - Width 100%
- `h-80` - Height 20rem (320px)
- `p-4` - Padding 1rem
- `border` - Border 1px solid
- `border-gray-300` - Gray border (#D1D5DB)
- `rounded-lg` - Border radius 0.5rem
- `focus:ring-2` - Focus ring 2px width
- `focus:ring-blue-500` - Blue focus ring
- `focus:border-blue-500` - Blue border on focus
- `resize-none` - Disable resize
- `text-sm` - Font size 0.875rem
- `text-gray-800` - Dark gray text
- `placeholder-gray-400` - Gray placeholder

### Helper Text
- `mt-3` - Margin top 0.75rem
- `text-xs` - Font size 0.75rem (12px)
- `text-gray-500` - Medium gray

---

## 🔘 **Buttons**

### Primary Button (Optimize)
```html
<button 
  className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg 
             shadow hover:bg-blue-700 focus:outline-none focus:ring-2 
             focus:ring-blue-500 focus:ring-offset-2 
             disabled:opacity-50 disabled:cursor-not-allowed 
             transition-colors"
>
  Optimize Resume
</button>
```

**Classes Explained:**
- `px-8` - Horizontal padding 2rem
- `py-3` - Vertical padding 0.75rem
- `bg-blue-600` - Blue background (#2563EB)
- `text-white` - White text
- `font-medium` - Font weight 500
- `rounded-lg` - Border radius 0.5rem
- `shadow` - Soft box shadow
- `hover:bg-blue-700` - Darker blue on hover
- `focus:outline-none` - Remove default outline
- `focus:ring-2` - 2px focus ring
- `focus:ring-blue-500` - Blue focus ring
- `focus:ring-offset-2` - 2px offset
- `disabled:opacity-50` - 50% opacity when disabled
- `disabled:cursor-not-allowed` - Not-allowed cursor
- `transition-colors` - Smooth color transitions

### Success Button (Download PDF)
```html
<button 
  className="px-8 py-3 bg-green-600 text-white font-medium rounded-lg 
             shadow hover:bg-green-700 focus:outline-none focus:ring-2 
             focus:ring-green-500 focus:ring-offset-2 transition-colors"
>
  Download PDF
</button>
```

### Secondary Button (Start Over)
```html
<button 
  className="px-8 py-3 bg-gray-600 text-white font-medium rounded-lg 
             shadow hover:bg-gray-700 focus:outline-none focus:ring-2 
             focus:ring-gray-500 focus:ring-offset-2 transition-colors"
>
  Start Over
</button>
```

---

## ✅ **Success Message**

```html
<div className="bg-green-50 border border-green-200 rounded-lg p-4">
  <div className="flex items-start gap-3">
    <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
    <div>
      <h3 className="text-sm font-semibold text-green-900">Success</h3>
      <p className="text-xs text-green-700 mt-1">Details...</p>
    </div>
  </div>
</div>
```

**Classes Explained:**
- `bg-green-50` - Very light green (#F0FDF4)
- `border` - 1px border
- `border-green-200` - Light green border (#BBF7D0)
- `rounded-lg` - Border radius 0.5rem
- `p-4` - Padding 1rem
- `flex` - Flexbox layout
- `items-start` - Align items to start
- `gap-3` - Gap 0.75rem between items
- `w-5` - Width 1.25rem (20px)
- `h-5` - Height 1.25rem
- `text-green-600` - Green color (#16A34A)
- `flex-shrink-0` - Don't shrink
- `mt-0.5` - Margin top 0.125rem
- `text-sm` - Font size 0.875rem
- `font-semibold` - Font weight 600
- `text-green-900` - Dark green (#14532D)
- `text-xs` - Font size 0.75rem
- `text-green-700` - Medium green
- `mt-1` - Margin top 0.25rem

---

## 📄 **Resume Preview Card**

```html
<div className="bg-white rounded-lg shadow p-8">
  <div className="mb-6">
    <h2 className="text-xl font-bold text-gray-900">Optimized Resume</h2>
  </div>
  
  <!-- Resume Content -->
  <div id="resume-preview" className="bg-white max-w-4xl mx-auto">
    <!-- Header -->
    <div className="border-b-2 border-gray-900 pb-4 mb-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">JOHN DOE</h1>
      <p className="text-gray-600 text-sm">Contact info...</p>
    </div>
    
    <!-- Section -->
    <section className="mb-6">
      <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase">
        Summary
      </h2>
      <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
        Content...
      </p>
    </section>
  </div>
</div>
```

**Classes Explained:**

### Preview Container
- `bg-white` - White background
- `rounded-lg` - Border radius 0.5rem
- `shadow` - Soft shadow
- `p-8` - Padding 2rem

### Title
- `mb-6` - Margin bottom 1.5rem
- `text-xl` - Font size 1.25rem (20px)
- `font-bold` - Font weight 700
- `text-gray-900` - Very dark gray

### Resume Header
- `border-b-2` - Bottom border 2px
- `border-gray-900` - Dark gray border
- `pb-4` - Padding bottom 1rem
- `mb-6` - Margin bottom 1.5rem
- `text-3xl` - Font size 1.875rem
- `mb-2` - Margin bottom 0.5rem
- `text-sm` - Font size 0.875rem

### Section Headers
- `text-lg` - Font size 1.125rem (18px)
- `font-bold` - Font weight 700
- `uppercase` - Transform to uppercase
- `mb-2` - Margin bottom 0.5rem

### Content
- `text-gray-700` - Medium dark gray
- `leading-relaxed` - Line height 1.625
- `whitespace-pre-wrap` - Preserve whitespace

---

## 🎯 **How It Works Section**

```html
<div className="mt-12">
  <h2 className="text-lg font-bold text-gray-900 text-center mb-6">
    How It Works
  </h2>
  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-white p-6 rounded-lg shadow text-center">
      <div className="w-12 h-12 bg-blue-100 rounded-full 
                      flex items-center justify-center mx-auto mb-4">
        <span className="text-blue-600 font-bold text-xl">1</span>
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">Paste Content</h3>
      <p className="text-sm text-gray-600">Description...</p>
    </div>
  </div>
</div>
```

**Classes Explained:**
- `mt-12` - Margin top 3rem
- `text-center` - Center text
- `mb-6` - Margin bottom 1.5rem
- `md:grid-cols-3` - 3 columns on medium screens
- `p-6` - Padding 1.5rem
- `w-12` - Width 3rem (48px)
- `h-12` - Height 3rem
- `bg-blue-100` - Light blue (#DBEAFE)
- `rounded-full` - Fully rounded (circle)
- `flex` - Flexbox
- `items-center` - Center vertically
- `justify-center` - Center horizontally
- `mx-auto` - Center horizontally
- `mb-4` - Margin bottom 1rem
- `text-xl` - Font size 1.25rem
- `font-semibold` - Font weight 600

---

## 👣 **Footer**

```html
<footer className="mt-12 bg-white border-t border-gray-200 py-6">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-center text-gray-500 text-sm">
      AI Resume Builder - Optimize your resume
    </p>
  </div>
</footer>
```

**Classes Explained:**
- `mt-12` - Margin top 3rem
- `border-t` - Border top only
- `py-6` - Vertical padding 1.5rem
- `text-gray-500` - Medium gray (#6B7280)

---

## 📱 **Responsive Breakpoints**

Tailwind uses these breakpoints:

```css
sm:  640px  and up
md:  768px  and up
lg:  1024px and up
xl:  1280px and up
2xl: 1536px and up
```

**Used in this project:**
- `sm:px-6` - Small screens and up
- `md:grid-cols-3` - Medium screens (3 columns)
- `lg:grid-cols-2` - Large screens (2 columns)
- `lg:px-8` - Large screens padding

---

## 🎨 **Color System**

### Grays
- `gray-50` - #F9FAFB (lightest)
- `gray-200` - #E5E7EB
- `gray-300` - #D1D5DB
- `gray-400` - #9CA3AF
- `gray-500` - #6B7280
- `gray-600` - #4B5563
- `gray-700` - #374151
- `gray-800` - #1F2937
- `gray-900` - #111827 (darkest)

### Blues
- `blue-100` - #DBEAFE
- `blue-500` - #3B82F6
- `blue-600` - #2563EB
- `blue-700` - #1D4ED8

### Greens
- `green-50` - #F0FDF4
- `green-200` - #BBF7D0
- `green-600` - #16A34A
- `green-700` - #15803D
- `green-900` - #14532D

---

## 🔧 **Utility Classes Summary**

### Spacing
- `p-{n}` - Padding all sides
- `px-{n}` - Horizontal padding
- `py-{n}` - Vertical padding
- `m-{n}` - Margin all sides
- `mt-{n}` - Margin top
- `mb-{n}` - Margin bottom
- `gap-{n}` - Grid/flex gap

### Sizing
- `w-full` - Width 100%
- `h-{n}` - Fixed height
- `max-w-{size}` - Maximum width
- `min-h-screen` - Minimum 100vh

### Layout
- `flex` - Flexbox
- `grid` - CSS Grid
- `items-{align}` - Align items
- `justify-{align}` - Justify content

### Typography
- `text-{size}` - Font size
- `font-{weight}` - Font weight
- `text-{color}` - Text color
- `uppercase` - Transform uppercase

### Borders
- `border` - Border all sides
- `border-{side}` - Specific side
- `rounded-{size}` - Border radius

### Effects
- `shadow` - Box shadow
- `hover:{class}` - Hover state
- `focus:{class}` - Focus state
- `transition-{prop}` - CSS transitions

---

## ✅ **Complete!**

All Tailwind classes used in the AI Resume Builder are documented above. The design uses only utility classes - no custom CSS required!
