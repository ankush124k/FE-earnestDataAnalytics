# Task Management System - Frontend

A modern React frontend for task management built with Next.js 14, Tailwind CSS, and responsive design.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Authentication**: JWT-based login/register with automatic token refresh
- **Task Management**: Full CRUD operations with real-time updates
- **Search & Filter**: Live search, status filtering, and pagination
- **User Experience**: Toast notifications, loading states, and error handling
- **Responsive Design**: Mobile-first approach with adaptive layouts

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **HTTP Client**: Native Fetch API
- **State Management**: React hooks (useState, useEffect)
- **Notifications**: Custom toast system

## Project Structure

```
frontend/
├── app/                          # Next.js App Router pages
│   ├── dashboard/
│   │   └── page.jsx             # Main dashboard with task list
│   ├── login/
│   │   └── page.jsx             # Login page
│   ├── register/
│   │   └── page.jsx             # Registration page
│   ├── layout.jsx               # Root layout with navigation
│   └── page.jsx                 # Home page (redirects to dashboard)
├── components/                   # Reusable React components
│   ├── TaskDashboard.jsx        # Main task management component
│   ├── TaskForm.jsx             # Task creation/editing form
│   ├── TaskItem.jsx             # Individual task display
│   ├── TaskList.jsx             # Task list with pagination
│   ├── AuthForm.jsx             # Login/register form
│   ├── Navbar.jsx               # Navigation bar
│   ├── Toast.jsx                # Notification system
│   └── LoadingSpinner.jsx       # Loading indicator
├── lib/                         # Utility functions
│   └── api.js                   # API client with authentication
├── .env.local                   # Environment variables
├── .env.example                 # Environment template
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Dependencies & scripts
└── .gitignore                   # Git ignore rules
```

## Prerequisites

- Node.js (v16 or higher)
- npm
- Backend API running (see backend README)

## Installation & Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Copy the `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

**Required Environment Variables:**

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Note**: The backend runs on port 5000, so make sure the backend is started first.

