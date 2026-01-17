import Image from 'next/image'
import styles from './page.module.css'
import Link from 'next/link'
import ProductCard from './components/ProductCard'

export default function Home() {
  return (
   <main><h1>Hello World</h1>
   <Link href="/Users">Go to Users Page</Link>
   <ProductCard />
   </main>
  )
}