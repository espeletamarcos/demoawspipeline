#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { DemoCdkCicdStack } from '../lib/demo-cdk-cicd-stack';

const app = new cdk.App();
new DemoCdkCicdStack(app, 'DemoCdkCicdStack', {
  env: {account: '759530260820', region: 'us-east-1'}
});
