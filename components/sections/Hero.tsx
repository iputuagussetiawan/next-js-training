import Image from "next/image"
import { Search } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"
import { CustomInput } from "../ui/CustomInput"

export default function HeroSection() {
  return (
    <section className="relative bg-background py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">
        
        {/* Title */}
       <h1 className="font-serif text-6xl font-medium tracking-tight text-[#1a1a1a] 
           [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)]">
          Welcome to Storytime
        </h1>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
          The world&apos;s most-loved social storytelling platform. Storytime
          connects a global community of 90 million readers and writers
          through the power of story.
        </p>

        {/* Search */}
        <div className="relative mx-auto mt-8 max-w-xl">
             {/* <InputGroup>
                <InputGroupInput placeholder="Search story..." />
                <InputGroupAddon>
                    <Search />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
            </InputGroup> */}
            <CustomInput/>
        </div>

        {/* Illustration */}
        <div className="mt-16 flex justify-center">
          <Image
            src="/images/banner-image.png"
            alt="Storytelling illustration"
            width={520}
            height={300}
            priority
            className="w-full max-w-xl"
          />
        </div>
      </div>
    </section>
  )
}
