import './globals.css'

export const metadata = {
  title: 'MERN Stack App',
  description: 'A full-stack application with Next.js and Express.js',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
