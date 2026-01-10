"use client"
import Container from "../Container"
import { useContainerOffset } from "@/hooks/useContainerOffset"
import { SectionHeader } from "./SectionHeader"

const CategoryStories = () => {
  const { ref, offset } =useContainerOffset<HTMLDivElement>()
  return (
    <section>
      <Container ref={ref}>
        <SectionHeader 
            title="Comedy" 
            className=""
            href="/about"
        />
      </Container>
    </section>
  )
}

export default CategoryStories
