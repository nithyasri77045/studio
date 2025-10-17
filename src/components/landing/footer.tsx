import { Github, Linkedin, Mail, PenSquare, Phone } from 'lucide-react';
import Link from 'next/link';
import { AnimateOnScroll } from '../animate-on-scroll';

const socialLinks = [
  {
    icon: Mail,
    href: 'mailto:nithya.doe@example.com',
    label: 'Email',
    text: 'nithya.doe@example.com',
  },
  {
    icon: Phone,
    href: 'tel:+1234567890',
    label: 'Phone',
    text: '+1 (234) 567-890',
  },
  {
    icon: Linkedin,
    href: '#',
    label: 'LinkedIn',
    text: 'linkedin.com/in/nithya',
  },
  {
    icon: Github,
    href: '#',
    label: 'GitHub',
    text: 'github.com/nithya',
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-background border-t">
      <div className="container px-4 md:px-6 py-12">
        <AnimateOnScroll className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Get in Touch
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              I'm currently open to new opportunities. Feel free to reach out!
            </p>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay="200ms" className="mx-auto max-w-lg space-y-4 pt-8">
            {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
                    <link.icon className="h-6 w-6 text-primary transition-colors group-hover:text-accent" />
                    <span className="font-body text-foreground/80 group-hover:text-foreground">{link.text}</span>
                </a>
            ))}
        </AnimateOnScroll>
        <div className="mt-16 flex flex-col items-center justify-center text-center">
            <div className='flex items-center mb-2'>
                <PenSquare className="h-5 w-5 mr-2 text-primary" />
                <span className="font-bold sm:inline-block font-headline text-md">
                Portfolio Canvas
                </span>
            </div>
          <p className="text-sm text-muted-foreground font-body">
            &copy; {new Date().getFullYear()} Nithya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
