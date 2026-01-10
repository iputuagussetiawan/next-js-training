import type { Metadata } from 'next'

export const metadata:Metadata = {
  title: 'About Us | Next Js Training',
  description: 'Learn more about our company and mission',
  keywords: ['about', 'company', 'mission'],
}

const AboutPage = () => {
  return (
    <main>
        <section>
            <h1 className='text-2xl font-bold text-amber-900'>Welcome to about page</h1>
        </section>
    </main>
  )
}

export default AboutPage