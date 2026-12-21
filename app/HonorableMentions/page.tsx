import { HonorableMentionsPosts } from 'app/components/posts'

export const metadata = {
  title: 'These may not be the main course of my work, but side dishes are important too',
  description: 'These projects are important to my growth as a developer and leadership skills',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Projects that aren't so much UI/game dev related, but I am proud of</h1>
      <p>I feel that these projects showcase a lot of growth, problem solving skills, and creativity that I have:</p>
      <div style={{ marginTop: '1rem' }}>
      <HonorableMentionsPosts />
      </div>
    </section>
  )
}
