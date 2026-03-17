# Smart Seizure Detection Web App - Design Guidelines

## Design Approach
**Medical AI Interface Design** - Drawing inspiration from modern healthcare technology applications with a futuristic, trustworthy aesthetic that combines professional medical-grade design with cutting-edge AI visualization.

## Core Design Elements

### Typography
- **Headings**: Space Grotesk (bold, modern, tech-forward)
- **Body Text**: Inter (clean, highly readable for medical content)
- **Hierarchy**: Large bold headings for hero section, medium weights for feature cards, regular weights for body content

### Layout System
Primary spacing units: **2, 4, 6, 8, 12, 16, 20, 24** (Tailwind units)
- Section padding: py-16 to py-24 for major sections
- Card padding: p-6 to p-8
- Element spacing: gap-4 to gap-8 for grids
- Container max-width: max-w-7xl for main content areas

### Visual Treatment
**Glassmorphism Effects**:
- Frosted glass cards with backdrop-blur
- Semi-transparent backgrounds (bg-white/10 or bg-white/20)
- Subtle border with border-white/20
- Gentle shadow effects for depth

**Background**:
- Animated canvas-based brainwave visualization (dynamic, subtle wave patterns)
- Light gray base (hsl(215, 28%, 97%)) with overlay effects
- Continuous flowing animation suggesting neural activity

### Component Library

**Hero Section**:
- Large bold headline with medical AI branding
- Subheading explaining the seizure detection purpose
- Primary CTA button (upload/get started)
- Brain/medical iconography with floating animation
- Occupies 80-90vh with centered content

**Upload Section**:
- Large drag-and-drop zone with dashed border
- File format badges displaying all 10 supported formats (.npy, .edf, .csv, .txt, .mat, .fif, .set, .bdf, .gdf, .cnt)
- File size indicator when file selected
- Glassmorphic card container
- Upload icon with hover scale effect

**Results Display**:
- Color-coded cards: Green (safe/no seizure) or Red (alert/seizure detected)
- Large confidence percentage display
- Medical recommendation text
- Icon indicators (check circle for safe, alert triangle for seizure)
- Smooth fade-in animation on result appearance

**Info/Features Section**:
- 3-column grid showcasing key features
- Icons with floating/pulse animations
- Feature cards with glassmorphism
- Benefits and process explanation in alternating layouts

**Footer**:
- Medical disclaimer prominently displayed
- Technology acknowledgments
- Multi-column layout with navigation links
- Support/contact information

### Interaction Patterns
- **Hover Effects**: Subtle scale (1.02-1.05) and glow on cards
- **Transitions**: 0.3s cubic-bezier for smooth motion
- **Loading States**: Animated spinner with brainwave pulse during AI analysis
- **File Upload**: Interactive drag-over state with border highlight
- **Buttons**: Solid backgrounds with hover brightness increase

### Icons
Use **Lucide React** icons throughout:
- Brain, Activity, Shield for medical/AI features
- Upload, File for upload section
- CheckCircle, AlertTriangle for results
- Zap, TrendingUp for AI/analysis indicators

## Images
**Hero Section**: Feature a medical-grade visualization or abstract brain/neural network illustration as background overlay (not a traditional hero image, but integrated with the animated brainwave canvas). If using static imagery, show EEG waveforms or stylized brain scan aesthetics merged with the glassmorphic design.

**Info Section**: Include icons/illustrations representing the multi-format support, AI processing pipeline, and medical-grade analysis - these should be SVG-based from Lucide rather than photos.

## Page Structure
1. **Hero Section** (80-90vh) - Bold introduction with animated background
2. **Upload Section** (auto-height) - Glassmorphic upload interface
3. **Results Section** (conditional display) - Prediction output with color-coding
4. **Features Grid** (3 columns on desktop) - Key capabilities showcase
5. **Process Explanation** (2-column alternating) - How the AI works
6. **Footer** (multi-column) - Disclaimer and information

## Accessibility
- High contrast for medical-critical information (green/red results)
- Clear focus states on interactive elements
- ARIA labels for file upload and result sections
- Readable font sizes (minimum 16px for body)
- Color-blind friendly: Use icons alongside color coding

## Responsive Behavior
- Desktop (lg): 3-column grids, full glassmorphism effects
- Tablet (md): 2-column layouts, maintained effects
- Mobile: Single column stack, simplified animations, touch-friendly upload zone