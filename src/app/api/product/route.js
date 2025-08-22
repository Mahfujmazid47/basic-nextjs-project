import { NextResponse } from "next/server";
import { collectionNameObj, dbConnect } from '@/library/dbConnect';

export const POST = async (req) => {
  try {
    const body = await req.json();
    const productsCollection = await dbConnect(collectionNameObj.productsCollection);

    const result = await productsCollection.insertOne(body);

    return NextResponse.json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
};