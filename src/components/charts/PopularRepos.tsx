// import { calculateMostStarredRepos } from '../../utils'
// import type { Repository } from '../../types';

// import {Bar, BarChart, CartesianGrid, XAxis, YAxis} from 'recharts';
// import {ChartContainer, ChartTooltip, ChartTooltipContent} from "../ui/chart"
// import type { ChartOffset } from 'recharts/types/util/types';

// export default function PopularRepos({repositories}: {repositories: Repository[]}) {

//   let mostStarredRepos = calculateMostStarredRepos(repositories);
//   console.log(mostStarredRepos);
  

//   const charConfig = {
//     repo: {
//       label: "Repository",
//       color: "#62079e"
//     }
//   } satisfies ChartOffset;


//   return (
//     <div>
//       <h2 className='text-2xl font-semibold text-center mb-4'>
//         Popular Repos
//       </h2>
//       <ChartContainer config={charConfig} className='h-100 w-full' >
//         <BarChart accessibilityLayer data={mostStarredRepos}>
//           <CartesianGrid vertical={false}/>
//           <XAxis dataKey='language' tickLine={false} tickMargin={10} />
//           <YAxis dataKey='count' />
//           <ChartTooltip content={<ChartTooltipContent />} />
//           <Bar dataKey={"count"} fill='var(--color-repo)' radius={4}/>
//         </BarChart>
//       </ChartContainer>
//     </div>
//   )
// }
