import { Hono } from 'hono'
import { html } from 'hono/html'
import type { FC } from 'hono/jsx'

const app = new Hono()

const Layout: FC = ({ children }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Khalil</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-red-950 text-gray-100 min-h-screen flex items-center justify-center">
      {children}
    </body>
  </html>
)

const HomePage: FC = () => (
  <Layout>
    <main class="max-w-xl mx-auto px-6 py-20 text-center">
      {/* Avatar */}
      <div class="mb-8">
        <div class="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-4xl font-bold">
          K
        </div>
      </div>

      {/* Name & Bio */}
      <h1 class="text-4xl font-bold mb-3 bg-gradient-to-r from-red-400 to-red-300 bg-clip-text text-transparent">
        Khalil
      </h1>
      <p class="text-lg text-red-200 mb-6 leading-relaxed">
        Tall, Dark, and Handsome. ✌️
      </p>

      {/* Interests */}
      <div class="flex flex-wrap justify-center gap-2 mb-8">
        {['🏀 Sports', '🎬 Movies', '✈️ Traveling'].map((tag) => (
          <span class="px-3 py-1 text-sm rounded-full bg-red-900 text-red-200 border border-red-800">
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div class="flex flex-wrap justify-center gap-3 mb-10">
        <a href="https://github.com/Khalil25-git" class="px-4 py-2 text-sm rounded-lg bg-red-900 text-red-200 border border-red-800 hover:bg-red-800 transition">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/krkm" class="px-4 py-2 text-sm rounded-lg bg-red-900 text-red-200 border border-red-800 hover:bg-red-800 transition">
          LinkedIn
        </a>
      </div>

      {/* Footer */}
      <p class="text-sm text-red-800">
        Built with Hono &middot; Deployed on Cloudflare Workers
      </p>
    </main>
  </Layout>
)

app.get('/', (c) => c.html(<HomePage />))

export default app
