// .sandbox/amplify-backend/auth/resource.ts
export default {
  serviceConfiguration: {
    serviceName: "Cognito",
    userPoolConfiguration: {
      signInAliases: { email: true }
    }
  }
};
