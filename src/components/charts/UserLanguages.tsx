import type { Repository } from '../../types';
import { calculatePopularLanguages } from '../../utils';

import {Bar, BarChart, CartesianGrid, XAxis, YAxis} from 'recharts';
import {ChartContainer, ChartTooltip, ChartTooltipContent} from "../ui/chart"

export default function UserLanguages({repositories}: {repositories: Repository[]}) {

  const languages = calculatePopularLanguages(repositories);

  type ChartOffset = {
    language: {
      label: string,
      color: string
    }
  }

  const charConfig = {
    language: {
      label: "Language",
      color: "#2563eb"
    }
  } satisfies ChartOffset;

  return (
    <div>
      <h2 className='text-2xl font-semibold text-center mb-4'>
        Used Languages
      </h2>
      <ChartContainer config={charConfig} className='h-100 w-full' >
        <BarChart accessibilityLayer data={languages}>
          <CartesianGrid vertical={false}/>
          <XAxis dataKey='language' tickLine={false} tickMargin={10} />
          <YAxis dataKey='count' />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey={"count"} fill='var(--color-language)' radius={4}/>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
