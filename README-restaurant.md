# 🍽️ Bella Vista Restaurant Website

A complete, responsive, and interactive restaurant website built with modern web technologies. Features beautiful design, smooth animations, and full functionality across all devices.

## ✨ Features

### 🎨 Design & UI
- **Modern Gradient Design** - Elegant gold/yellow gradient theme
- **Glassmorphism Effects** - Frosted glass appearance with backdrop blur
- **Responsive Layout** - Perfect on desktop, tablet, and mobile devices
- **Smooth Animations** - CSS transitions and JavaScript-powered effects
- **Professional Typography** - Playfair Display for headings, Inter for body text
- **High-Quality Images** - Curated Unsplash images for visual appeal

### 🧭 Navigation
- **Fixed Navigation Bar** - Stays visible while scrolling with blur effect
- **Mobile Hamburger Menu** - Responsive navigation for mobile devices
- **Smooth Scrolling** - Animated scroll to sections
- **Active Section Highlighting** - Visual feedback for current section
- **Back to Top Button** - Quick return to top with smooth animation

### 🏠 Sections

#### Hero Section
- **Full-screen Background** - Stunning restaurant interior image
- **Parallax Effect** - Background moves slower than content
- **Call-to-Action Buttons** - Direct links to menu and reservations
- **Animated Scroll Indicator** - Guides users to scroll down
- **Typing Animation** - Dynamic text effect on subtitle

#### About Section
- **Company Story** - Restaurant history and values
- **Feature Highlights** - Award-winning, fresh ingredients, expert chefs
- **Interactive Image** - Hover effects and smooth transitions
- **Grid Layout** - Responsive design that adapts to screen size

#### Menu Section
- **Interactive Filtering** - Filter by category (All, Appetizers, Mains, Desserts, Beverages)
- **Animated Transitions** - Smooth show/hide effects for menu items
- **Hover Effects** - Image zoom and card lift on hover
- **Professional Food Photography** - High-quality dish images
- **Price Display** - Clear pricing for each item

#### Gallery Section
- **Image Grid** - Responsive masonry-style layout
- **Lightbox Functionality** - Click to view full-size images
- **Hover Overlays** - Interactive zoom indicators
- **Keyboard Navigation** - ESC key to close lightbox

#### Reservation Section
- **Complete Booking Form** - Name, email, phone, date, time, guests
- **Form Validation** - Real-time validation with error messages
- **Date Restrictions** - Prevents booking in the past
- **Contact Information** - Phone, email, and hours display
- **Success Notifications** - Confirmation messages for submissions

#### Contact Section
- **Contact Form** - Name, email, subject, message fields
- **Contact Details** - Address, phone, email information
- **Social Media Links** - Facebook, Instagram, Twitter, Yelp
- **Form Validation** - Email format and required field validation

### 🔧 Interactive Features

#### Form Functionality
- **Real-time Validation** - Instant feedback on form inputs
- **Email Format Checking** - Validates proper email structure
- **Phone Number Validation** - Ensures valid phone format
- **Required Field Highlighting** - Visual indicators for missing data
- **Loading States** - Button animations during form submission
- **Success/Error Notifications** - Toast-style messages

#### Menu Filtering
- **Category Buttons** - Filter menu items by type
- **Smooth Animations** - Fade in/out effects for filtered items
- **Active State Styling** - Visual feedback for selected filter
- **Responsive Button Layout** - Adapts to different screen sizes

#### Gallery Lightbox
- **Full-screen Image Viewer** - Click any gallery image to enlarge
- **Close Functionality** - Click outside, close button, or ESC key
- **Smooth Transitions** - Fade in/out animations
- **Responsive Sizing** - Images scale to fit screen

#### Scroll Effects
- **Intersection Observer** - Elements animate when scrolling into view
- **Parallax Background** - Hero section background moves with scroll
- **Navigation Bar Changes** - Becomes more opaque when scrolling
- **Back to Top Button** - Appears after scrolling down

