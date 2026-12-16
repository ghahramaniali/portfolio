# Personal Portfolio Website

A clean, minimalist portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

### Adding Your Information

Edit `app/page.tsx` to personalize:
- Replace "Your Name" with your actual name
- Replace "Your Title" with your job title
- Update the tagline/description
- Update project titles and descriptions
- Add your LinkedIn, Email, and Resume links

### Adding Project Images

1. Place your project images in the `public/images/` folder
2. Name them: `project-1.jpg`, `project-2.jpg`, `project-3.jpg` (or use png/webp)
3. The images will automatically appear in the project cards

### SVG Icons

Icons are located in `assets/svgs/` following the SVG components pattern:
- Each icon is its own component
- Icons are exported from `assets/svgs/index.ts`
- Icon names are defined in `assets/svgs/svgName.ts` enum
- Use `<SvgComponent type={SvgName.IconName} />` to render icons

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
