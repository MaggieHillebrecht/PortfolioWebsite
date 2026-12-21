import { FutureProjectPosts } from 'app/components/posts'

export const metadata = {
  title: 'Projects that don\'t fit anywhere, but I am proud of',
  description: 'These projects showcase a lot of growth, problem solving skills, and creativity that I have',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Projects that don't fit anywhere, but I am proud of</h1>
      <p>I feel that these projects showcase a lot of growth, problem solving skills, and creativity that I have:</p>
      <div style={{ marginTop: '1rem' }}>
      <FutureProjectPosts />
      </div>
    </section>
  )
}
