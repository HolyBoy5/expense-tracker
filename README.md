# Expense Tracker Assignment

This is a responsive personal finance web application developed with HTML, CSS and JavaScript. It records income and expenses, calculates the user's remaining balance and saves all records in the browser.

## How to Run

1. Extract the ZIP folder.
2. Open `index.html` with Google Chrome, Microsoft Edge or Firefox.
3. No installation or internet connection is required.

## Requirements Covered (30 Marks)

| Requirement | Marks | Implementation |
|---|---:|---|
| Add a transaction (income or expense) | 4 | Income/Expense selection and Add Transaction button |
| Input amount | 2 | Validated amount field; rejects zero and negative values |
| Input description | 2 | Required description field |
| Display transaction history | 3 | Dated transaction list with income/expense labels |
| Calculate total income | 3 | Automatic Total Income summary |
| Calculate total expenses | 3 | Automatic Total Expenses summary |
| Calculate current balance | 4 | Income minus expenses, updated automatically |
| Delete transactions | 4 | Individual delete buttons plus optional Clear All function |
| Save data using Local Storage | 5 | Data remains available after refreshing or closing the browser |
| **Total** | **30** | **All requirements implemented** |

## Extra Features

- Responsive design for phones, tablets and computers
- Filters for all transactions, income and expenses
- Input validation and helpful error messages
- Confirmation window before clearing all records
- Nigerian naira currency formatting
- Accessible labels and keyboard support

## Files

- `index.html` — application structure
- `styles.css` — presentation and responsive design
- `script.js` — application logic and Local Storage

## Demonstration Guide

Add at least one income record and two expense records. Point out the automatic changes in Total Income, Total Expenses and Current Balance. Refresh the page to demonstrate that Local Storage retains the records, then delete one transaction to show that the totals update correctly.
