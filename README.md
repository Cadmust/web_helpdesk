# Helpdesk System

A minimal and clean helpdesk/support ticket system built with vanilla HTML, CSS, and JavaScript.

## Features

- **Clean, Modern Design** - Minimal interface with smooth animations and transitions
- **Ticket Management** - Submit, view, and track support tickets
- **Status Tracking** - Tickets can be in Open, In Progress, or Resolved states
- **Priority Levels** - Set ticket priority (Low, Medium, High, Urgent)
- **Filtering** - Filter tickets by status
- **Local Storage** - All tickets are stored locally in the browser
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **No Dependencies** - Pure vanilla JavaScript, no frameworks required

## Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required!

### Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd web_helpdesk
```

2. Open `index.html` in your web browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

Or simply drag and drop the `index.html` file into your browser.

## Usage

### Submitting a Ticket

1. Click "Submit a Ticket" from the home page or navigation
2. Fill out the form with your information:
   - Name
   - Email
   - Priority level
   - Subject
   - Detailed description
3. Click "Submit Ticket"

### Viewing Tickets

1. Click "My Tickets" in the navigation
2. Use the filter buttons to view tickets by status:
   - All
   - Open
   - In Progress
   - Resolved

### Changing Ticket Status

- Click on any ticket card to cycle through statuses: Open → In Progress → Resolved → Open

## Project Structure

```
web_helpdesk/
├── index.html      # Main HTML structure
├── styles.css      # All styling and design
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Technical Details

### Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties (CSS variables), Flexbox, Grid
- **JavaScript (ES6+)** - Arrow functions, template literals, localStorage API

### Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Data Storage

Tickets are stored in the browser's localStorage as JSON. Data persists across browser sessions but is specific to the browser/device.

## Customization

### Colors

Edit the CSS variables in `styles.css` to customize the color scheme:

```css
:root {
    --primary-color: #4f46e5;
    --secondary-color: #64748b;
    --success-color: #10b981;
    /* ... more colors */
}
```

### Demo Tickets

The system includes 3 demo tickets to showcase functionality. To disable them, remove or comment out the demo ticket code at the end of `script.js`.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on the GitHub repository.
