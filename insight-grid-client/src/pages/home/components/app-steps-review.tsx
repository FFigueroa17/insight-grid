import { BarChart3, Shield, Zap } from 'lucide-react';

const steps = [
  {
    icon: Zap,
    title: '01 / Upload',
    description:
      'Drop your CSV or Excel file. Our system automatically detects column types, identifies patterns, and prepares your data for analysis.',
  },
  {
    icon: BarChart3,
    title: '02 / Analyze',
    description:
      'AI examines your dataset to surface trends, correlations, and anomalies. It generates chart recommendations tailored to your specific data structure.',
  },
  {
    icon: Shield,
    title: '03 / Build',
    description:
      'Select from AI suggestions to build your custom dashboard. Resize, duplicate, and arrange charts to create the perfect view of your data.',
  },
] as const;

export const AppStepsReview = () => {
  return (
    <div className="border border-border bg-card">
      {/* Header */}
      <div className="border-b border-border p-6">
        <h3 className="text-sm font-medium tracking-wide uppercase">
          How it works
        </h3>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {steps.map((step) => (
          <div key={step.title} className="space-y-3 p-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center border border-primary/50 bg-primary/10 p-2">
                <step.icon className="size-3.5 text-primary" />
              </div>
              <span className="text-sm font-medium tracking-wide uppercase">
                {step.title}
              </span>
            </div>
            <p className="text-xs leading-relaxed font-light text-muted-foreground">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
