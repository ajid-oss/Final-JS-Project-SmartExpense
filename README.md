# SmartExpense — Personal Finance Manager

## Overview
SmartExpense is a lightweight personal finance web application built with HTML, CSS, and JavaScript. It helps users track expenses, set budgets, and view monthly summaries. Data is stored in the browser's Local Storage so no backend is required.

## Problem Statement
Many people struggle to keep track of daily spending. SmartExpense provides an easy way to log transactions, visualize monthly spending, and manage a simple budget.

## Solution
SmartExpense allows users to add expenses (title, amount, currency, category, date), view a dashboard with totals and a monthly chart, and filter or delete transactions in the Reports view.

## Technologies Used
- **HTML**: Structure and multi-page layout
- **CSS**: Responsive styling
- **JavaScript**: App logic, DOM manipulation, localStorage
- **API Integration**: Uses https://exchangerate.host (no API key) to convert non-USD amounts to USD for consistent totals.

## Key Features
- Dynamic content and DOM updates using vanilla JavaScript.
- Local Storage for persistent data.
- Basic currency conversion using exchangerate.host.
- Error handling for invalid inputs and failed requests.
- Responsive design for mobile and desktop.
