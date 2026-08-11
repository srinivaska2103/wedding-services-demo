import './globals.css';

export const metadata = {
  title: 'VIVAH | Premium Wedding Services',
  description: 'Creating unforgettable luxury wedding celebrations filled with love, elegance and lifetime memories.',
  keywords: ['VIVAH', 'Wedding Services', 'Wedding Planner', 'South Indian Wedding', 'Kalyanam Mandap Decor', 'Wedding Photography'],
  openGraph: {
    title: 'VIVAH | Premium Wedding Services',
    description: 'Weddings That Feel Like Magic.',
    type: 'website',
    images: [
      {
        url: '/images/wedding_gate_bg.jpg',
        width: 1200,
        height: 630,
        alt: 'VIVAH Wedding Services',
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-[#FFF4F7] text-[#5A2638] antialiased selection:bg-[#D85C83] selection:text-white min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
