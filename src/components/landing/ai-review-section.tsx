import { AnimateOnScroll } from '../animate-on-scroll';
import { AIReviewForm } from './ai-review-form';

export default function AiReviewSection() {
  return (
    <section id="ai-review" className="w-full bg-muted/40">
      <div className="container px-4 md:px-6">
        <AnimateOnScroll className="mx-auto max-w-3xl flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                AI Content Review
              </h2>
              <p className="text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                Need help polishing your portfolio's text? Paste your content below for AI-powered suggestions on clarity, conciseness, and overall presentation.
              </p>
            </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay="200ms" className="mx-auto max-w-3xl pt-12">
            <AIReviewForm />
        </AnimateOnScroll>
      </div>
    </section>
  );
}
