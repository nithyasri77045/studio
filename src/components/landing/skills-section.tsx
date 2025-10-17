import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AnimateOnScroll } from '../animate-on-scroll';

const technicalSkills = [
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'React & Next.js', level: 85 },
  { name: 'HTML5 & CSS3', level: 95 },
  { name: 'TypeScript', level: 75 },
  { name: 'Node.js', level: 70 },
];

const softSkills = [
  { name: 'Communication', level: 90 },
  { name: 'Teamwork & Collaboration', level: 95 },
  { name: 'Problem Solving', level: 85 },
  { name: 'Adaptability', level: 80 },
  { name: 'Creativity', level: 90 },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full">
      <div className="container px-4 md:px-6">
        <AnimateOnScroll className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              My Skills
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              A quick overview of my technical and soft skills. I'm always eager to learn new technologies and improve my existing abilities.
            </p>
          </div>
        </AnimateOnScroll>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 py-12 md:grid-cols-2">
          <AnimateOnScroll>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-headline tracking-wide">Technical Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {technicalSkills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium font-body">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </AnimateOnScroll>
          <AnimateOnScroll delay="150ms">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-headline tracking-wide">Soft Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {softSkills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium font-body">{skill.name}</span>
                       <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="[&>div]:bg-accent" aria-label={`${skill.name} proficiency`} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
