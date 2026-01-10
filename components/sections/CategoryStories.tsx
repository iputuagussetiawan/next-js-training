"use client"
import Container from "./Container"
import { useContainerOffset } from "@/hooks/useContainerOffset"

const CategoryStories = () => {
  const { ref, offset } =useContainerOffset<HTMLDivElement>()
  return (
    <section>
      <Container ref={ref}>
        <p>Test</p>
        <div>Left: {Math.round(offset.left)}px</div>
        <div>Right: {Math.round(offset.right)}px</div>
        <div>Width: {Math.round(offset.width)}px</div>
      </Container>
    </section>
  )
}

export default CategoryStories
