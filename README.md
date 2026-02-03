# Second Shelf - Campus Classifieds

A modern, Gen-Z friendly campus marketplace for students to buy, sell, and give away items like textbooks, calculators, lab equipment, and more. Built with React, Node.js, and MongoDB.

## 🚀 Features

- **Modern UI/UX**: Clean, minimal design with glassmorphism effects and smooth animations
- **No Authentication**: Simple and accessible - anyone can list or mark items as sold
- **Responsive Design**: Mobile-first approach that works on all devices
- **Real-time Updates**: Items are marked as sold instantly
- **Search & Filter**: Find items by name or condition
- **Toast Notifications**: User-friendly feedback for all actions
- **Free Items Support**: Special highlighting for free items

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **React Router** for navigation
- **Axios** for API calls
- **React Hot Toast** for notifications

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **REST API** architecture
- **CORS** enabled for frontend communication

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Second-Shelf
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file (copy from example)
cp .env.example .env

# Update .env with your MongoDB URI
# Default: MONGODB_URI=mongodb://localhost:27017/second-shelf

# Start the server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
Second-Shelf/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── ItemCard.jsx
│   │   │   └── SellItemForm.jsx
│   │   ├── pages/              # Page components
│   │   │   └── HomePage.jsx
│   │   ├── services/           # API services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                     # Node.js backend
│   ├── models/
│   │   └── Item.js            # MongoDB schema
│   ├── routes/
│   │   └── items.js           # API routes
│   ├── controllers/
│   │   └── itemController.js  # Business logic
│   ├── server.js              # Express server
│   ├── package.json
│   └── .env
└── README.md
```

## 🎯 API Endpoints

### Items
- `POST /api/items` - Create a new item
- `GET /api/items` - Get all available items
- `PATCH /api/items/:id/sold` - Mark item as sold

### Request/Response Examples

#### Create Item
```javascript
POST /api/items
{
  "itemName": "Engineering Textbook",
  "price": "25.99",
  "condition": "Used",
  "contactInfo": "student@email.com"
}
```

#### Get Items
```javascript
GET /api/items
// Returns array of available items
```

#### Mark as Sold
```javascript
PATCH /api/items/123/sold
// Returns updated item with status: "Sold"
```

## 🎨 UI Features

- **Glassmorphism Cards**: Modern frosted glass effect
- **Gradient Text**: Eye-catching headings
- **Smooth Animations**: Micro-interactions with Framer Motion
- **Hover Effects**: Interactive card animations
- **Loading States**: Skeleton loaders for better UX
- **Empty States**: Helpful messages when no items exist
- **Toast Notifications**: Success/error feedback
- **Responsive Grid**: Adapts to all screen sizes

## 🔧 Development

### Running in Development Mode

1. Start MongoDB (if using local installation)
2. Start backend server: `cd server && npm run dev`
3. Start frontend: `cd client && npm run dev`

### Environment Variables

#### Server (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/second-shelf
```

## 📱 Mobile Support

The application is fully responsive and works seamlessly on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Key Features Explained

### Sell Item Form
- Modal-based form with validation
- Support for "Free" items
- Condition selection (New, Like New, Used)
- Contact information field
- Real-time form validation

### Item Cards
- Displays all item information
- Visual condition badges
- Highlighted "FREE" items
- One-click "Mark as Sold" functionality
- Posted date tracking

### Search & Filter
- Real-time search by item name
- Filter by condition
- Clear filters option
- Result count display

## 🚀 Production Deployment

### Backend Deployment
1. Set up MongoDB Atlas or production database
2. Update environment variables
3. Deploy to your preferred platform (Heroku, Vercel, etc.)

### Frontend Deployment
1. Update API base URL for production
2. Build the application: `npm run build`
3. Deploy to static hosting (Vercel, Netlify, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env file

2. **CORS Issues**
   - Backend should be running on port 5000
   - Frontend proxy is configured in vite.config.js

3. **Port Already in Use**
   - Change PORT in server/.env
   - Kill existing processes

4. **Dependencies Not Found**
   - Run `npm install` in both client and server directories
   - Clear node_modules and reinstall if needed

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check the troubleshooting section above
- Review the API documentation

---

**Built with ❤️ for students**
