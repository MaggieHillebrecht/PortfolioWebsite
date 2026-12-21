import { ProjectPosts } from 'app/components/posts'

export const metadata = {
  title: 'iOS Development',
  description: 'Interacting with apps on my phone and my ipod touch is what got me interested in frontend development in the first place',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Coding Portfolio and Various Projects</h1>
      <p>
       Interacting with apps on my phone and my ipod touch is what got me interested in frontend development in the first place. An internship that I made to the final round kickstarted my learning in iOS development and I also took a college course. Here are some of the projects
      </p>
      <div style={{ marginTop: '1rem' }}>
        <ProjectPosts />
      </div>
    </section>
  )
}