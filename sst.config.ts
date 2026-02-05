/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "triyitforbrands",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      aws: {
        region: "eu-west-1",
      },
    };
  },
  async run() {
    new sst.aws.Nextjs("LandingPage");
  },
});
