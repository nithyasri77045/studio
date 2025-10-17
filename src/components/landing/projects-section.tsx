import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';

const projects = [
  {
    id: 'project-1',
    title: 'E-commerce Platform',
    description:
      'A full-featured e-commerce website with a modern design, product management, and a secure checkout process. Built with Next.js and Tailwind CSS.',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'project-2',
    title: 'Task Management App',
    description:
      'A responsive web application for managing tasks and projects. Features include drag-and-drop functionality, user authentication, and real-time updates.',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 'project-3',
    title: 'Data Visualization Dashboard',
    description:
      'An analytics dashboard that provides insightful visualizations of complex data sets. Implemented with D3.js and React for interactive charts and graphs.',
    liveUrl: '#',
    githubUrl: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-muted/40">
      <div className="container px-4 md:px-6">
        <AnimateOnScroll className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              My Work
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              Here are some of the projects I've worked on. Each project
              showcases my skills in creating modern, responsive, and
              user-friendly web applications.
            </p>
          </div>
        </AnimateOnScroll>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((project, index) => {
            const projectImage = PlaceHolderImages.find(
              (img) => img.id === project.id
            );
            return (
              <AnimateOnScroll
                key={project.id}
                delay={`${index * 150}ms`}
                className="h-full"
              >
                <Card className="h-full flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="font-headline tracking-wide">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="font-body">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    {projectImage && (
                      <Image
                        src={projectImage.imageUrl}
                        alt={projectImage.description}
                        data-ai-hint={projectImage.imageHint}
                        width={600}
                        height={400}
                        className="rounded-lg object-cover"
                      />
                    )}
                  </CardContent>
                  <CardFooter className="flex justify-start gap-2">
                    <Button variant="outline" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                    <Button variant="secondary" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
