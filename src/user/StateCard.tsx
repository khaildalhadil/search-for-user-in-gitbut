import { Card, CardDescription, CardTitle } from "../components/ui/card";

type StateCardProps = {
  title: string,
  count: number,
}

export default function StateCard({title, count}: StateCardProps) {
  return (
    <Card >
      <div className="flex justify-between mx-10">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{count}</CardDescription>
      </div>
    </Card>
  )
}
