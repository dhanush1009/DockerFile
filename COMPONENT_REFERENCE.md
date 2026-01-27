# UI/UX Component Quick Reference

## 🎨 Component Import Guide

### Buttons
```jsx
// Animated Buttons with variants
import { AnimatedButton, FloatingActionButton, IconButton } from "@/components/ui/animated-button";
import { Plus, Edit, Trash } from "lucide-react";

// Primary button
<AnimatedButton variant="primary" size="lg" onClick={handleClick}>
  Create Event
</AnimatedButton>

// Button with icon
<AnimatedButton variant="primary" icon={Plus}>
  Add New
</AnimatedButton>

// Loading state
<AnimatedButton loading={isSubmitting}>
  Submit
</AnimatedButton>

// Floating Action Button
<FloatingActionButton icon={Plus} label="Create" onClick={handleCreate} />

// Icon only button
<IconButton icon={Edit} variant="ghost" onClick={handleEdit} />
```

### Cards
```jsx
// Enhanced Event Card
import EventCardNew from "@/components/EventCardNew";

<EventCardNew
  id="123"
  title="Tech Conference 2026"
  organizer="Tech University"
  description="Annual technology conference"
  date="Jan 30, 2026"
  time="10:00 AM"
  location="Main Auditorium"
  tags={["Technology", "Conference"]}
  imageUrl="/path/to/image.jpg"
  attendees={250}
  registrationUrl="https://..."
/>
```

### Stats Cards
```jsx
import { StatsCard, MiniStatsCard, ProgressCard } from "@/components/ui/stats-card";
import { Users, Calendar, Briefcase } from "lucide-react";

// Large stats card
<StatsCard
  title="Total Events"
  value="1,234"
  icon={Calendar}
  trend="up"
  trendValue="+12%"
  color="orange"
  delay={0}
/>

// Mini stats card
<MiniStatsCard
  label="Active Users"
  value="500"
  icon={Users}
  color="blue"
/>

// Progress card
<ProgressCard
  title="Profile Completion"
  current={75}
  total={100}
  icon={Users}
  color="green"
/>
```

### Loading States
```jsx
import { 
  PageLoader, 
  EventCardSkeleton, 
  StatsCardSkeleton,
  Skeleton 
} from "@/components/ui/skeleton";

// Full page loader
<PageLoader text="Loading events..." />

// Event card skeleton
<EventCardSkeleton />

// Stats card skeleton
<StatsCardSkeleton />

// Custom skeleton
<Skeleton className="h-10 w-full" />
```

### Empty States
```jsx
import { 
  EmptyState,
  SearchEmptyState,
  EventsEmptyState,
  ApplicationsEmptyState,
  MentorsEmptyState 
} from "@/components/ui/empty-state";
import { Calendar } from "lucide-react";

// Generic empty state
<EmptyState
  icon={Calendar}
  title="No events found"
  description="Start by creating your first event"
  actionLabel="Create Event"
  onAction={handleCreateEvent}
/>

// Pre-built empty states
<SearchEmptyState searchQuery={query} onClear={clearSearch} />
<EventsEmptyState onCreateEvent={handleCreate} />
<ApplicationsEmptyState onBrowseJobs={browseJobs} />
<MentorsEmptyState onFindMentors={findMentors} />
```

### Toast Notifications
```jsx
import { useToastNotification } from "@/components/ui/toast-notification";

function MyComponent() {
  const toast = useToastNotification();

  const handleSuccess = () => {
    toast.success("Event created successfully!");
  };

  const handleError = () => {
    toast.error("Failed to create event");
  };

  const handleWarning = () => {
    toast.warning("Please fill all required fields");
  };

  const handleInfo = () => {
    toast.info("New feature available!");
  };

  return <button onClick={handleSuccess}>Create Event</button>;
}
```

### Hero Section
```jsx
import { HeroSection, FeatureSection } from "@/components/ui/hero-section";
import { Users, Calendar, Award } from "lucide-react";

// Hero Section
<HeroSection
  badge="Welcome to AllCollegeEvent"
  title="Discover Amazing Events"
  subtitle="Connect, Learn, Grow"
  description="Join thousands of students discovering and creating incredible events"
  primaryAction={{
    label: "Get Started",
    onClick: () => navigate("/auth")
  }}
  secondaryAction={{
    label: "Learn More",
    onClick: () => scrollToFeatures()
  }}
  image="/path/to/hero-image.png"
  gradient="from-orange-50 via-white to-blue-50"
/>

// Feature Section
<FeatureSection
  title="Why Choose Us"
  description="Everything you need in one platform"
  features={[
    {
      icon: Users,
      title: "Connect with Peers",
      description: "Network with students and professionals"
    },
    {
      icon: Calendar,
      title: "Discover Events",
      description: "Find events tailored to your interests"
    },
    {
      icon: Award,
      title: "Compete & Win",
      description: "Participate in competitions and showcase your skills"
    }
  ]}
/>
```

## 🎨 CSS Utility Classes

