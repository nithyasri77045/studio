import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

const profileImage = PlaceHolderImages.find((img) => img.id === 'profile');

export default function HeroSection() {
  return (
    <section id="home" className="w-full">
      <div className="container grid items-center justify-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
        <AnimateOnScroll className="space-y-4 text-center lg:text-left">
          <h1 className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
            Nithya
          </h1>
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl font-headline">
            Full Stack Developer
          </h2>
          <p className="max-w-[700px] text-foreground/80 md:text-xl lg:mx-0 font-body text-lg">
            A passionate and creative developer with a knack for building beautiful and functional web applications. Eager to learn and grow in a collaborative environment.
          </p>
          <div className="flex justify-center lg:justify-start">
            <Button asChild size="lg">
              <a href="/resume.pdf" download="Nithya-Resume.pdf">
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll
          animation="fade-in"
          delay="200ms"
          className="flex justify-center"
        >
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              data-ai-hint={profileImage.imageHint}
              width={350}
              height={350}
              className="rounded-full object-cover aspect-square border-4 border-accent shadow-lg"
            />
          )}
        </AnimateOnScroll>
      </div>
    </section>
  );
}
