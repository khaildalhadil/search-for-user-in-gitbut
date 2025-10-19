import StateCard from "./StateCard";

type StateContainerProps = { 
  totalRepos: number,
  followers: number,
  following: number,
  gists: number
}

export default function StatsContaine(props: StateContainerProps) {
  const {totalRepos, followers, following, gists} = props;
  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-3 items-center">
      <StateCard title={"followers"} count={followers} />
      <StateCard title={"following"} count={following} />
      <StateCard title={"Repositories"} count={totalRepos} />
      <StateCard title={"gists"} count={gists} />
    </div>
  )
}
