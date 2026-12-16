import { Schema, model} from "mongoose";
// Modelo de cadastro de usuário

const userSchema = new Schema({
    name: String,
    email: { type: String, unique: true},
    password: String,
    // Regra de ADMIN, criado com a ajuda do ChatGPT
    role: {
        type: String,
        enum: ["admin", "common"],
        default: "common"
    }
})

// Exportação para a api sobre o nome do modelo: 'user' com a forma: 'userSchema'
export default model("User", userSchema);