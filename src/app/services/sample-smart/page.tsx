import { FunctionComponent } from "react";
import Banner from "../Banner";

interface ipageProps {}

const page: FunctionComponent<ipageProps> = () => {
  return (
    <>
      <Banner
        name="Sample Smart"
        title="Sample Smart"
        description="Sample Smart"
      />
    </>
  );
};

export default page;
