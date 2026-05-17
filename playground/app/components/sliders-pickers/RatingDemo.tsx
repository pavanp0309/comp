import { Rating } from '@d4ai/x1compoenents/sliders-pickers';
import { Frown, Laugh, Meh, Smile, SmilePlus, Star, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useState } from 'react';
import { Section } from '../shared';

export function RatingDemo() {
  const [quality, setQuality] = useState(3);
  const [mood, setMood] = useState(0);

  // 1. service-quality.json
  const QUALITY_RATING_CONFIG = {
    label: 'Service Quality',
    maxValue: 5,
    value: quality,
    onChange: setQuality,
    descriptions: ['Poor', 'Fair', 'Good', 'Great', 'Excellent'],
  };

  // 2. sentiment-rating.json
  const SENTIMENT_RATING_CONFIG = {
    label: 'How was your checkout experience?',
    maxValue: 5,
    value: mood,
    onChange: setMood,
    icons: [
      <Frown key="frown" />,
      <Meh key="meh" />,
      <Smile key="smile" />,
      <SmilePlus key="plus" />,
      <Laugh key="laugh" />,
    ],
    descriptions: ['Terrible', 'Bad', 'Okay', 'Good', 'Amazing'],
  };

  // 3. nps-rating.json
  const NPS_RATING_CONFIG = {
    label: 'Would you recommend our pro tools?',
    maxValue: 2,
    icons: [<ThumbsDown key="down" />, <ThumbsUp key="up" />],
    descriptions: ['No!', 'Yes!'],
  };

  return (
    <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col gap-16">
      <Section
        title="Quantitative Feedback"
        description="Standard star-based rating configuration."
      >
        <div className="max-w-md p-6 bg-slate-50 border border-slate-100 rounded-2xl">
          <Rating {...QUALITY_RATING_CONFIG} />
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-medium italic">
            <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400" />
            Selection: {quality} / 5
          </div>
        </div>
      </Section>

      <Section
        title="Qualitative Sentiment"
        description="Custom icon and logic-driven configurations."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <Rating {...SENTIMENT_RATING_CONFIG} />
          </div>

          <div className="space-y-4">
            <Rating {...NPS_RATING_CONFIG} />
          </div>
        </div>
      </Section>
    </div>
  );
}