### 3. Start Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
```

## Application Flow

### 1. Authentication
- **Registration**: New users can create accounts
- **Login**: Existing users authenticate with email/password
- **Token Management**: Automatic token refresh on expiry
- **Logout**: Clear session and redirect to login

### 2. Task Management
- **Dashboard**: View all tasks with pagination
- **Create Tasks**: Add new tasks with title and description
- **Edit Tasks**: Update existing task details
- **Delete Tasks**: Remove tasks permanently
- **Toggle Status**: Mark tasks as complete/incomplete
- **Search**: Real-time search by task title
- **Filter**: Filter by completion status

### 3. User Interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Toast Notifications**: Success/error feedback for all actions
- **Loading States**: Visual feedback during API calls
- **Form Validation**: Client-side validation with error messages

## API Integration

The frontend communicates with the backend through a centralized API client (`lib/api.js`):

### Key Features:
- **Automatic Authentication**: Includes JWT tokens in requests
- **Token Refresh**: Automatically refreshes expired access tokens
- **Error Handling**: Comprehensive error handling with user feedback
- **Request/Response Logging**: Console logging for debugging

### API Endpoints Used:
- `POST /auth/register` - User registration
- `POST /auth/login` - User authentication
- `POST /auth/refresh` - Token refresh
- `POST /auth/logout` - User logout
- `GET /tasks` - Fetch tasks (with pagination/search/filter)
- `POST /tasks` - Create new task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `POST /tasks/:id/toggle` - Toggle task status

## Component Architecture

### Page Components (App Router)
- **Home (`/`)**: Redirects authenticated users to dashboard
- **Login (`/login`)**: Authentication form
- **Register (`/register`)**: User registration form
- **Dashboard (`/dashboard`)**: Main task management interface

### Reusable Components
- **TaskDashboard**: Main container managing task state and operations
- **TaskForm**: Modal form for creating/editing tasks
- **TaskItem**: Individual task display with actions
- **TaskList**: Paginated list of tasks
- **AuthForm**: Reusable form for login/register
- **Navbar**: Navigation with logout functionality
- **Toast**: Notification system for user feedback

## Styling & Design

### Tailwind CSS Classes Used:
- **Layout**: `flex`, `grid`, `container`, `mx-auto`
- **Spacing**: `p-4`, `m-2`, `space-y-4`
- **Colors**: `bg-blue-500`, `text-gray-700`, `border-gray-300`
- **Typography**: `text-xl`, `font-bold`, `text-center`
- **Interactive**: `hover:bg-blue-600`, `focus:ring-2`
- **Responsive**: `md:grid-cols-2`, `lg:w-1/2`

### Design Principles:
- **Mobile-First**: Responsive design starting from mobile
- **Consistent Spacing**: Using Tailwind's spacing scale
- **Accessible Colors**: Good contrast ratios
- **Interactive Feedback**: Hover states and focus indicators

## State Management

The application uses React hooks for state management:

- **useState**: Component-level state (tasks, loading, form data)
- **useEffect**: Side effects (API calls, token refresh)
- **Custom Hooks**: Could be extracted for reusable logic

### State Flow:
1. **Authentication State**: Stored in localStorage
2. **Task Data**: Fetched from API and stored in component state
3. **UI State**: Loading states, form visibility, pagination

## Error Handling

### Client-Side Errors:
- **Network Errors**: Connection issues, server unavailable
- **Authentication Errors**: Invalid tokens, expired sessions
- **Validation Errors**: Form validation, required fields
- **API Errors**: Server errors, invalid requests

### User Feedback:
- **Toast Notifications**: Success/error messages
- **Form Validation**: Real-time field validation
- **Loading Indicators**: Visual feedback during operations
- **Error Boundaries**: Graceful error handling (future enhancement)

## Performance Optimizations

### Current Optimizations:
- **Code Splitting**: Next.js automatic code splitting
- **Image Optimization**: Next.js Image component (not used yet)
- **Bundle Analysis**: Can be added with `@next/bundle-analyzer`

### Potential Improvements:
- **React.memo**: Memoize expensive components
- **useMemo/useCallback**: Optimize re-renders
- **Pagination**: Server-side pagination implemented
- **Caching**: Browser caching for static assets

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **Minimum Versions**: ES2018+ features supported

## Development Workflow

### Local Development:
1. Start backend server (`npm run dev` in backend/)
2. Start frontend server (`npm run dev` in frontend/)
3. Open `http://localhost:3000` in browser
4. Make changes with hot reload

### Debugging:
- **Browser DevTools**: Network tab for API calls
- **Console Logging**: API requests/responses logged
- **React DevTools**: Component inspection
- **Next.js DevTools**: Framework-specific debugging

## Testing

### Manual Testing Checklist:
- [ ] User registration with valid/invalid data
- [ ] User login with correct/incorrect credentials
- [ ] Token refresh on expiry
- [ ] Task creation, editing, deletion
- [ ] Task status toggling
- [ ] Search and filtering functionality
- [ ] Pagination controls
- [ ] Responsive design on different screen sizes
- [ ] Error handling and user feedback

### API Testing:
Use tools like Postman or Thunder Client to test endpoints independently.

## Deployment

### Build for Production:
```bash
npm run build
npm run start
```

### Environment Variables for Production:
```env
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

### Deployment Platforms:
- **Vercel**: Recommended for Next.js (automatic deployments)
- **Netlify**: Alternative with good Next.js support
- **Docker**: Containerized deployment
- **Traditional Hosting**: Build and serve static files

## Contributing

1. Follow React/Next.js best practices
2. Use Tailwind CSS for styling
3. Add proper error handling
4. Test on multiple screen sizes
5. Update this README for UI changes

## License

This project is part of an assignment submission.