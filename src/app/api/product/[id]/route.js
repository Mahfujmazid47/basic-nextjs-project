import { NextResponse } from "next/server";
import { collectionNameObj, dbConnect } from '@/library/dbConnect';
import { ObjectId } from 'mongodb';

export const GET = async (req, { params }) => {
    const p = await params;
    const productsCollection = await dbConnect(collectionNameObj.productsCollection);
    const product = await productsCollection.findOne({ _id: new ObjectId(p.id) });

    return NextResponse.json(product);
};


