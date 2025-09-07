# Dashboard Application - Frontend Trainees Assignment

A dynamic, interactive dashboard application built with React that allows users to create, manage, and customize widgets across different categories.

## 🎯 Assignment Requirements Fulfilled

✅ **Dynamic Dashboard Creation**: JSON-based configuration for categories and widgets  
✅ **Dynamic Widget Management**: Add and remove widgets from categories  
✅ **Custom Widget Creation**: Add widgets with custom names and text  
✅ **Widget Removal**: Cross icon on each widget + uncheck from category list  
✅ **Search Functionality**: Search across all widgets  
✅ **React Technology**: Built with React.js  
✅ **State Management**: React Context API for local state management  
✅ **GitHub Repository**: Code shared via GitHub link  

## 🚀 Features

- **Dynamic Categories**: CNAAP Dashboard, CWPP Dashboard, Registry Scan
- **Multiple Widget Types**: Doughnut charts, horizontal bar charts, placeholder widgets
- **Interactive Widgets**: Add, remove, and customize widgets
- **Search Functionality**: Real-time search across all widgets
- **Responsive Design**: Modern UI with Tailwind CSS
- **Smooth Animations**: Slide-in modals and hover effects
- **Professional Styling**: Clean, modern dashboard interface

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **Styling**: Tailwind CSS 4.1.13
- **Charts**: Recharts 3.1.2
- **Build Tool**: Vite 7.1.2
- **State Management**: React Context API
- **Icons**: Custom SVG icons

## 📁 Project Structure

```
dashboard-app/
├── public/
│   ├── vite.svg
│   └── ringing.png
├── src/
│   ├── components/
│   │   ├── AddWidgetForm.jsx
│   │   ├── AddWidgetFormModal.jsx
│   │   ├── AddWidgetModal.jsx
│   │   ├── Category.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DoughnutChart.jsx
│   │   ├── LargeDoughnutChart.jsx
│   │   ├── SearchBar.jsx
│   │   └── Widget.jsx
│   ├── context/
│   │   └── DashboardContext.jsx
│   ├── data/
│   │   └── dashboardData.json
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rajeevgithu/Dashboard-task.git
   cd Dashboard-task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📊 Widget Types

### 1. Doughnut Charts
- **Cloud Accounts**: Shows connected vs not connected accounts
- **Cloud Account Risk Assessment**: Displays risk status breakdown
- **Custom Doughnut Charts**: Can be added dynamically

### 2. Horizontal Bar Charts
- **Image Risk Assessment**: Vulnerability breakdown by severity
- **Image Security Issues**: Security issues by category

### 3. Placeholder Widgets
- **Top 5 Namespace Specific Alerts**: Placeholder for alert data
- **Workload Alerts**: Placeholder for workload data

## 🎮 How to Use

### Adding Widgets
1. Click the **"+ Add Widget"** button in any category
2. Enter widget name and description
3. Select widget type (text, donut-chart, horizontal-bar, placeholder)
4. Click **"Add Widget"** to add to the category

### Removing Widgets
1. **Method 1**: Hover over any widget and click the **"X"** icon
2. **Method 2**: Use the main "Add Widget" button to uncheck widgets from the category list

### Searching Widgets
- Use the search bar in the header to search across all widgets
- Search works on both widget names and descriptions

## 🔧 Configuration

### Adding New Categories
Edit `src/data/dashboardData.json`:

```json
{
  "id": "new-category",
  "name": "New Category Name",
  "widgets": []
}
```

### Adding New Widget Types
1. Add the widget type to the `renderWidgetContent()` function in `Widget.jsx`
2. Update the `generateSampleData()` function in `AddWidgetFormModal.jsx`
3. Add the widget type to the form options

## 🎨 Customization

### Styling
- The application uses Tailwind CSS for styling
- Colors and themes can be customized in the component files
- Responsive design is built-in with Tailwind's responsive utilities

### Chart Colors
Chart colors are defined in the widget data:

```json
{
  "segments": [
    { "label": "Active", "value": 100, "color": "#059669" },
    { "label": "Inactive", "value": 50, "color": "#DC2626" }
  ]
}
```

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🔍 Search Functionality

The search feature allows users to:
- Search by widget name
- Search by widget description
- Real-time filtering as you type
- Case-insensitive search

## 🎯 Assignment Compliance

This project fulfills all the requirements specified in the "Assignment For Frontend Trainees":

1. ✅ **Dynamic Dashboard**: JSON-based configuration with categories and widgets
2. ✅ **Dynamic Widget Management**: Add/remove widgets from categories
3. ✅ **Custom Widget Creation**: Add widgets with custom names and text
4. ✅ **Widget Removal**: Cross icon + uncheck functionality
5. ✅ **Search Functionality**: Search across all widgets
6. ✅ **React Technology**: Built with React.js
7. ✅ **State Management**: React Context API for local state
8. ✅ **GitHub Repository**: Code shared via GitHub

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is created for educational purposes as part of a frontend trainees assignment.

## 👨‍💻 Author

**Rajeev**  
GitHub: [@Rajeevgithu](https://github.com/Rajeevgithu)

## 🎉 Demo

Visit the live application at: [GitHub Repository](https://github.com/Rajeevgithu/Dashboard-task)

---

**Note**: This is a demonstration project created for educational purposes. The dashboard showcases modern React development practices, responsive design, and interactive data visualization.