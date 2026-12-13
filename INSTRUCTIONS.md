# 📍 PORTFOLIO RIZKI HABIBI - LOKASI & INSTRUKSI PENGGUNAAN

## 🎯 Lokasi File Portfolio

```
Lokasi Utama: C:\Users\hp\Desktop\portfolio-new
Backup/Referensi: https://github.com/kuro-myths/portofolio
```

## 📦 Struktur Project

```
portfolio-new/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout + metadata
│   ├── page.tsx                 # Main page (home)
│   ├── globals.css              # Global styles & animations
│   └── favicon.ico              # Browser icon
│
├── components/                  # Reusable React components
│   ├── Header.tsx              # Navigation bar
│   ├── Hero.tsx                # Hero section dengan visual
│   ├── Projects.tsx            # Projects showcase
│   ├── Skills.tsx              # Skills section
│   ├── CTA.tsx                 # Call-to-action section
│   └── Footer.tsx              # Footer component
│
├── public/                      # Static assets
│   ├── skills.svg              # Skills visualization
│   ├── developer.svg           # Developer illustration
│   ├── projects.svg            # Projects visualization
│   ├── achievement.svg         # Achievement icon
│   └── [other SVG files]
│
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind CSS config
├── next.config.js              # Next.js config
├── .eslintrc.json              # ESLint rules
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
├── PROJECT_SUMMARY.md          # Complete project summary
└── .git/                       # Git repository
```

---

## 🚀 Cara Menggunakan Portfolio

### 1. **Development Mode** (Local Testing)

```bash
# Masuk ke folder project
cd C:\Users\hp\Desktop\portfolio-new

# Install dependencies (jika belum)
npm install

# Run development server
npm run dev

# Buka browser: http://localhost:3000
```

### 2. **Production Build**

```bash
# Build untuk production
npm run build

# Start production server
npm start

# Server akan run di http://localhost:3000
```

### 3. **Linting & Quality Check**

```bash
# Check code quality
npm run lint
```

---

## 🌐 Deployment ke Vercel

### Opsi 1: Automatic Deploy (Recommended)

1. Buka https://vercel.com
2. Click "New Project"
3. Import GitHub repository: `kuro-myths/portofolio`
4. Vercel akan auto-detect Next.js framework
5. Click "Deploy"
6. ✅ Portfolio akan live dalam 1-2 menit

### Opsi 2: Manual Deploy dengan Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy ke Vercel
vercel

# Follow the prompts:
# - Link to Vercel account
# - Select project
# - Choose deployment options
# - Wait for deployment
```

**Live URL akan berupa**: `https://[project-name].vercel.app`

---

## 📝 Customization Guide

### 1. **Mengubah Informasi Personal**

Edit file `components/Hero.tsx`:
```tsx
// Ubah headline
<h1>Halo, saya <span>Nama Anda</span></h1>

// Ubah subtitle
<p>Profesi Anda · Lokasi Anda</p>

// Ubah tech stack
{['Teknologi 1', 'Teknologi 2', ...].map(...)}
```

### 2. **Menambah/Mengedit Projects**

Edit file `components/Projects.tsx`:
```tsx
const projects: Project[] = [
  {
    id: 'project-id',
    title: 'Project Name',
    description: 'Short description',
    longDescription: 'Long description',
    technologies: ['Tech1', 'Tech2'],
    link: 'https://project-link.com',
    icon: '🎯',
    status: 'active',
  },
  // Add more projects...
];
```

### 3. **Mengubah Color Scheme**

Edit file `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',      // Ganti dengan warna pilihan
      secondary: '#YOUR_COLOR',
      accent: '#YOUR_COLOR',
      // etc...
    },
  },
},
```

### 4. **Menambah Font Custom**

Edit file `app/layout.tsx`:
```tsx
import { YourFont } from 'next/font/google';

const yourFont = YourFont({ subsets: ['latin'] });

// Use in body className
<body className={yourFont.className}>
```

### 5. **Mengubah Content Lainnya**

- **Header links**: Edit `components/Header.tsx`
- **Skills**: Edit `components/Skills.tsx`
- **CTA content**: Edit `components/CTA.tsx`
- **Footer info**: Edit `components/Footer.tsx`
- **Global styles**: Edit `app/globals.css`

---

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint checks |

---

## 📊 Teknologi yang Digunakan

```
Frontend Framework:   Next.js 16.5.1
React Version:        19.3.1
Type Safety:          TypeScript 5
Styling:              Tailwind CSS 4.3
Build Tool:           Turbopack
Icons:                Lucide React 0.408
Deployment:           Vercel
```

---

## ✅ Project Status

| Component | Status | Notes |
|-----------|--------|-------|
| Homepage | ✅ Complete | Fully responsive |
| Navigation | ✅ Complete | Mobile menu working |
| Hero Section | ✅ Complete | With visual assets |
| Projects | ✅ Complete | Modular & scalable |
| Skills | ✅ Complete | 6 categories |
| CTA/Contact | ✅ Complete | WhatsApp & Email |
| Footer | ✅ Complete | Responsive layout |
| Build | ✅ Success | 752ms build time |
| TypeScript | ✅ Full Support | No errors |
| Responsiveness | ✅ Mobile-First | All devices tested |

---

## 🎨 Visual Features

✨ **Glass Morphism Effects**
- Transparent cards dengan blur background
- Border gradients untuk visual depth

🌈 **Gradient Animations**
- Gradient text effects
- Gradient backgrounds
- Smooth color transitions

⚡ **Smooth Animations**
- Fade-in animations
- Slide-up effects
- Bounce animations
- Scale on hover
- Staggered animation delays

📱 **Responsive Design**
- Mobile-first approach
- Tablet optimized
- Desktop enhanced
- Touch-friendly interactions

---

## 🔗 Important Links

| Resource | URL |
|----------|-----|
| **GitHub Repository** | https://github.com/kuro-myths/portofolio |
| **Live Demo** | https://rizki-habibi-portofolio.vercel.app |
| **Vercel Dashboard** | https://vercel.com/dashboard |
| **Next.js Docs** | https://nextjs.org/docs |
| **Tailwind CSS** | https://tailwindcss.com/docs |

---

## 🐛 Troubleshooting

### Build Error: "Cannot find module"
```bash
# Delete node_modules dan reinstall
rm -r node_modules package-lock.json
npm install
npm run build
```

### Port 3000 Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or run on different port
npm run dev -- -p 3001
```

### Git Issues
```bash
# Reset git status
git status

# Add all changes
git add .

# Commit
git commit -m "Your message"

# Push
git push origin main
```

---

## 📋 Deployment Checklist

- [ ] Update all personal information
- [ ] Customize colors & styling
- [ ] Update projects with real links
- [ ] Update skills section
- [ ] Test locally (`npm run dev`)
- [ ] Build for production (`npm run build`)
- [ ] Check for errors
- [ ] Commit to GitHub
- [ ] Deploy to Vercel
- [ ] Test live URL
- [ ] Configure custom domain (optional)

---

## 💡 Next Steps

1. **Immediate**: Deploy to Vercel
2. **Short-term**: Customize with your info
3. **Medium-term**: Add blog section
4. **Long-term**: Add contact form with email integration

---

## 📞 Support

- **GitHub Issues**: Report bugs on repository
- **Next.js Community**: https://github.com/vercel/next.js/discussions
- **Tailwind Support**: https://tailwindcss.com/docs
- **Vercel Support**: https://vercel.com/support

---

**Last Updated**: 2026-12-13
**Status**: ✅ PRODUCTION READY
**Version**: 1.0.0