### Gradients
```jsx
// Text gradient
<h1 className="text-gradient">Gradient Text</h1>

// Background gradients
<div className="bg-gradient-primary">Primary Gradient</div>
<div className="bg-gradient-soft">Soft Gradient</div>
```

### Effects
```jsx
// Glass effect (frosted glass)
<div className="glass-effect">Frosted Glass</div>

// Glow shadows
<div className="shadow-glow">Glow Shadow</div>
<div className="shadow-glow-hover">Glow on Hover</div>

// Card hover effect
<div className="card-hover">Hoverable Card</div>
```

### Animations
```jsx
// Fade in animation
<div className="animate-fade-in">Fades In</div>

// Slide up animation
<div className="animate-slide-up">Slides Up</div>

// Scale in animation
<div className="animate-scale-in">Scales In</div>

// Shimmer loading effect
<div className="shimmer">Loading...</div>
```

## 🎯 Motion Animations (Framer Motion)

### Basic Animations
```jsx
import { motion } from "framer-motion";

// Fade in from bottom
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Hover effect
<motion.div
  whileHover={{ scale: 1.05, y: -5 }}
  whileTap={{ scale: 0.95 }}
>
  Hoverable Content
</motion.div>

// Staggered children
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    visible: { transition: { staggerChildren: 0.1 } }
  }}
>
  {items.map((item) => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      {item.name}
    </motion.div>
  ))}
</motion.div>
```

## 🎨 Color Palette

### Primary Colors
- Orange-500: `#FF7A00` (Primary brand color)
- Orange-600: `#E66D00` (Hover states)
- Red-500: `#EF4444` (Accent)

### Neutral Colors
- Gray-900: `#111827` (Headings)
- Gray-700: `#374151` (Body text)
- Gray-500: `#6B7280` (Muted text)
- Gray-100: `#F3F4F6` (Backgrounds)

### Semantic Colors
- Green-500: `#10B981` (Success)
- Red-500: `#EF4444` (Error)
- Yellow-500: `#F59E0B` (Warning)
- Blue-500: `#3B82F6` (Info)

## 📏 Spacing Scale

- `xs`: 0.25rem (4px)
- `sm`: 0.5rem (8px)
- `md`: 1rem (16px)
- `lg`: 1.5rem (24px)
- `xl`: 2rem (32px)
- `2xl`: 2.5rem (40px)
- `3xl`: 3rem (48px)

## 🔤 Typography Scale

```jsx
// Headings
<h1 className="text-5xl font-bold">H1 Heading</h1>
<h2 className="text-4xl font-bold">H2 Heading</h2>
<h3 className="text-3xl font-semibold">H3 Heading</h3>
<h4 className="text-2xl font-semibold">H4 Heading</h4>
<h5 className="text-xl font-semibold">H5 Heading</h5>

// Body text
<p className="text-base">Regular text</p>
<p className="text-lg">Large text</p>
<p className="text-sm">Small text</p>
<p className="text-xs">Extra small text</p>
```

## 🎯 Border Radius

```jsx
<div className="rounded-lg">Large rounded (0.5rem)</div>
<div className="rounded-xl">Extra large (0.75rem)</div>
<div className="rounded-2xl">2XL (1rem)</div>
<div className="rounded-3xl">3XL (1.5rem)</div>
<div className="rounded-full">Fully rounded</div>
```

## 📱 Responsive Breakpoints

```jsx
// Mobile first approach
<div className="
  text-base       // Mobile
  sm:text-lg      // Small screens (640px+)
  md:text-xl      // Medium screens (768px+)
  lg:text-2xl     // Large screens (1024px+)
  xl:text-3xl     // Extra large screens (1280px+)
">
  Responsive Text
</div>
```

## 🎨 Best Practices

### 1. Always Use Loading States
```jsx
{loading ? <EventCardSkeleton /> : <EventCardNew {...event} />}
```

### 2. Show Empty States
```jsx
{events.length === 0 ? (
  <EventsEmptyState onCreateEvent={handleCreate} />
) : (
  events.map(event => <EventCardNew key={event.id} {...event} />)
)}
```

### 3. Provide User Feedback
```jsx
const handleSubmit = async () => {
  toast.info("Submitting...");
  try {
    await submitForm();
    toast.success("Form submitted successfully!");
  } catch (error) {
    toast.error("Failed to submit form");
  }
};
```

### 4. Use Consistent Animations
```jsx
// Always use the same animation pattern for similar components
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
```

### 5. Maintain Visual Hierarchy
```jsx
// Primary action should be most prominent
<AnimatedButton variant="primary">Primary Action</AnimatedButton>
<AnimatedButton variant="outline">Secondary Action</AnimatedButton>
<AnimatedButton variant="ghost">Tertiary Action</AnimatedButton>
```

## 🚀 Performance Tips

1. **Lazy Load Images**: Use loading="lazy" attribute
2. **Optimize Animations**: Use transform and opacity only
3. **Debounce Search**: Wait for user to finish typing
4. **Virtualize Long Lists**: Use react-window for large datasets
5. **Code Splitting**: Lazy load route components

## 📚 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Radix UI](https://www.radix-ui.com/)

---

**Last Updated**: January 23, 2026
