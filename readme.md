# Expense Tracker Web Application

## Project Description

This project is a browser-based Expense Tracker application developed using HTML, CSS, and JavaScript.  
The application allows users to add income and expense records, view their total income, total expenses, and current balance, and manage their transactions interactively.

The main focus of this project is to demonstrate core JavaScript concepts such as DOM manipulation, event handling, and client-side state management without using any frontend frameworks.

## Problem Statement

Tracking daily expenses manually can be difficult and inefficient.  
This application helps users manage their income and expenses digitally by providing real-time balance updates and persistent storage using the browser’s local storage.

## Features Implemented

- Add income and expense transactions
- Display a list of all transactions dynamically
- Delete individual transactions
- Automatically calculate total income, total expenses, and balance
- Validate user inputs and show error messages
- Store transaction data using localStorage
- Responsive and clean user interface

## DOM Concepts Used

- Selecting elements using getElementById
- Creating elements dynamically using createElement
- Appending and removing elements from the DOM
- Updating content using innerHTML and textContent
- Adding and removing CSS classes using classList
- Handling events using addEventListener
- Event delegation for dynamically created elements

## JavaScript Concepts Used

- Arrays and objects
- State management using arrays
- Event-driven programming
- Functions and conditional logic
- Browser localStorage API
- JSON parsing and string conversion

## Application Logic

The application maintains a transactions array that acts as the main data source.  
Whenever a transaction is added or deleted, the state is updated and the DOM is re-rendered accordingly.  
Balance and totals are recalculated every time the state changes.  
Data is saved in localStorage so that it is not lost when the page is refreshed.

## How to Run the Project

1. Download or clone the repository
2. Open the index.html file in any modern web browser
3. Use the form to add income and expense transactions

## Known Limitations

- The application does not use a backend or database
- Data is stored only in the browser
- Supports a single user on one device

## Technologies Used

HTML5  
CSS3  
JavaScript  
Browser localStorage API

## Author

Student Name: Saketh
Course: Web Dev II  
Batch: 2029
