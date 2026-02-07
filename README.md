# Sylertron v1 - Modern React Application

A professional, well-structured React.js application built with Vite, featuring a scalable architecture, reusable components, and best practices for enterprise-level development.

## Overview

Sylertron v1 is a modern web application that showcases a clean code structure and professional development patterns. It includes authentication, theme switching, responsive design, smooth animations, and a comprehensive technology stack display.

### Key Features

- 🚀 **Vite-based Setup** - Lightning-fast development experience
- ⚛️ **React 19** - Latest React with hooks and modern patterns
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🌙 **Dark Mode Support** - Theme switching capability
- 🔐 **Authentication System** - User login and session management
- 📱 **Responsive Design** - Mobile-first approach
- ✨ **Smooth Animations** - Framer Motion for engaging UX
- 🛣️ **React Router v7** - Client-side routing
- 📁 **Scalable Architecture** - Well-organized folder structure

---

## Project Structure

```
src/
├── assets/
│   ├── images/          # Image files and media assets
│   ├── icons/           # Icon components and SVG files
│   └── styles/          # Global and shared styles
├── components/
│   ├── common/          # Reusable UI components (Button, Card, Input, etc.)
│   ├── layout/          # Layout components (Navbar, Footer, Layout wrapper)
│   ├── home/            # Home page components (Hero, Services, Technologies, Vision)
│   └── animations/      # Animation wrappers (PageTransition, ScrollReveal)
├── pages/
│   ├── Home/            # Home page
│   ├── About/           # About page
│   ├── Contact/         # Contact page
│   ├── Login/           # Login page
│   ├── SignUp/          # Sign Up page
│   └── NotFound/        # 404 page
├── context/             # React Context for global state (Auth, Theme)
├── hooks/               # Custom React hooks (useAuth, useTheme, useFormValidation, etc.)
├── routes/              # Routing configuration (AppRoutes.jsx)
├── services/            # API calls and business logic
│   ├── api.config.js    # API configuration and base setup
│   ├── auth.service.js  # Authentication service
│   └── contact.service.js # Contact service
└── utils/
    ├── constants.js     # Application constants
    ├── validation.js    # Form validation utilities
    ├── animations.js    # Animation utility functions
    └── techIcons.jsx    # Technology stack icons and colors
```

### Architecture Principles

1. **Separation of Concerns**
   - UI components only handle presentation
   - Services handle API integration
   - Context manages application state
   - Hooks encapsulate reusable logic

2. **Reusability**
   - Components are generic and configurable
   - Hooks abstract common patterns
   - Utilities provide shared functions
   - Services centralize data access

