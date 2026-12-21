import { BlogPosts } from 'app/components/posts'
import Image from 'next/image';

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        <div className="flex items-center">
          <span className="mr-4">Maggie Hillebrecht</span>
          <Image
            src="https://i.postimg.cc/W4sPyh9m/IMG-3621.jpg"
            alt="Picture of me :D"
            width={225}
            height={225}
          />
        </div>
      </h1>
      <p className="mb-4">
        Hi! My name is Margaret but you can call me Maggie. 
        I am an Associate Software Engineer at Raven Software! I work on the UI Engineering team for Call of Duty: Warzone,
        and sometimes help out with premium titles like Call of Duty: Black Ops 7 :D
        <br /> <br />
        I graduated in 2026 with a B.S. in Computer Science from Chapman University.
        I am a first generation University student and transferred from Santiago Canyon College. 
        <br /> <br />
        I grew up playing video games with my cousins when I was 6 
        and have been passionate about the gaming world ever since. Some of my other 
        hobbies are cooking/baking for my friends and family, and gardening. 
        I also love my part Russian Blue cat, Ella ₍^. .^₎⟆
      </p>
    </section>
  )
}
