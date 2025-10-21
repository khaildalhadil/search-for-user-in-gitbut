import { useQuery } from "@apollo/client/react";

import { GET_USER } from '../queries';
import { type UserData } from '../types';
import UserCard from "./UserCard";
// import StateCard from "./StateCard";
import StatsContaine from "./StatsContaine";
// import PopularRepos from "../components/charts/PopularRepos";
import UserLanguages from "../components/charts/UserLanguages";
import Loadding from "./Loadding";
import NotFound from '../components/NotFound.js';

type UserProfileProps = {
  userName: string,
}

export default function UserProfile({userName}: UserProfileProps) {
  const {data, loading} = useQuery<UserData>(GET_USER, {
    variables: {login: userName}
  });

  if (loading) return <Loadding />
  if (!data) return <NotFound />
  // if (error) return <h2 className='text-xl text-red-600'>Error {error}</h2>

  const {name, avatarUrl, bio, url, repositories, followers, following, gists} = data.user
  return <div className="w-full px-10 flex flex-col">
    <div className="flex flex-col gap-5 md:flex-row justify-between w-full mb-10">
      <UserCard avatarUrl={avatarUrl} bio={bio} name={name} url={url} />
      <StatsContaine totalRepos={repositories.totalCount} followers={followers.totalCount} following={following.totalCount} gists={gists.totalCount} />
    </div>
    {repositories.totalCount > 0 
      && <div className="mb-20">
          <UserLanguages repositories={repositories.nodes} />
          {/* <PopularRepos repositories={repositories.nodes} /> */}
         </div>
    }
  </div>
}
