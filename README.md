# Library Catalog App
Library Catalog Checkout App - A simple web application for managing a library's book inventory

## Description
This is a browser-based library management system that allows you to:
- Add books to your catalog
- Check books in and out
- Delete books from inventory
- Filter to view only available books
- Organize books by genre

## How to Use This App in Visual Studio

### Option 1: Visual Studio Code (Recommended for Web Development)

#### Opening the Project
1. **Download/Clone the repository:**
   - If you have the files, navigate to the folder in File Explorer
   - Or clone using: `git clone https://github.com/Wkramer229/library-catalog-app.git`

2. **Open in VS Code:**
   - Right-click on the project folder → "Open with Code"
   - Or open VS Code → File → Open Folder → Select the `library-catalog-app` folder

#### Running the Application
Since this is a static HTML/JavaScript application, you have several options:

**Method 1: Live Server Extension (Recommended)**
1. Install the "Live Server" extension by Ritwick Dey
   - Click Extensions icon (or press `Ctrl+Shift+X`)
   - Search for "Live Server"
   - Click Install
2. Right-click on `index.html` → Select "Open with Live Server"
3. Your default browser will open with the app running at `http://localhost:5500`

**Method 2: Using a Simple HTTP Server**
1. Open the integrated terminal (`Ctrl+` ` or View → Terminal)
2. Run one of these commands:
   - Python 3: `python -m http.server 8000`
   - Python 2: `python -m SimpleHTTPServer 8000`
   - Node.js (if installed): `npx http-server`
3. Open your browser to `http://localhost:8000`

**Method 3: Direct File Opening**
1. Simply double-click `index.html` in File Explorer
2. Or in VS Code: right-click `index.html` → "Open with Default Browser"
   - Note: Some features may not work properly with `file://` protocol

#### Recommended VS Code Extensions
- **Live Server** - Launch a local development server with live reload
- **JavaScript (ES6) code snippets** - Code snippets for JavaScript
- **HTML CSS Support** - CSS class and id completion
- **Prettier** - Code formatter

#### Debugging in VS Code
1. Open the Debug panel (Ctrl+Shift+D)
2. Use browser developer tools (F12) for JavaScript debugging
3. Set breakpoints directly in VS Code by clicking left of line numbers

### Option 2: Visual Studio (Full IDE)

#### Opening the Project
1. **Open Visual Studio**
2. Select "Open a local folder" or File → Open → Folder
3. Navigate to and select the `library-catalog-app` folder

#### Running the Application
1. **Using IIS Express:**
   - Right-click `index.html` → "View in Browser"
   - Or press `Ctrl+Shift+W`

2. **Using External Web Browser:**
   - Tools → Options → Environment → Web Browser
   - Select your preferred browser
   - Right-click `index.html` → Browse With → Choose browser

3. **Direct Opening:**
   - Navigate to the folder and double-click `index.html`

#### Debugging in Visual Studio
1. Set breakpoints in JavaScript files
2. Use F12 Developer Tools in your browser
3. Visual Studio supports JavaScript debugging with Internet Explorer/Edge

## Project Structure
```
library-catalog-app/
├── index.html          # Main HTML file
├── main.js            # Application logic and UI handling
├── LibraryClasses.js  # Book, Library, and Librarian classes
├── styles.css         # Styling
└── README.md          # This file
```

## How to Use the Application
1. **Add a Book:**
   - Fill in Title, Author, and Year
   - Select a Genre from dropdown or enter a custom genre
   - Click "Add" button

2. **Check Out a Book:**
   - Find the book in the list
   - Click "Check Out" button
   - Status changes to "Checked Out"

3. **Return a Book:**
   - Find the checked-out book
   - Click "Check In" button
   - Status changes to "Available"

4. **Delete a Book:**
   - Click the "Delete" button next to any book
   - Confirm the deletion

5. **Filter Books:**
   - Check "Show only available books" to hide checked-out books

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Object-Oriented Programming with Classes

## Browser Compatibility
Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Author
Wendy Kramer
