import { defineBackend } from '@aws-amplify/backend';
import { Duration } from 'aws-cdk-lib';
import { PolicyStatement } from 'aws-cdk-lib/aws-iam';
import { FunctionUrlAuthType, HttpMethod } from 'aws-cdk-lib/aws-lambda';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { sendInquiry } from './functions/send-inquiry/resource';

/**
 * @see https://docs.amplify.aws/react/build-a-backend/ to add storage, functions, and more
 */
const backend = defineBackend({
  auth,
  data,
  sendInquiry,
});

// 문의폼 발송 함수: SES 발송 권한 + 홈페이지에서만 호출 가능한 공개 함수 URL
const inquiryFn = backend.sendInquiry.resources.lambda;

inquiryFn.addToRolePolicy(
  new PolicyStatement({
    actions: ['ses:SendEmail', 'ses:SendRawEmail'],
    resources: ['*'],
  }),
);

const inquiryUrl = inquiryFn.addFunctionUrl({
  authType: FunctionUrlAuthType.NONE,
  cors: {
    allowedOrigins: ['https://www.aicnsl.com', 'https://aicnsl.com', 'http://localhost:5173'],
    allowedMethods: [HttpMethod.POST],
    allowedHeaders: ['content-type'],
    maxAge: Duration.hours(1),
  },
});

// 프런트 빌드 때 amplify_outputs.json 의 custom.inquiryUrl 로 읽습니다.
backend.addOutput({
  custom: { inquiryUrl: inquiryUrl.url },
});
