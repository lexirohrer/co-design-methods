# Design Kit

A modern Next.js 14 application replicating the IDEO Design Kit website (designkit.org/methods.html), featuring:

- **Homepage**: Overview of the toolkit and human-centered design mindset
- **Methods Page**: Browse and filter design methods by design phase (Inspiration, Ideation, Implementation) and time constraint (Short, Medium, Long)
- **Method Detail Pages**: Full content for each design method
- **Case Studies Page**: Explore real-world examples of design thinking in action
- **Case Study Detail Pages**: Detailed case study content

## Features

- Interactive filtering system on the Methods page (design phase and time constraint)
- Search functionality to find specific methods
- Server components for data loading
- Client components for interactive filtering
- Responsive design that works on all devices
- Clean, modern UI with Tailwind CSS matching IDEO's design aesthetic
- Hot Module Replacement (HMR) for fast development

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Getting Started

### Prerequisites

- Node.js 18+ (or 20+ recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

The page will automatically reload when you make changes to the code.

### Build

Build the application for production:

```bash
npm run build
```

### Start Production Server

Start the production server:

```bash
npm start
```

## Project Structure

```
co-design-methods/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── methods/           # Methods pages
│   │   ├── page.tsx       # Methods listing page
│   │   └── [slug]/        # Dynamic method detail pages
│   └── cases/             # Case studies pages
│       ├── page.tsx       # Case studies listing page
│       └── [slug]/        # Dynamic case study detail pages
├── components/            # React components
│   ├── Navigation.tsx    # Main navigation component
│   ├── MethodsList.tsx   # Methods listing with filters (client component)
│   └── CasesList.tsx     # Case studies listing (client component)
├── data/                  # JSON data files
│   ├── methods.json      # All design methods data
│   └── cases.json        # All case studies data
└── public/               # Static assets (if any)
```

## Data Structure

### Methods

Methods are stored in `/data/methods.json` with the following structure:
- `id`: Unique identifier
- `slug`: URL-friendly identifier
- `title`: Method name
- `phase`: Design phase (inspiration, ideation, implementation)
- `question`: Question type (what-is, what-if, what-wows, what-works)
- `timeConstraint`: Time required (short, medium, long)
- `description`: Short description
- `fullContent`: Full method content (markdown-like format)

### Case Studies

Case studies are stored in `/data/cases.json` with the following structure:
- `id`: Unique identifier
- `slug`: URL-friendly identifier
- `title`: Case study title
- `category`: Category (e.g., Healthcare, Government)
- `region`: Geographic region
- `description`: Short description
- `fullContent`: Full case study content (markdown-like format)

## About

This toolkit is designed specifically for high-context cultures where indirect feedback is the norm. Based on a Fulbright Research Project conducted in Bangkok, Thailand.
