"use client"
import Container from "../container"
import { useContainerOffset } from "@/hooks/use-container-offset"
import { SectionHeader } from "./section-header"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { CardStory } from "../cards/card-story"
import {useQuery} from '@tanstack/react-query'

type Post={
  userId:number
  id:number
  title:string
  body:string
}
async function fetchStories():Promise<Post[]>{
  const response= await fetch("https://jsonplaceholder.typicode.com/posts")
  return response.json()
}

const dummyStories = [
  {
    id: 1,
    title: "Gemma",
    excerpt: "GOLDEN Gemma was only five minutes away from her parents' hut, but the jungle had already taken on a different personality. It was thicker. The trees had grown taller...",
    imageSrc: "/images/gemma-story.jpg",
    authorName: "Krisna",
    authorImage: "/images/avatar.jpg",
    date: "12 March 2024",
    category: "Comedy",
    href: "/stories/gemma"
  },
  {
    id: 2,
    title: "The Whispering Woods",
    excerpt: "Ellie had always heard the trees talk, but today they weren't whispering secrets; they were shouting warnings. Something was coming from the heart of the forest...",
    imageSrc: "/images/story-2.jpg",
    authorName: "Alex Rivera",
    authorImage: "/images/avatar-2.jpg",
    date: "14 March 2024",
    category: "Fantasy",
    href: "/stories/whispering-woods"
  },
  {
    id: 3,
    title: "Midnight at the Museum",
    excerpt: "The statues didn't just move; they held a meeting. Arthur, the night guard, found himself invited to a prehistoric debate about the quality of modern snacks.",
    imageSrc: "/images/story-3.jpg",
    authorName: "Sarah Jenkins",
    authorImage: "/images/avatar-3.jpg",
    date: "15 March 2024",
    category: "Comedy",
    href: "/stories/midnight-museum"
  },
  {
    id: 4,
    title: "Beyond the Horizon",
    excerpt: "Captain Marlo stared at the edge of the world. Everyone said it was a waterfall into nothingness, but all he saw was a shimmering bridge made of pure light.",
    imageSrc: "/images/story-4.jpg",
    authorName: "Marcus Thorne",
    authorImage: "/images/avatar-4.jpg",
    date: "18 March 2024",
    category: "Adventure",
    href: "/stories/beyond-horizon"
  },
  {
    id: 5,
    title: "The Clockwork Cat",
    excerpt: "It didn't purr; it ticked. Whiskers made of copper and eyes of glowing sapphire, the small mechanical feline was the only key to the city's lost steam engine.",
    imageSrc: "/images/story-5.jpg",
    authorName: "Elena Vance",
    authorImage: "/images/avatar-5.jpg",
    date: "20 March 2024",
    category: "Sci-Fi",
    href: "/stories/clockwork-cat"
  }
];

const CategoryStories = () => {
  const { ref, offset } =useContainerOffset<HTMLDivElement>()
  const {data, error,isError,isLoading}=useQuery({
    queryKey:["posts"],
    queryFn:fetchStories
  })

  if(isLoading) return <p>Loading...</p>
  if(isError) return <p>Error </p>
  return (
    <section>
      <Container ref={ref}>
        <SectionHeader 
            title="Comedy" 
            className=""
            href="/about"
        />
        <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={3}
        >
            {dummyStories.map((story) => (
                <SwiperSlide key={story.id}>
                    <CardStory
                        title={story.title}
                        excerpt={story.excerpt}
                        imageSrc={story.imageSrc}
                        authorName={story.authorName}
                        authorImage={story.authorImage}
                        date={story.date}
                        category={story.category}
                        href={story.href}
                    />
                </SwiperSlide>
            ))}
        </Swiper>

        <div>
          {data?.map((post,key)=>
            <div><h3 className="text-2xl">{post.title}</h3></div>
          )}
        </div>
        {/* <div>Left: {Math.round(offset.left)}px</div>
        <div>Right: {Math.round(offset.right)}px</div>
        <div>Width: {Math.round(offset.width)}px</div> */}
      </Container>
    </section>
  )
}

export default CategoryStories
