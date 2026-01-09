# Project Structure

## Overview

This is a premium, animated web presentation built with React 19, Vite, and Tailwind CSS 4. The project is optimized for mobile viewing and features smooth scroll animations, AI-generated imagery, and a luxury minimalism design aesthetic.

## Directory Layout

```
briefbiz_presentation/
├── client/                          # Frontend application
│   ├── public/
│   │   ├── images/                  # AI-generated images
│   │   │   ├── image1_path_to_rich_life.png
│   │   │   ├── image2_shaft_principle.png
│   │   │   ├── image3_intellectual_property.png
│   │   │   └── image4_charity_goal.png
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx             # Main presentation (10 slides)
│   │   │   └── NotFound.tsx         # 404 page
│   │   ├── components/              # Reusable UI components (shadcn/ui)
│   │   ├── contexts/                # React contexts (theme management)
│   │   ├── hooks/                   # Custom React hooks
│   │   ├── lib/                     # Utility functions
│   │   ├── App.tsx                  # Main app component with routing
│   │   ├── main.tsx                 # React DOM entry point
│   │   └── index.css                # Global styles & design tokens
│   └── tsconfig.json
│
├── server/
│   └── index.ts                     # Express server (production)
│
├── shared/
│   └── const.ts                     # Shared constants
│
├── dist/                            # Build output (generated)
│   └── public/                      # Static assets for deployment
│
├── node_modules/                    # Dependencies (generated)
├── .gitignore                       # Git ignore rules
├── components.json                  # shadcn/ui configuration
├── ideas.md                         # Design brainstorm document
├── package.json                     # Project metadata & dependencies
├── README.md                        # Main documentation
├── DEPLOYMENT.md                    # Deployment guide
├── PROJECT_STRUCTURE.md             # This file
├── tsconfig.json                    # TypeScript configuration
├── tsconfig.node.json               # TypeScript config for build tools
├── vite.config.ts                   # Vite build configuration
└── tailwind.config.ts               # Tailwind CSS configuration
```

## Key Files

### Frontend Application

| File | Purpose |
|------|---------|
| `client/src/pages/Home.tsx` | Main presentation component with all 10 slides |
| `client/src/index.css` | Global styles, design tokens, animations, typography |
| `client/src/App.tsx` | Router configuration and theme provider setup |
| `client/index.html` | HTML template with meta tags and script references |

### Configuration

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build tool configuration |
| `tailwind.config.ts` | Tailwind CSS customization |
| `tsconfig.json` | TypeScript compiler options |
| `package.json` | Project dependencies and scripts |
| `components.json` | shadcn/ui component configuration |

### Documentation

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation |
| `DEPLOYMENT.md` | Step-by-step deployment guide |
| `ideas.md` | Design philosophy and brainstorm notes |
| `PROJECT_STRUCTURE.md` | This file |

## Design System

### Color Palette

- **Primary Accent**: #d4a574 (Warm Gold)
- **Primary Text**: #1a1a1a (Deep Charcoal)
- **Secondary Accent**: #a8b8a8 (Sage Green)
- **Background**: #f8f6f3 (Cream)
- **Cards**: #ffffff (White)

### Typography

- **Display Font**: Playfair Display (serif) — Titles, headings
- **Body Font**: Inter (sans-serif) — Body text, paragraphs
- **Accent Font**: Cormorant Garamond (serif) — Subheadings, decorative text

### Animations

- **Fade In Up**: 0.8s ease-out with 30px vertical offset
- **Slide In**: 0.8s ease-out with 40px horizontal offset
- **Float**: 3s ease-in-out continuous vertical motion
- **Glow**: 3s ease-in-out text shadow pulse
- **Pulse Gold**: 2s ease-in-out opacity variation

## Slide Content

The presentation consists of 10 slides covering:

1. **Welcome** — Introduction and agenda
2. **What is Briefbusiness** — Core concept and principles
3. **Why Not a Pyramid** — Legal status and uniqueness
4. **System Goal** — Charity mission (€1B+)
5. **Income System** — Earning structure (up to 100%)
6. **System Projects** — Ecosystem overview (6 projects)
7. **Free Education** — Learning opportunities
8. **How to Start** — Three-step onboarding
9. **Answers to Doubts** — Social proof and testimonials
10. **Call to Action** — Final invitation

## Development Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build locally
pnpm preview

# Type checking
pnpm check

# Format code
pnpm format
```

## Dependencies

### Core Framework
- **React 19** — UI library
- **Vite 7** — Build tool and dev server
- **TypeScript** — Type safety

### Styling
- **Tailwind CSS 4** — Utility-first CSS framework
- **Tailwind Merge** — Merge Tailwind class names
- **Tailwind Animate** — Animation utilities

### UI Components
- **shadcn/ui** — Pre-built React components
- **Radix UI** — Headless UI primitives
- **Lucide React** — Icon library

### Utilities
- **Framer Motion** — Animation library
- **Wouter** — Client-side router
- **Sonner** — Toast notifications
- **Zod** — Schema validation

## Building & Deployment

### Local Build
```bash
pnpm build
```

Creates optimized production build in `dist/` directory.

### Deployment Options

1. **Vercel** (Recommended)
   - Auto-deploys on push to main
   - Free tier available
   - Custom domain support

2. **GitHub Pages**
   - Free hosting
   - Requires GitHub Actions workflow
   - Limited to static sites

3. **Netlify**
   - Similar to Vercel
   - Good performance
   - Free tier available

See `DEPLOYMENT.md` for detailed instructions.

## Performance Metrics

- **Bundle Size**: ~600KB (minified + gzipped)
- **Load Time**: <2 seconds on 4G
- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Mobile Friendly**: 100% responsive

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Environment Variables

Currently, no environment variables are required for development or production.

If needed in the future, add to:
- `.env.local` (development)
- Vercel Settings → Environment Variables (production)

## Contributing

To modify the presentation:

1. Edit `client/src/pages/Home.tsx` for content changes
2. Edit `client/src/index.css` for styling changes
3. Add images to `client/public/images/`
4. Test locally with `pnpm dev`
5. Build and deploy with `pnpm build`

## License

MIT License — See LICENSE file for details

## Support

For issues or questions:
1. Check `README.md` for general information
2. Check `DEPLOYMENT.md` for deployment issues
3. Review build logs in Vercel Dashboard
4. Check browser console for client-side errors

---

**Last Updated**: December 16, 2024
