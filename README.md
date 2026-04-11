# QrNestGen - Advanced QR Code Generator

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-3.8-cyan)

A valid, privacy-first, and fully customizable QR Code and Barcode generator built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Shadcn UI**.

Designed to be lightweight, fast, and 100% client-side. No data is ever sent to a server.

## Features

- **Privacy First**: All generation happens locally in your browser. No tracking, no database.
- **Highly Customizable**:
  - Custom colors (Foreground, Background, Eyes).
  - Custom shapes (Dots, Squares, Extra Rounded).
  - **Logo Support**: Upload your own logo to the center of the QR code.
- **Multiple Formats**:
  - QR Codes (Website, Text, Wi-Fi, vCard, etc.).
  - Barcodes (Code 128).
- **High-Quality Exports**: Download as **SVG** (Vector) or **PNG** (High Res).
- **Modern UI**: Built with Shadcn UI for a premium, accessible experience.
- **Responsive**: Works perfectly on desktop, tablet, and mobile.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **QR Library**: [qr-code-styling](https://qr-code-styling.com/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/qr-generator.git
    cd qr-generator
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Run the development server**

    ```bash
    npm run dev
    ```

4.  **Open your browser**
    Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Self-Hosting / Deployment

This project is a standard Next.js application and can be deployed easily to Vercel, Netlify, or self-hosted via Docker/Node.js.

### Production Build

To build the application for production:

```bash
npm run build
npm start
```

## Project Structure

```txt
src/
 ├─ app/                 # Next.js App Router pages
 │   ├─ layout.tsx       # Root layout & Metadata
 │   ├─ page.tsx         # Landing Page
 │   └─ generate/        # Generator Page
 │
 ├─ components/
 │   ├─ flow/            # Logic steps (Purpose, Input, Customize)
 │   ├─ qr/              # QR Preview & Download logic
 │   └─ ui/              # Reusable Shadcn UI components
 │
 ├─ hooks/               # Custom React hooks (useQRCode)
 ├─ lib/                 # Utilities & Helper functions
 ├─ types/               # TypeScript definitions
 └── styles/             # Global styles
```

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Support

If you find this project useful, please consider supporting development!

<!--
<a href="https://www.buymeacoffee.com/yourusername" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a> -->
