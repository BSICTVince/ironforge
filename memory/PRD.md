# IronForge Fitness Website - PRD

## Original Problem Statement
Build a website similar to Spiderman launch website but dedicated for a gym instructor and workout business with:
- Single page navigation: Home, About, Programs, Gallery, Workouts, Contact
- Programs and Workouts have dedicated separate page templates
- Modern animations: entrance animations, fade from left/right, parallax effects
- Cinematic, bold visual style

## Architecture
- **Frontend**: React 19 with framer-motion for animations, Tailwind CSS for styling
- **Backend**: FastAPI with MongoDB
- **Routing**: React Router (/, /programs, /workouts)
- **Design Theme**: Dark cinematic fitness (Spiderman-inspired)

## User Personas
1. **Fitness Enthusiasts**: Looking for professional training
2. **Beginners**: Seeking structured workout programs
3. **Athletes**: Needing advanced coaching

## Core Requirements (Static)
- [x] Single-page home with smooth scroll navigation
- [x] Hero section with parallax effect
- [x] About section featuring Coach Marcus
- [x] Training programs preview with bento grid layout
- [x] Image gallery with gym photos
- [x] Workouts preview section
- [x] Contact form with backend integration
- [x] Dedicated Programs page with pricing
- [x] Dedicated Workouts page with weekly schedule
- [x] Mobile responsive design
- [x] Modern entrance animations (framer-motion)
- [x] Footer with social links

## What's Been Implemented (Feb 16, 2026)
- Complete 3-page React website with cinematic dark fitness theme
- Brand: IronForge Fitness
- Parallax hero sections on all pages
- Scroll-triggered entrance animations (fade up, left, right, scale)
- Contact form API endpoint (POST /api/contact)
- Mobile-responsive navbar with hamburger menu
- Coach profile section with stats (12+ years, 500+ clients)
- Training program cards (Strength, HIIT, Personal, Group)
- Membership pricing cards (Starter $99, Pro $199, Elite $349)
- Workout library with 4 signature programs
- Weekly training schedule
- Gallery grid with gym images
- Footer with newsletter signup

## Prioritized Backlog

### P0 (Critical)
- All complete ✓

### P1 (High Priority)
- Add booking/scheduling integration
- Implement client testimonials section
- Add progress tracker feature

### P2 (Medium Priority)
- Video demo integration for exercises
- Client transformation gallery
- Blog/tips section
- Online payment integration

## Next Tasks
1. Add class booking calendar
2. Integrate Stripe for membership payments
3. Add client testimonials carousel
4. Create workout video library
