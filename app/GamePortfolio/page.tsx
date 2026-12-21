import { BlogPosts } from 'app/components/posts'

export const metadata = {
  title: 'UI Engineering in Games',
  description: 'View all my UI engineering projects in Game Dev',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Welcome to my Game Dev UI Engineering portfolio!</h1>
      <p>Here you will find games that showcase my UI Engineering skills and my growth within the role:</p>
      <div style={{ marginTop: '1rem' }}>
      <BlogPosts />
      </div>
    </section>
  )
}
