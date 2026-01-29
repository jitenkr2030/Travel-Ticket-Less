# 🌍 TravelTicketLess - Travel Without Tickets

A comprehensive, full-stack travel platform that enables completely **ticket-less travel** using QR codes and digital passes. Plan, book, and travel without any paper tickets!

## 🎯 Core Features

### 🎫 **100% Ticket-Less Travel**
- **QR Code System**: Complete digital pass management
- **Mobile Wallet**: All your tickets in one place
- **Partner Scanning**: Vendors can scan QR codes for check-in
- **Offline Support**: QR codes work without internet

### 🤖 **AI-Powered Trip Planning**
- **Smart Itineraries**: AI generates personalized trip plans
- **Budget Optimization**: Get the best value for your money
- **Preference-Based Planning**: Tailored to your travel style
- **Real-time Updates**: Dynamic itinerary adjustments

### 🌍 **Destination Discovery**
- **Advanced Search**: Find destinations by location, budget, preferences
- **Rich Content**: Detailed guides, photos, and local tips
- **Trending Destinations**: Discover popular and emerging locations
- **Category Filtering**: Beach, Mountain, Heritage, Adventure, Spiritual

### 📱 **Mobile-First Experience**
- **Responsive Design**: Works perfectly on all devices
- **Mobile App Interface**: Dedicated mobile layouts
- **Touch-Friendly**: Optimized for mobile interactions
- **Bottom Navigation**: Intuitive mobile navigation

### 🏢 **Partner Management**
- **Vendor Dashboard**: Complete business management tools
- **Listing Management**: Hotels, tours, activities, transport
- **Booking Management**: Real-time booking updates
- **Revenue Analytics**: Comprehensive business insights

### 🛡️ **Admin Panel**
- **Platform Oversight**: Complete system management
- **User Management**: Monitor and manage all users
- **Analytics Dashboard**: Platform-wide insights
- **Content Moderation**: Ensure quality and safety

## 🚀 Technology Stack

### Frontend
- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **Framer Motion** for animations

### Backend
- **Next.js API Routes** for full-stack functionality
- **Prisma ORM** with SQLite database
- **JWT Authentication** for all user types
- **QR Code Generation** and validation

### Database
- **20+ Models** covering all aspects
- **Complete Relationships** between entities
- **Migration-Ready** schema
- **Seed Scripts** for demo data

## 🏗️ Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                     # API endpoints
│   │   ├── auth/               # Authentication
│   │   ├── bookings/           # Booking management
│   │   ├── destinations/       # Destination data
│   │   ├── notifications/      # Notification system
│   │   ├── partners/           # Partner APIs
│   │   ├── qr-code/            # QR code system
│   │   └── trip-planner/       # AI trip planning
│   ├── auth/                   # User auth pages
│   ├── admin/                  # Admin panel
│   ├── partner/                # Partner portal
│   ├── mobile/                 # Mobile interface
│   ├── destinations/           # Destination discovery
│   ├── trip-planner/           # AI trip planning
│   └── wallet/                 # Digital wallet
├── components/
│   ├── mobile/                 # Mobile components
│   ├── notifications/          # Notification system
│   └── ui/                     # shadcn/ui components
├── contexts/                    # React contexts
├── lib/                        # Utilities
└── hooks/                      # Custom hooks
```

## 🎮 Demo Credentials

### 👤 **User Access**
- **Email**: `demo@travelticketless.com`
- **Password**: Any password
- **Features**: Full user experience with wallet, bookings, notifications

### 🏢 **Partner Access**
- **Email**: `goa-paradise-resort@example.com`
- **Password**: Any password
- **Features**: Complete partner dashboard with QR scanning

### 🛡️ **Admin Access**
- **Username**: `admin`
- **Password**: `admin123`
- **Features**: Full platform management and analytics

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Bun (recommended) or npm/yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/jitenkr2030/Travel-Ticket-Less.git
cd Travel-Ticket-Less

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Set up the database
bun run db:push

# Seed demo data
bunx tsx scripts/seed-destinations.ts
bunx tsx scripts/seed-partners.ts
bunx tsx scripts/seed-demo-data.ts

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

```bash
# Development
bun run dev          # Start development server
bun run lint          # Run ESLint
bun run type-check    # Run TypeScript checks

# Database
bun run db:push       # Push schema to database
bun run db:studio     # Open Prisma Studio
bun run db:seed       # Seed database with demo data

# Production
bun run build         # Build for production
bun run start         # Start production server
```

## 🌟 Key Features in Detail

### 📱 **Mobile Experience**
- Dedicated mobile routes (`/mobile/*`)
- Touch-optimized interfaces
- Bottom navigation
- Swipe gestures
- Mobile-specific components

### 🔔 **Notification System**
- Real-time notifications
- Multiple types: booking, payment, reminders
- Read/unread status
- Push notification support
- Email integration

### 💳 **Payment & Wallet**
- Digital wallet integration
- Multiple payment methods
- Transaction history
- Wallet balance tracking
- Automatic refunds

### 📊 **Analytics & Reporting**
- User activity tracking
- Partner revenue analytics
- Platform-wide insights
- Booking trends
- Performance metrics

## 🔧 Configuration

### Environment Variables
Create a `.env` file with:

```env
# Database
DATABASE_URL="file:./db/custom.db"

# JWT Secret
JWT_SECRET="your-super-secret-jwt-key"

# Next.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret"
```

### Database Setup
The application uses SQLite with Prisma ORM. The schema includes:

- **Users & Authentication**
- **Partners & Listings**
- **Bookings & Payments**
- **Destinations & Itineraries**
- **Notifications & Reviews**
- **Wallet & Transactions**

## 🎯 Use Cases

### For Travelers
- Discover and explore destinations
- Plan trips with AI assistance
- Book hotels, tours, and activities
- Manage all bookings digitally
- Travel with QR code passes

### For Partners
- List and manage services
- Process bookings efficiently
- Scan QR codes for check-in
- Track revenue and analytics
- Communicate with customers

### For Admins
- Oversee platform operations
- Manage users and partners
- Monitor platform health
- Generate reports
- Ensure content quality

## 🛣️ Roadmap

### Upcoming Features
- [ ] Real-time chat support
- [ ] Advanced AI recommendations
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Payment gateway integrations
- [ ] Social features
- [ ] Loyalty program

### Technical Improvements
- [ ] Microservices architecture
- [ ] Advanced caching
- [ ] Real-time WebSocket features
- [ ] Advanced search with Elasticsearch
- [ ] Image processing with Cloudinary

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Process
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components by [shadcn/ui](https://ui.shadcn.com/)
- Database with [Prisma](https://www.prisma.io/)
- Icons by [Lucide](https://lucide.dev/)

## 📞 Support

For support, please:
- Create an issue on GitHub
- Email us at support@travelticketless.com
- Check our [Documentation](https://docs.travelticketless.com)

---

**🌍 TravelTicketLess - Your Complete Ticket-Less Travel Solution!**

*Plan. Book. Travel — No Paper. No Hassle.* ✈️🎫