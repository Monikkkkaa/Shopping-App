import { Fragment } from "react";
import Wrapper from "../components/Wrapper";
import Section from "../components/Section";
import { products, discoutProducts } from '../utils/Products';
import SliderHome from "../components/Slider";
import useWindowScrollToTop from "../hooks/useWindowScrollToTop";
const Home = () => {
  const newArrivalData = products.filter(
    (item) => item.category === "mobile" || item.category === "wireless"
  );
  const bestSales = products.filter((item) => item.category === "sofa");
  useWindowScrollToTop();
  return (
    <Fragment>
      <SliderHome />
      <Wrapper />
      <Section
        title="Big Discount"
        bgColor="#f6f9fc"
        productItems={discoutProducts}
      />
      {newArrivalData.length > 0 && (
        <Section
          title="New Arrivals"
          bgColor="white"
          productItems={newArrivalData}
        />
      )}
      {bestSales.length > 0 && (
        <Section title="Best Sales" bgColor="#f6f9fc" productItems={bestSales} />
      )}
    </Fragment>
  );
};

export default Home;
