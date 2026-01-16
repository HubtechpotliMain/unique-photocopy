# Unique Photo Copy Center Website

A complete, modern printing and copying services website featuring a futuristic dark theme with neon accents and interactive elements. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion animations.

## 🌟 Features

### **8 Complete Pages**
1. **Home Page** - Hero section with workplace gallery, services showcase, tech features, testimonials, and CTA section
2. **Services** - Detailed printing services with competitive pricing and interactive elements
3. **About Us** - Company information and business background
4. **Contact Us** - Contact form with WhatsApp integration, location info, and business details
5. **Login** - User authentication with modern dark design
6. **Register** - Account creation with comprehensive form fields
7. **Plans** - Service plans and pricing information
8. **Profile** - User profile management

### **Design & Branding**
- **Color Palette**: Black-Gray-Cyan/Blue with neon accent colors
- **Theme**: Futuristic dark theme with glassmorphism effects and holographic highlights
- **Typography**: Modern font stack with gradient text effects
- **Interactive Design**: Animated backgrounds, floating particles, and hover effects
- **Mobile-First**: Fully responsive across all devices

## 🖨️ About Unique Photo Copy Center

Professional printing and copying services specializing in:
- Large format printing (A0, A1, A2 sizes)
- Blueprint printing and technical drawings
- Document scanning and digitization
- Binding and finishing services
- Business cards and promotional materials
- Same-day service delivery
- Quality guaranteed printing solutions

### **Key Components**
- Futuristic hero section with holographic elements and animations
- Workplace gallery with responsive image display
- WhatsApp integration for direct customer contact
- Animated background with cyber grid patterns and floating orbs
- Modern service cards with pricing and hover effects
- Professional testimonials section
- Enhanced contact forms with business information (GST details)
- Interactive navigation with company logo integration

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/hubtechpotli/Unique-Photocopy.git
   cd Unique-Photocopy
   ```

2. **Navigate to Frontend directory**
   ```bash
   cd Frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
Unique-Photo-Center/
├── Frontend/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx          # Home page with workplace gallery
│   │   ├── about/            # About Us page
│   │   ├── services/         # Services page
│   │   ├── contact/          # Contact Us page
│   │   ├── login/            # Login page
│   │   ├── register/         # Register page
│   │   ├── plans/            # Plans page
│   │   ├── profile/          # Profile page
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles with futuristic theme
│   ├── components/            # Reusable components
│   │   ├── navigation.tsx    # Navigation with company branding
│   │   ├── footer.tsx        # Footer with business info and GST details
│   │   ├── hero-section.tsx  # Hero with futuristic animations
│   │   ├── features-section.tsx # Printing services showcase
│   │   ├── tech-showcase.tsx # Technology features
│   │   ├── testimonials-section.tsx # Client testimonials
│   │   ├── plan-showcase.tsx # Service plans display
│   │   └── ui/               # UI components (buttons, cards, etc.)
│   ├── public/               # Static assets (images, logos, workplace photos)
│   │   ├── logo.jpg          # Company logo
│   │   ├── service1.jpg      # Workplace image (desktop)
│   │   ├── service2.jpg      # Workplace image (mobile)
│   │   └── New_Techpotli_Logo.png # TechPotli branding
│   ├── lib/                  # Utility functions and API configurations
│   ├── contexts/             # React contexts (Auth, etc.)
│   └── package.json          # Dependencies and scripts
├── Backend/                  # Backend server files
│   ├── server.js            # Main server file
│   ├── routes/              # API routes
│   ├── middleware/          # Authentication middleware
│   ├── config/              # Database and service configurations
│   └── package.json         # Backend dependencies
└── README.md                # Project documentation
```

## 🎨 Design System

### Colors
- **Primary Black**: `#000000` (Main background)
- **Dark Gray**: `#1f2937`, `#374151` (Card backgrounds)
- **Cyan**: `#06b6d4` (Primary accent color)
- **Blue**: `#3b82f6` (Secondary accent)
- **Neon Effects**: Glowing cyan/blue for interactive elements

### Typography
- **Headings**: System font stack with gradient text effects
- **Body Text**: Modern sans-serif with excellent readability
- **Special Effects**: Neon text with CSS glow effects

### Components
- **Buttons**: Primary (cyan gradient), Neon (glowing effects), Outline variants
- **Cards**: Glassmorphism with backdrop blur and subtle borders
- **Forms**: Dark theme with cyan focus states and WhatsApp integration
- **Interactive Elements**: CSS transforms with floating animations and holographic effects

### Animation Library
- **Framer Motion**: For smooth page transitions and micro-interactions
- **CSS Animations**: Custom keyframes for cyber grid, floating particles, and pulsing effects
- **Hover States**: Scale, glow, and transform effects on interactive elements
- **Background Effects**: Animated grid patterns, floating orbs, and holographic overlays

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components adapt seamlessly across devices with mobile-first CSS.

## 🔧 Customization

### Modifying Content
- Update service pricing in hero-section and services components
- Modify company information in footer (contact details, GST number, address)
- Change contact details across all pages
- Update testimonials in testimonials component
- Replace workplace images in public folder (service1.jpg, service2.jpg)

### Business Information Updates
- **Contact Details**: Phone: 9045336253, Email: uniquenet77@gmail.com
- **Address**: 52, Avas Vikas Colony, Jail Road, Near Bijali Ghar, Aligarh-202001
- **GST Number**: 09CMFPK6412H1Z1
- **Business Name**: Unique Photo Copy Center

### Styling Changes
- Modify color variables in `globals.css`
- Update component styles in individual component files
- Adjust responsive breakpoints as needed
- Customize glassmorphism and neon effects

### Adding New Pages
1. Create new page in `app/` directory
2. Add navigation link in `components/navigation.tsx`
3. Update footer links if needed
4. Maintain consistent futuristic design theme

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🏢 Business Contact

**Unique Photo Copy Center**
- **Address**: 52, Avas Vikas Colony, Jail Road, Near Bijali Ghar, Aligarh-202001
- **Phone**: 9045336253
- **Email**: uniquenet77@gmail.com
- **GST**: 09CMFPK6412H1Z1
- **Services**: Large format printing, blueprints, document scanning, binding

## 📞 Technical Support

For technical support or questions:
- Create an issue in the repository
- Contact the TechPotli development team

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on push
3. Configure environment variables if needed

### Other Platforms
- **Netlify**: Connect repository and build with `npm run build`
- **AWS Amplify**: Connect repository and build with `npm run build`
- **Traditional hosting**: Build with `npm run build` and upload `out/` directory

---

**Built with ❤️ by TechPotli Team**
# Unique Photo Center