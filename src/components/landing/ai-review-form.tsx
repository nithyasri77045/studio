'use client';

import { aiPoweredContentReviewAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, LoaderCircle } from 'lucide-react';
import { useActionState, useEffect, useRef } from 'react';

const initialState = {
  suggestions: '',
  error: null as string | null,
};

export function AIReviewForm() {
  const [state, formAction, isPending] = useActionState(
    aiPoweredContentReviewAction,
    initialState
  );
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.error,
      });
    }
    if (state.suggestions) {
        formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div className="grid gap-6">
      <form ref={formRef} action={formAction} className="space-y-4">
        <Textarea
          name="content"
          placeholder="Paste your bio, project description, or any portfolio text here (min 50 characters)..."
          className="min-h-[150px] text-base font-body bg-card"
          required
          minLength={50}
        />
        <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Reviewing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Review Content
            </>
          )}
        </Button>
      </form>
      {state.suggestions && !state.error && (
        <Card className="animate-in fade-in">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent"/> AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap font-body text-foreground/90">
              {state.suggestions}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
