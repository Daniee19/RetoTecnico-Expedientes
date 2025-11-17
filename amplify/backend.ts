import { defineBackend, defineAuth, defineData, a } from "@aws-amplify/backend";

const backend = defineBackend({
    auth: defineAuth({
        loginWith: {
            email: true,
        },
    }),

    data: defineData({
        schema: a.schema({
            Case: a
                .model({
                    nombre: a.string().required(),
                    descripcion: a.string(),
                    estado: a.string(),
                })
                .authorization((allow) => [allow.owner()]),
        }),
    }),
});

export default backend;
