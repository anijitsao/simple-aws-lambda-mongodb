# simple-aws-lambda-mongodb

This example demonstrates how to deploy a [NodeJS](https://nodejs.org/en/docs/) function running on [AWS Lambda](https://aws.amazon.com/lambda/) using the traditional [Serverless](https://www.serverless.com/framework/docs/providers/aws/guide/intro) Framework. The deployed functions work with [MongoDB Atlas](https://www.mongodb.com/docs/atlas/).

This Example works with [AWS HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop.html) events. For faster response with the APIs [Redis](https://redis.io/) _caching_ is used. For _session tracking_ [JSON Web Token (JWT)](https://jwt.io/) is used.

All _logs_ for the function is kept in [AWS Cloudwatch](https://aws.amazon.com/cloudwatch/) i.e _persistent_.

To use the code in this example you **must** have an valid [AWS account](https://aws.amazon.com/account/) and necessary [AWS IAM](https://aws.amazon.com/iam/) roles and programmatic access to an user. You **must** have a [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) account as well as an [AWS EC2](https://aws.amazon.com/ec2/) instance should be installed with [Redis](https://redis.io/). [Zod](https://zod.dev/) is applied to validate request and response to lambda functions. For API documentation purpose [Scalar](https://scalar.com/products/docs/getting-started) is applied.

[User Sticker App](https://github.com/anijitsahu/react-app-simple-user-sticker-app) is related to this application.

![Node JS](https://img.shields.io/badge/Node_JS-26.4.0-FFCD11?logo=nodedotjs&logoColor=FFCD11) ![Serverless Framework](https://img.shields.io/badge/Serverless_Framework-4.47.0-FD5750?logo=serverless) ![npm](https://img.shields.io/badge/npm-12.2.2-00CA8E?logo=npm) ![MongoDB](https://img.shields.io/badge/Mongo_DB-7.9.1-green?logo=mongodb) ![Zod](https://img.shields.io/badge/Zod-4.6.7-408AFF?logo=zod) ![Scalar](https://img.shields.io/badge/Scalar-2.25.3-00B388?logo=scalar&logoColor=00B388) ![Redis](https://img.shields.io/badge/Redis-6.4.0-FF4438?logo=redis)  ![JWT](https://img.shields.io/badge/JWT-9.0.3-003399?logo=jsonwebtokens&logoColor=003399) ![Open API](https://img.shields.io/badge/Open_API-3.1.0-6BA539?logo=openapiinitiative)

## Features

1. [AWS Lambda](https://aws.amazon.com/lambda/) function are written using [NodeJS](https://nodejs.org/en/docs/)
2. Function is using latest version of [AWS SDK JavaScript v3](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/welcome.html) with all **ES6+** syntaxes like Promises, `async/await`

<ol start="3">
  <li>
     Function are deployed using <a href="https://www.serverless.com/framework/docs/providers/aws/guide/intro">Serverless</a> Framework. Please create an account in it.
  </li>  
  <li>
    <code>serverless.yaml</code> is used for deployment configuration.
  </li>  
  <li>
    All the deployment is created in <a href="https://aws.amazon.com/s3/">AWS S3</a> to store the <code>.zip</code> of the function code and <a href="https://aws.amazon.com/cloudformation/">AWS CloudFormation</a> Stack. 
    However, for local testing and development <code>serverless-offline</code> plugin is used.
  </li>  

</ol>

6. For **session tracking** [JWT](https://jwt.io/) is used.
7. [AWS HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop.html) are using [AWS API GateWay](https://aws.amazon.com/api-gateway/)

<ol start="8">
  <li> All data is saved in <a href="https://www.mongodb.com/docs/atlas/">MongoDB Atlas</a> i.e. <i>persistent</i>. You can either have one account or use local installation of the same.
  <li> <strong>Caching</strong> is used for faster response in the APIs. <a href="https://redis.io/">Redis</a> is used for that purpose</li> 
  <li> This APIs can also be consumed by any <b>Frontend Application</b>.</li> 
</ol>

11. [NPM](https://www.npmjs.com/) dependencies are used for various purposes.
12. **Custom Headers** are added with the response for _obvious security_ reasons.
13. [Zod](https://zod.dev/) is used for validation purpose.
14. For API documentation purpose [Scalar](https://scalar.com/products/docs/getting-started) is used. The latest specification is applied as per [Open API Initiative](https://spec.openapis.org/oas/v3.1.0.html)

## Usage

First clone the repo

```bash
$ git clone https://github.com/anijitsao/simple-aws-lambda-mongodb.git
```

Install all the necessary dependencies by going inside the directory

```bash
$ cd simple-aws-lambda-mongodb
$ npm install  # or use npm install --force
```

### Deployment

In order to deploy the example, you need to run the following command:

```shell
$ npm start

# for local development and testing
$ npm run dev
```

### Invocation

After successful deployment, you can invoke the deployed function.

However, to call using `httpApi` you can use any REST Client like [Talend API Tester](https://chrome.google.com/webstore/detail/talend-api-tester-free-ed/aejoelaoggembcahagimdiliamlcdmfm?hl=en) with the `url` and _HTTP Verbs_ as shown in Terminal after using `serverless deploy`.

## API Listing
To see the API documentation please use the following command.

```shell
$ npm run generate:doc
```

If you deployed those functions locally, please visit [http://localhost:3000/docs](http://localhost:3000/docs) to see and play with the APIs. However, for AWS deployment please use the `/path/to/deployed/lambdas/docs` to see the same.
