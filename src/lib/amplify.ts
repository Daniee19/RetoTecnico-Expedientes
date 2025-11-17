import { Amplify } from "aws-amplify";


// amplify_outputs.json se genera con `npx ampx sandbox`
import outputs from "../../amplify_outputs.json";

// * Conéctate a mi backend local (sandbox) usando amplify_outputs.json
Amplify.configure(outputs);


// Exporta funciones de Auth //? (Gen 2 usa funciones, no la clase Auth)
export {
    signIn,
    signOut,
    signUp,
    confirmSignUp,
    getCurrentUser,
} from "aws-amplify/auth";