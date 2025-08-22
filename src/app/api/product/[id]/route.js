import { NextResponse } from "next/server";

export const GET = async (req, { params }) => {
    const p = await params;
    const productsCollection = dbConnect(collectionNameObj.productsCollection);
    const product = await productsCollection.findOne({ _id: new ObjectId(p.id) });

    return NextResponse.json(product);
}