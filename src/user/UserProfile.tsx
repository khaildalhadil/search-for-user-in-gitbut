import { useQuery } from "@apollo/client/react";

import { GET_USER } from '../queries';
import { type UserData } from '../types';
import UserCard from "./UserCard";
import StateCard from "./StateCard";
import StatsContaine from "./StatsContaine";

type UserProfileProps = {
  userName: string,
}

export default function UserProfile({userName}: UserProfileProps) {
  const {data, loading, error} = useQuery<UserData>(GET_USER, {
    variables: {login: userName}
  });

  if (loading) return <div>Loadding ...</div>
  if (!data) return <h2 className='text-xl'>User Not Found ...</h2>
  if (error) return <h2 className='text-xl text-red-600'>Error {error}</h2>
  const {name, avatarUrl, bio, url, repositories, followers, following, gists} = data.user
  return <div className=" flex flex-col gap-5 md:flex-row justify-between w-full px-10">
    <UserCard avatarUrl={avatarUrl} bio={bio} name={name} url={url} />
    <StatsContaine totalRepos={repositories.totalCount} followers={followers.totalCount} following={following.totalCount} gists={gists.totalCount} />
  </div>
}