### 📱 Responsive Design

#### Desktop (1200px+)
- **Full Layout** - All sections displayed in optimal grid layouts
- **Hover Effects** - Rich interactive elements
- **Large Typography** - Readable headings and content
- **Multi-column Layouts** - Efficient use of screen space

#### Tablet (768px - 1199px)
- **Adapted Layouts** - Sections stack appropriately
- **Touch-friendly Elements** - Larger buttons and interactive areas
- **Optimized Images** - Proper sizing for tablet screens
- **Readable Text** - Adjusted font sizes for comfort

#### Mobile (< 768px)
- **Single Column Layout** - All content stacks vertically
- **Hamburger Navigation** - Space-efficient mobile menu
- **Touch Optimization** - Large tap targets and spacing
- **Simplified Forms** - Single-column form layouts
- **Optimized Images** - Fast loading and proper sizing

### 🚀 Performance Features
- **Lazy Loading** - Images load as they come into view
- **Optimized CSS** - Efficient selectors and minimal redundancy
- **Smooth Animations** - Hardware-accelerated CSS transitions
- **Debounced Events** - Optimized scroll and resize handlers
- **Minimal JavaScript** - Efficient code with no external dependencies

### 🎯 Accessibility Features
- **Semantic HTML** - Proper heading structure and landmarks
- **Keyboard Navigation** - All interactive elements accessible via keyboard
- **Focus Indicators** - Visual feedback for keyboard users
- **Alt Text** - Descriptive text for all images
- **Color Contrast** - Meets WCAG guidelines for readability

### 🛠️ Technical Implementation

#### HTML Structure
- **Semantic Elements** - Header, nav, main, section, footer
- **Proper Nesting** - Clean, logical document structure
- **Meta Tags** - Viewport and character encoding
- **External Resources** - Font Awesome icons, Google Fonts

#### CSS Features
- **CSS Grid & Flexbox** - Modern layout techniques
- **Custom Properties** - Consistent color and spacing variables
- **Media Queries** - Responsive breakpoints
- **Animations & Transitions** - Smooth interactive effects
- **Backdrop Filters** - Modern glassmorphism effects

#### JavaScript Functionality
- **ES6+ Features** - Classes, arrow functions, template literals
- **Event Delegation** - Efficient event handling
- **Intersection Observer** - Performance-optimized scroll animations
- **Form Validation** - Client-side validation with regex patterns
- **Local Storage** - Could be extended for user preferences

## 🚀 Getting Started

1. **Download Files**
   - `restaurant.html` - Main HTML file
   - `restaurant-styles.css` - CSS stylesheet
   - `restaurant-script.js` - JavaScript functionality

2. **Open in Browser**
   - Double-click `restaurant.html` or
   - Open with your preferred web browser

3. **Test Features**
   - Try the mobile menu (resize browser or use dev tools)
   - Filter menu items by category
   - Submit forms to see validation
   - Click gallery images for lightbox
   - Test on different devices

## 📋 Browser Support

- ✅ **Chrome 60+** - Full support
- ✅ **Firefox 55+** - Full support  
- ✅ **Safari 12+** - Full support
- ✅ **Edge 79+** - Full support
- ⚠️ **Internet Explorer** - Limited support (no CSS Grid)

## 🎨 Customization

### Colors
Edit CSS custom properties in `restaurant-styles.css`:
```css
:root {
    --primary-gold: #d4af37;
    --secondary-gold: #f4d03f;
    --dark-blue: #2c3e50;
    --light-gray: #f8f9fa;
}
```

### Content
- Replace images with your own restaurant photos
- Update text content in HTML file
- Modify menu items and prices
- Change contact information

### Functionality
- Add real form submission endpoints
- Integrate with reservation systems
- Connect to payment processing
- Add online ordering features

## 📞 Support

For questions or customization help:
- Email: support@bellavista.com
- Phone: (555) 123-4567

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ for Bella Vista Restaurant**
