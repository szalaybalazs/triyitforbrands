/// <reference path="./.sst/platform/config.d.ts" />
export default $config({
  app(input) {
    return {
      name: "triyitforbrands",
      removal: "remove",
      home: "aws",
      providers: {
        aws: {
          region: "eu-west-1",
          profile: "triyit",
        },
        "aws-native": {
          region: "eu-west-1",
          version: "1.51.0",
        },
      },
    };
  },
  async run() {
    const nextjs = new sst.aws.Nextjs("LandingPage", {});
    new awsnative.lambda.Permission("InvokePermission", {
      action: "lambda:InvokeFunction",
      functionName: nextjs.nodes.server!.name,
      principal: "*",
      invokedViaFunctionUrl: true,
    });
  },
});
