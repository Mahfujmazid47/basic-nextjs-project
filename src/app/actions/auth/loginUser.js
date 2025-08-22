"use server";

import bcrypt from 'bcrypt';
import { collectionNameObj, dbConnect } from "@/library/dbConnect";

export const loginUser = async(payload) => {
    const { email, password } = payload;

    const usersCollection = await dbConnect(collectionNameObj.usersCollection);
    const user = await usersCollection.findOne({email});

    if(!user) return null;


    const isPasswordOK = await bcrypt.compare(password, user.password);
    if(!isPasswordOK) return null;

    return user;
}