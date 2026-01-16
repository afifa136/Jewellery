import Newarrivals from "../component/Newarrivals";
import RecentSearched from "../component/RecentSearched";
import Banner from "./Banner";
import Hero from "./Hero";
import Shopping from "./Shopping";
import TopDemanded from "./TopDemanded";

const Home = () => {
  return (
    <>
      <Hero />
      <Shopping />
      <Newarrivals />
      <Banner />
      <TopDemanded />
      <RecentSearched />
    </>
  );
};

export default Home;