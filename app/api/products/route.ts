import { NextResponse } from 'next/server'
import { allProducts } from '@/lib/products'

// Built once with the site: the list the search bar looks through.
export const dynamic = 'force-static'

export function GET() {
 return NextResponse.json(allProducts())
}
