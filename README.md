# Scribble It - Online Stationery Store

A comprehensive e-commerce website for stationery products built with HTML, CSS, and JavaScript. This project provides an online platform for customers to browse and purchase various stationery items including pens, notebooks, art materials, craft supplies, and other office essentials.

## 🎯 Project Overview

**Scribble It** is a modern, responsive e-commerce website designed for stationery enthusiasts, students, artists, and professionals. The website offers a wide range of stationery products organized into distinct categories with an intuitive shopping experience.

## ✨ Features

### 🛍️ E-commerce Functionality
- **Shopping Cart**: Add/remove items with real-time total calculation
- **Wishlist**: Save favorite items for later purchase
- **Product Categories**: Organized browsing experience
- **Price Filtering**: Sort products by price (Low to High, High to Low)
- **Buy Now**: Direct purchase option for individual items

### 📱 Responsive Design
- Mobile-first approach with Bootstrap 5.3.3
- Cross-device compatibility
- Modern UI with smooth transitions
- Interactive navigation menu

### 🎨 Product Categories
1. **Ball Pens** - Various pen types and brands
2. **Notebooks** - Different sizes and styles
3. **Art Materials** - Brushes, colors, canvas, and art supplies
4. **Craft Materials** - DIY and crafting essentials
5. **Other Materials** - Office supplies, organizers, and accessories

## 🏗️ Project Structure

```
sem 3 project/
├── index2.html              # Main homepage
├── pen.html                 # Ball pens category page
├── notebook.html            # Notebooks category page
├── art.html                 # Art materials category page
├── craft.html               # Craft materials category page
├── other.html               # Other materials category page
├── contact.html             # Contact page
├── script.js                # Main JavaScript functionality
├── style.css                # Main stylesheet
├── styles1.css              # Additional styles
├── images.jpeg              # Store logo
├── Art/                     # Art materials images
│   ├── a1.jpg - a8.jpg
│   └── artc.jpg
├── Craft/                   # Craft materials images
│   ├── c1.jpg - c8.jpg
│   └── craftc.jpg
├── Notebooks/               # Notebook images
│   ├── n1.jpg - n8.jpg
│   └── notec.jpg
├── Other/                   # Other materials images
│   ├── o1.jpg - o12.jpg
│   └── hc2.jpg
├── images/                  # Pen product images
│   ├── p1.jpg - p8.jpg
│   └── penc.jpg
└── index/                   # Homepage assets
    ├── i1.jpg - i6.jpg
    ├── Various brand logos
    └── App store links
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Installation
1. Clone or download the project files
2. Open `index2.html` in your web browser
3. The website is ready to use!

### Local Development
1. Extract the project files to a local directory
2. Open the project folder in your preferred code editor
3. Use a local server (like Live Server in VS Code) for best experience
4. Navigate to `index2.html` to start the application

## 🛠️ Technologies Used

### Frontend
- **HTML5** - Semantic markup and structure
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Interactive functionality
- **Bootstrap 5.3.3** - Responsive framework
- **Boxicons** - Icon library
- **Font Awesome** - Additional icons

### Key Features Implementation
- **Cart Management**: JavaScript arrays and DOM manipulation
- **Price Filtering**: Dynamic product sorting
- **Responsive Navigation**: Mobile-friendly menu system
- **Product Display**: Grid-based layout with hover effects

## 📋 Core Functionality

### Shopping Cart System
```javascript
// Add to cart functionality
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    updateCart();
}

// Cart total calculation
let total = cart.reduce((sum, product) => sum + product.price, 0);
```

### Product Filtering
- Sort by price (Low to High, High to Low)
- Dynamic product reordering
- Real-time filter application

### Navigation System
- Category-based navigation
- Mobile-responsive menu
- Smooth scrolling between sections

## 🎨 Design Features

### Visual Elements
- **Color Scheme**: Professional black, white, and accent colors
- **Typography**: Clean, readable fonts
- **Layout**: Grid-based product display
- **Animations**: Smooth hover effects and transitions

### User Experience
- Intuitive navigation
- Clear product information
- Easy-to-use cart and wishlist
- Mobile-optimized interface

## 📞 Contact Information

**Store Details:**
- **Manager**: Krupesh Patel
- **Volunteer Coordinator**: Isha Rupareliya
- **Address**: Mavdi Main Road, Rajkot, Gujarat
- **Email**: scribbleitstore@gmail.com
- **Phone**: +91 9558359356

## 🌟 Key Highlights

### Product Range
- **Pens**: From basic ball pens to premium fountain pens
- **Notebooks**: Various sizes (A4, A5) and styles
- **Art Supplies**: Professional-grade art materials
- **Craft Items**: DIY and creative supplies
- **Office Essentials**: Calculators, organizers, and accessories

### Brand Partnerships
- Faber Castell
- Doms
- Cello
- Pentel
- And many more trusted brands

## 🔧 Customization

### Adding New Products
1. Add product images to appropriate category folder
2. Update HTML with new product structure
3. Ensure JavaScript functions are properly linked

### Styling Modifications
- Edit `style.css` for main styling
- Modify `styles1.css` for additional styles
- Update Bootstrap classes for layout changes

## 📱 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🚀 Future Enhancements

### Potential Improvements
- User authentication system
- Payment gateway integration
- Product search functionality
- User reviews and ratings
- Order tracking system
- Inventory management
- Admin dashboard

## 📄 License

This project is created for educational purposes as part of Semester 3 coursework.

## 👥 Contributing

This is an academic project. For educational purposes, feel free to:
- Study the code structure
- Learn from the implementation
- Suggest improvements for learning

## 📞 Support

For any questions or support regarding this project, please contact:
- **Email**: scribbleitstore@gmail.com
- **Phone**: +91 9558359356

---

**Scribble It Stationery Mart** - Your one-stop destination for all stationery needs! 🖋️📚🎨
