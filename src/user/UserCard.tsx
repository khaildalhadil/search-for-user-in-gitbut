import { Button } from "../components/ui/button";
import { Card, CardTitle, CardDescription, CardHeader } from "../components/ui/card";

type UserCardProps = {
  avatarUrl: string;
  name: string;
  bio: string;
  url: string;
}

export default function UserCard({avatarUrl, name, bio, url}: UserCardProps) {
  return (
    <Card className="flex-1">
      <CardHeader className="flex flex-col lg:flex-row">
        <img src={avatarUrl} alt={name} className=" max-w-fit m-auto md:m-0 rounded w-full lg:max-w-1/3" />
        <div className="h-full flex flex-col gap-5 justify-center max-full">
          <CardTitle className="text-2xl">{name || 'Name Not Found'}</CardTitle>
          <CardDescription>{bio || "Bio Not Found"}</CardDescription>
          <Button asChild >
            <a href={url} target="_blank" rel='noreferrer' >
              Follow
            </a>
          </Button>
        </div>
      </CardHeader>
    </Card>

  )
}
