"use server";
import bcrypt from 'bcrypt';
import { collectionNameObj, dbConnect } from "@/library/dbConnect";

export const registerUser = async(payload) => {
    const usersCollection = dbConnect(collectionNameObj.usersCollection);

    //Validation 
    const {email, password } = payload;
    if(!email || !password) return {success: false};

    const user = await usersCollection.findOne({email: payload.email});

    if(!user) {
        const hashedPassword = await bcrypt.hash(password,10);
        payload.password = hashedPassword;
        const result = await usersCollection.insertOne(payload);
        const {acknowledged} = result;
        const stringInsertedId =  result.insertedId.toString();
        console.log(acknowledged, stringInsertedId);
        return {acknowledged, stringInsertedId};
    }
    return {success: false};
}