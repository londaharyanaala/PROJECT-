import * as React from 'react';
import { features } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from '@/lib/utils';

export default function FeatureSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Why Life@CGC is Special
          </h2>
          <p className="text-lg text-muted-foreground mt-4">
            Discover the unique advantages and opportunities that make our college stand out.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={feature.id} className="text-center bg-background/50 border-border/50 transition-all duration-300 hover:bg-background hover:shadow-accent/20 hover:shadow-lg hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className={cn("flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 text-primary")}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
