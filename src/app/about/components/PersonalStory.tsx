import Icon from '@/components/ui/AppIcon';

interface PersonalStoryProps {
  story: {
    title: string;
    paragraphs: string[];
    mission: string;
  };
}

export default function PersonalStory({ story }: PersonalStoryProps) {
  return (
    <section id="story" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Icon name="HeartIcon" size={32} className="text-primary" variant="solid" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-text-primary mb-4">
            {story.title}
          </h2>
        </div>
        
        <div className="prose prose-lg max-w-none">
          {story.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-lg text-text-primary leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
        </div>
        
        <div className="mt-12 p-8 rounded-xl bg-gradient-to-br from-brand-secondary to-muted border-l-4 border-primary">
          <div className="flex items-start space-x-4">
            <Icon name="SparklesIcon" size={28} className="text-primary flex-shrink-0 mt-1" variant="solid" />
            <div>
              <h3 className="text-xl font-semibold font-headline text-text-primary mb-3">
                Mi Misión
              </h3>
              <p className="text-lg text-text-primary leading-relaxed">
                {story.mission}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}