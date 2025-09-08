# Basilica Enterprises Website

## Overview

Basilica Enterprises is a professional waterproofing services website serving as a digital presence for a building maintenance company in India. The site functions as a marketing and lead generation platform, showcasing the company's expertise in waterproofing solutions for roofs, bathrooms, terraces, and other building structures. The website follows a single-page application design with smooth navigation between sections including services, portfolio, testimonials, and contact information.

## Recent Changes (September 2025)

**Complete Website Redesign & Development:**
- Created a modern, professional single-page website with comprehensive sections
- Implemented responsive design optimized for all devices (mobile-first approach)
- Added smooth animations and interactions throughout the site
- Generated professional waterproofing-related images using AI
- Integrated contact information from the business pamphlet (phone: 6360797525/9901856358, email: basilicaenterprises@gmail.com)
- Added professional "building doctor" branding as per business tagline
- Implemented SEO-optimized structure and meta tags

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a **vanilla JavaScript, HTML, and CSS architecture** with no frontend frameworks. This approach prioritizes fast loading times, simplicity, and broad browser compatibility - crucial for a local service business targeting diverse users with varying internet speeds and device capabilities.

**Key Design Patterns:**
- **Class-based JavaScript architecture** with a central `BasilicaWebsite` class managing all site functionality
- **Component-based CSS** using BEM (Block Element Modifier) naming convention for maintainable styles
- **Mobile-first responsive design** ensuring accessibility across all device types
- **Progressive enhancement** where core content is accessible without JavaScript

### Styling and Design System
The CSS architecture implements a **design system approach** using CSS custom properties (variables) for consistent theming. The color palette reflects the waterproofing industry with blues as primary colors, complemented by accent colors for calls-to-action.

**Design System Features:**
- Centralized color palette with semantic naming
- Consistent spacing scale using rem units
- Predefined shadow and transition systems
- Typography hierarchy with Inter and Poppins font families

### JavaScript Functionality
The `BasilicaWebsite` class encapsulates all interactive features including:
- Mobile menu toggle with smooth animations
- Scroll-based header behavior and section highlighting
- Smooth scrolling navigation between page sections
- Form handling for contact inquiries
- Image fallback systems for reliable content delivery
- Responsive behavior handling for different screen sizes

### Performance Optimizations
- **Minimal dependencies** - only Font Awesome for icons and Google Fonts
- **Efficient event handling** with proper event delegation and cleanup
- **Lazy loading considerations** built into the architecture
- **CSS-only animations** where possible to reduce JavaScript overhead

## External Dependencies

### Content Delivery Networks (CDNs)
- **Google Fonts API** - Delivers Inter and Poppins font families for typography
- **Font Awesome CDN** - Provides scalable vector icons for UI elements like phone numbers and navigation

### Third-party Services
- **Direct phone linking** - Uses tel: protocol for immediate customer contact
- **Email integration** - Mailto links for contact functionality (implementation pending)

### Browser APIs
- **Intersection Observer API** - For scroll-based animations and section highlighting
- **CSS Custom Properties** - For dynamic theming and responsive design
- **Flexbox and CSS Grid** - For modern layout systems

### Potential Future Integrations
The architecture is prepared for:
- Google Analytics or similar tracking services
- Contact form backend services
- Google Maps integration for location display
- WhatsApp Business API for customer communication
- Performance monitoring tools