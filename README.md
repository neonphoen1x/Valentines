# Valentine's Day Proposal Site

A simple, fun single-page website to ask someone to be your valentine. Built with Node.js and Express.

## Features

- Cute, responsive design with hearts and gradients
- "Yes" button shows a celebratory message with confetti
- "No" button playfully moves away when hovered or clicked
- Easy to host locally on any server

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

   For development with auto-restart:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:3000`

## Hosting on Proxmox

Since this is a simple Node.js app, you can run it on any Linux VM in Proxmox:

1. Clone or upload the project to your VM
2. Install Node.js (if not already installed)
3. Run `npm install` and `npm start`
4. Access via the VM's IP address on port 3000

Make sure to open port 3000 in your firewall if needed.

## Customization

- Edit `public/index.html` for the main content
- Modify `public/styles.css` for styling
- Update `public/script.js` for button behavior
- Change the server port in `server.js` if needed