3. **Maintainability**
   - Clear folder structure
   - Consistent naming conventions
   - Single responsibility principle
   - DRY (Don't Repeat Yourself)

4. **Scalability**
   - Easy to add new pages
   - Easy to add new components
   - Easy to add new services
   - Easy to extend hooks and utilities

---

## Installation & Setup

### Prerequisites

- **Node.js** v18+ or **v20+**
- **npm** v9+ or **yarn** v3.6+

### Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sylertronv1
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Create environment file** (optional)
   ```bash
   cp .env.example .env.local
   ```
   
   Environment variables available:
   ```
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   
   The application will be available at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   # or
   yarn build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   # or
   yarn preview
   ```

7. **Lint code**
   ```bash
   npm run lint
   # or
   yarn lint
   ```

---

## Component Library

### Common Components

All reusable components are located in `src/components/common/`:

#### **Button**
Reusable button component with multiple variants.

```jsx
import { Button } from '@/components/common'

export default function Example() {
  return (
    <>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button loading>Loading</Button>
    </>
  )
}
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'outline'` (default: `'primary'`)
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `loading`: `boolean` (default: `false`)
- `disabled`: `boolean` (default: `false`)
- `onClick`: function
- `type`: `'button' | 'submit' | 'reset'` (default: `'button'`)

#### **Card**
A flexible card component for content containers.

```jsx
import { Card } from '@/components/common'

export default function Example() {
  return (
    <Card>
      <h3>Card Title</h3>
      <p>Card content goes here</p>
    </Card>
  )
}
```

#### **Input**
Form input component with validation support.

```jsx
import { Input } from '@/components/common'

export default function Example() {
  return (
    │   ├── SignUp/          # Sign Up page
      type="email" 
      placeholder="Enter email"
      error="Invalid email"
    />
  )
}
```

#### **ThemeToggle**
Component for switching between light and dark themes.

```jsx
import { ThemeToggle } from '@/components/common'

export default function Example() {
  return <ThemeToggle />
}
```

### Layout Components

#### **Layout**
Main layout wrapper that includes Navbar and Footer.

```jsx
<Layout>
  <main>Your page content</main>
</Layout>
```

#### **Navbar**
Navigation bar with responsive design and theme toggle.

#### **Footer**
Application footer with links and information.

### Animation Components

#### **PageTransition**
Wraps pages for smooth page transitions.

```jsx
import { PageTransition } from '@/components/animations'

export default function MyPage() {
  return (
    <PageTransition>
      <div>Page content</div>
    </PageTransition>
  )
}
```

#### **ScrollReveal**
Reveals elements on scroll with animation.

```jsx
import { ScrollReveal } from '@/components/animations'

export default function Example() {
  return (
    <ScrollReveal direction="up">
      <div>Content that reveals on scroll</div>
    </ScrollReveal>
  )
}
```

---

## Custom Hooks

### useAuth()
Manage authentication state and operations.

```jsx
import { useAuth } from '@/hooks'

export default function Profile() {
  const { isAuthenticated, username, login, logout } = useAuth()

  return (
    <>
      {isAuthenticated ? (
        <>
          <p>Welcome, {username}!</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={() => login('email@example.com', 'password')}>Login</button>
      )}
    </>
  )
}
```

### useTheme()
Access and manage theme state.

```jsx
import { useTheme } from '@/hooks'

export default function ThemeExample() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button onClick={toggleTheme}>
      Current: {isDark ? 'Dark' : 'Light'}
    </button>
  )
}
```

### useLocalStorage()
Persist data in browser's local storage.

```jsx
import { useLocalStorage } from '@/hooks'

export default function Preferences() {
  const [preferences, setPreferences] = useLocalStorage('userPrefs', {})

  return <>{/* Use like useState */}</>
}
```

### useFormValidation()
Handle form validation with custom rules.

```jsx
import { useFormValidation } from '@/hooks'

export default function LoginForm() {
  const { values, errors, handleChange, handleSubmit } = useFormValidation(
    { email: '', password: '' },
    {
      email: ['required', 'email'],
      password: ['required', 'minLength:6']
    },
    onSubmit
  )

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={values.email} onChange={handleChange} />
      {errors.email && <span>{errors.email}</span>}
      <button type="submit">Login</button>
    </form>
  )
}
```

---

## Services & API Integration

### API Configuration

Located in `src/services/api.config.js`:

```javascript
export default {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
}
```

### Authentication Service

`src/services/auth.service.js` - Handles user login/logout:

```javascript
import { authService } from '@/services'

// Login
const result = await authService.login(email, password)
if (result.success) {
  // Handle success
}

// Logout
await authService.logout()
```

### Creating New Services

**Step 1:** Create a new service file

```javascript
// src/services/users.service.js
import apiConfig from './api.config'

export const getUser = async (id) => {
  try {
    const response = await fetch(`${apiConfig.baseURL}/users/${id}`)
    return await response.json()
  } catch (error) {
    console.error('Error fetching user:', error)
    throw error
  }
}

export const usersService = { getUser }
```

**Step 2:** Use in components/pages

```jsx
import { usersService } from '@/services'

export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    usersService.getUser(userId).then(setUser)
  }, [userId])

  return <div>{user?.name}</div>
}
```

---

## Routing

Routes are centralized in `src/routes/AppRoutes.jsx`:

```jsx
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout'
import { Home, About, Contact, Login, NotFound } from '@/pages'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
```

### Adding New Routes

To add a new route, simply add it to the Routes configuration in `AppRoutes.jsx`.

---

## Utilities

### Constants
Application-wide constants in `src/utils/constants.js`.

### Validation
Form validation utilities in `src/utils/validation.js`.

### Animations
Animation helper functions in `src/utils/animations.js`.

### Tech Icons
Technology stack with official colors in `src/utils/techIcons.jsx`:

```jsx
import { TECHNOLOGIES_MAP, TECHNOLOGY_CATEGORIES } from '@/utils/techIcons'

// Each technology has name, Icon, and official color
const tech = {
  name: 'React',
  Icon: SiReact,
  color: '#61DAFB'
}
```

---

## Context Management

### AuthContext
Manages user authentication state globally.

```jsx
import { useAuth } from '@/hooks'

const { isAuthenticated, username, login, logout } = useAuth()
```

### ThemeContext
Manages light/dark theme state globally.

```jsx
import { useTheme } from '@/hooks'

const { isDark, toggleTheme } = useTheme()
```

---

## Styling

The project uses **Tailwind CSS** for styling with custom configuration:

- **Responsive Design:** Mobile-first approach with breakpoints
- **Dark Mode:** Built-in dark mode support
- **Custom Theme:** Extended colors and utilities

View configuration in `tailwind.config.js` and `postcss.config.js`.

---

## Development Workflow

### Code Quality

1. **ESLint** for code linting:
   ```bash
   npm run lint
   ```

2. **Follow coding conventions:**
   - Use functional components with hooks
   - Use camelCase for variables and functions
   - Use PascalCase for components
   - Write descriptive names

### Best Practices

- ✅ Keep components small and focused
- ✅ Extract logic into custom hooks
- ✅ Use services for API calls
- ✅ Keep state as localized as possible
- ✅ Use context for global state only
- ✅ Document complex logic with comments
- ✅ Write semantic HTML
- ✅ Use error boundaries for error handling

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (14+)
- Edge (latest)

---

## Dependencies

### Production
- **React** v19 - UI library
- **React DOM** v19 - React rendering
- **React Router DOM** v7 - Client-side routing
- **Framer Motion** v12 - Animation library
- **React Icons** v5 - Icon library (Simple Icons)
- **TailwindCSS** v3 - Utility CSS framework

### Development
- **Vite** v7 - Build tool
- **ESLint** v9 - Code linting
- **PostCSS** v8 - CSS processing

---

## Performance Optimization

1. **Code Splitting** - Routes are automatically code-split by Vite
2. **Image Optimization** - Use appropriate formats and sizes
3. **Lazy Loading** - Load components on demand
4. **Memoization** - Use React.memo for expensive components
5. **Bundle Analysis** - Monitor bundle size

---

## Troubleshooting

### Port Already in Use
If port 5173 is already in use:
```bash
npm run dev -- --port 3000
```

### Clear Cache
```bash
npm run build
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
npm install
```

### Module Not Found
Ensure all imports use correct paths relative to `src/`.

---

## Future Enhancements

- [ ] Unit tests with Vitest
- [ ] E2E tests with Playwright
- [ ] TypeScript migration
- [ ] GraphQL integration
- [ ] State management with Zustand
- [ ] Internationalization (i18n)
- [ ] Progressive Web App (PWA)
- [ ] API rate limiting
- [ ] Advanced caching strategies

---

## Contributing

1. Create a feature branch
2. Make your changes
3. Follow the existing code style
4. Test your changes
5. Submit a pull request

---

## License

MIT License - Feel free to use this project in your own applications.

---

## Support & Documentation

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [React Router Documentation](https://reactrouter.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)

---

## Project Checklist

- ✅ Folder structure matches requirements
- ✅ Each component and page in its own folder
- ✅ Reusable components (Button, Card, Input, etc.)
- ✅ Routing with React Router v7
- ✅ Centralized API configuration
- ✅ Services layer for API integration
- ✅ Custom hooks (useAuth, useTheme, useFormValidation, useLocalStorage)
- ✅ Utilities (constants, validation, animations)
- ✅ Context for global state
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Tech stack with official colors
- ✅ Professional README documentation
- ✅ Clean, readable, well-organized code
- ✅ No API logic in components
- ✅ Application runs successfully

---

**Last Updated:** February 7, 2026
**Version:** 1.0.0
