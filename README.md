# TypeScript Calculator Utility - React/Next.js Edition

A modern, fully functional calculator application built with **React**, **Next.js**, and **TypeScript** that demonstrates various TypeScript function types and patterns.

## 🚀 Features

This project implements all 7 calculator functions:

1. **Named Function** - `Add()` - Returns the sum of two numbers
2. **Anonymous Function** - `substract` - Returns the difference
3. **Arrow Function** - `multiply()` - Returns the product
4. **Optional & Default Parameters** - `greetUser()` - Greeting with optional last name
5. **Void Return Type** - `logMessage()` - Logs messages to console
6. **Rest Parameters** - `sumAll()` - Sums any number of parameters
7. **Callback Function** - `calculate()` - Uses callback pattern

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── components/
│   ├── Calculator.tsx          # Main calculator component
│   ├── CalculatorSection.tsx   # Section wrapper component
│   └── ConsoleOutput.tsx       # Console log display
├── lib/
│   └── calculatorUtils.ts      # Calculator functions
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## 🛠️ Tech Stack

- **React 18.2.0** - UI library
- **Next.js 14.0.0** - React framework
- **TypeScript 5.3.0** - Type safety
- **Tailwind CSS 3.3.0** - Utility-first CSS
- **PostCSS** - CSS processing

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎯 Getting Started

1. Navigate to the project directory
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 💻 Usage

Each calculator function has its own interactive section:

- **Add**: Enter two numbers and click "Add" to see the result
- **Subtract**: Enter two numbers and click "Subtract"
- **Multiply**: Enter two numbers and click "Multiply"
- **Greet User**: Enter a first name (and optional last name) to get a greeting
- **Log Message**: Enter a message to log it
- **Sum All**: Enter comma-separated numbers to sum them all
- **Calculate**: Use the callback pattern with two numbers

All operations are logged in the console output section at the bottom.

## 🎨 Styling

The application uses Tailwind CSS for styling with:
- Responsive gradient background
- Clean, modern UI components
- Hover effects and transitions
- Mobile-friendly design

## 📝 TypeScript Features Demonstrated

- Named functions
- Anonymous functions
- Arrow functions
- Optional parameters
- Default parameters
- Void return types
- Rest parameters (`...args`)
- Callback functions
- Type annotations
- Function types

## 🔗 License

MIT License - Feel free to use this project for learning purposes.
