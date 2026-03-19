import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';
import { CodePipeline, CodePipelineSource, ShellStep } from 'aws-cdk-lib/pipelines';
import { PipelineAppStage } from './demoawspipeline-app-stack';
import { ManualApprovalStep } from 'aws-cdk-lib/pipelines';

export class DemoCdkCicdStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // AWS CI-CD Pipeline
    const demoCiCdPipeline = new CodePipeline(this, 'demoPipeline', {
      synth: new ShellStep('Synth', {
        // Use a connection created using the AWS console to authenticate to GitHub
        // Other sources are available.
        input: CodePipelineSource.gitHub(
          'espeletamarcos/demoawspipeline',
          'main',
        ),
        commands: ['npm ci', 'npm run build', 'npx cdk synth'],
      }),
    });

    const testingStage = demoCiCdPipeline.addStage(new PipelineAppStage(this, 'test', {
      env: {account: '759530260820', region: 'us-east-1'}
    }))

    testingStage.addPost(new ManualApprovalStep('approval'));

    const prodStage = demoCiCdPipeline.addStage(new PipelineAppStage(this, 'prod', {
      env: {account: '759530260820', region: 'us-east-1'}
    }))

  }
}

