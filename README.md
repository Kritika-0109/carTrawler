# CarTrawler Car Rental Application

A React-based car rental application that displays available vehicles from the CarTrawler API with sorting, filtering, and detailed car information.

## Features

- **Car List Display**: Shows available rental cars with images, prices, and specifications
- **Sorting Functionality**: Sort cars by price, vendor, passengers, or model
- **Car Details**: Individual pages for each car with comprehensive information
- **Responsive Design**: Clean, modern UI that works on desktop and mobile
- **Real-time Data**: Fetches live data from CarTrawler API with local fallback

## Technical Stack

- **React 19.1.1** with React Router for navigation
- **Vite** as the build tool and dev server
- **Vanilla CSS** for styling (no frameworks)
- **ESLint** for code quality

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (Vite requirement)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd cartrawler-test
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── CarCard.jsx          # Individual car card component
│   ├── CarList.jsx          # Car grid list component
│   ├── Legend.jsx           # Pickup/Return location display
│   └── SortDropdown.jsx     # Sorting controls
├── pages/
│   ├── Home.jsx             # Main car listing page
│   └── CarPage.jsx          # Individual car detail page
├── utils/
│   ├── parseFeed.js         # API data normalization
│   └── SortCar.js           # Car sorting logic
├── styles/
│   ├── globals.css          # Global styles
│   └── component.css        # Component-specific styles
├── data.json                # Local fallback data
└── index.css                # Main stylesheet
```

## API Integration

The application fetches data from:
- **Primary**: `https://ajaxgeo.cartrawler.com/ctabe/cars.json`
- **Fallback**: Local `data.json` file

## Features Implemented

### Core Requirements ✅
- [x] Parse JSON feed from CarTrawler API
- [x] Visual representation of car list with all attributes
- [x] Individual car detail pages
- [x] Price-based default sorting with dropdown
- [x] Pickup/Return location legend
- [x] Responsive design
- [x] Clean, organized code structure

### Additional Features ✅
- [x] Car images with lazy loading
- [x] Multiple sorting options (price, vendor, passengers, model)
- [x] Loading states and error handling
- [x] Currency formatting
- [x] Hover effects and smooth transitions
- [x] Mobile-responsive grid layout
- [x] Back navigation from detail pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- The application uses modern React features (hooks, functional components)
- CSS is written from scratch without frameworks to demonstrate CSS skills
- All car attributes from the API are displayed
- Error handling includes fallback to local data
- The app is fully responsive and accessible

## Production Build

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## License

This project is created for assessment purposes.
