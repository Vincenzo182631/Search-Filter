import { Hono } from 'hono'
import { Layout } from './components/Layout'
import { Landing } from './components/Landing'
import { PropertyPage } from './components/PropertyPage'
import { properties } from './data/properties'
import { searchProperties, type SortKey } from './lib/filter'

// Static assets in public/ are served automatically by the Vite dev server and,
// once built, by Cloudflare Pages for any route the worker doesn't match.
const app = new Hono()

// Landing page
app.get('/', (c) => {
  return c.html(
    <Layout
      title="WhataHotel Homes — Villas, Residences & Private Homes Worldwide"
      description="Find more space. Stay somewhere extraordinary. Search villas, residences, and private homes inside the world’s finest hotels — filterable and ready when you are."
    >
      <Landing />
    </Layout>,
  )
})

// API — health
app.get('/api/health', (c) => c.json({ status: 'ok', properties: properties.length }))

// API — properties list/search
app.get('/api/properties', (c) => {
  const q = c.req.query('q') ?? ''
  const type = c.req.query('type') ?? 'All'
  const features = c.req.queries('feature') ?? []
  const sort = (c.req.query('sort') as SortKey) ?? 'featured'
  const results = searchProperties(properties, { q, type, features, sort })
  return c.json({ count: results.length, results })
})

// Individual property page
app.get('/property/:slug', (c) => {
  const slug = c.req.param('slug')
  const property = properties.find((p) => p.slug === slug)
  if (!property) {
    return c.html(
      <Layout title="Property not found — WhataHotel" description="This property could not be found.">
        <div class="mx-auto max-w-xl px-5 py-32 text-center">
          <h1 class="font-display text-3xl">Property not found</h1>
          <p class="mt-3 text-black/60">We couldn’t find that home.</p>
          <a
            href="/#directory"
            class="mt-6 inline-block rounded-full bg-clay px-6 py-3 font-semibold text-white"
          >
            Back to directory
          </a>
        </div>
      </Layout>,
      404,
    )
  }
  return c.html(
    <Layout
      title={`${property.name} — ${property.hotel} · WhataHotel Homes`}
      description={property.blurb}
      image={property.image}
    >
      <PropertyPage p={property} />
    </Layout>,
  )
})

export default app
