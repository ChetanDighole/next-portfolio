import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { deleteFileFromAWS, uploadFileToS3 } from "@/helper/awsFileHandler";

export async function DELETE(req: Request) {
  try {
    const prisma = new PrismaClient();

    const url = new URL(req.url);
    const id = url.pathname.split("/").pop();

    if (!id) {
      return NextResponse.json({ message: "no id recieved", success: false });
    }

    // find the data from db through id
    const result = await prisma.certification.findUnique({
      where: {
        id: parseInt(id),
      },
    });

    if (!result) {
      return NextResponse.json({ result, success: false });
    }

    // delete from aws
    const awsRes = await deleteFileFromAWS(result.image);

    if (!awsRes) {
      return NextResponse.json({ result: awsRes, success: false });
    }

    //delete from db
    const deleteFromDB = await prisma.certification.delete({
      where: {
        id: parseInt(id),
      },
    });

    if (!deleteFromDB) {
      return NextResponse.json({ result: deleteFromDB, success: false });
    }

    return NextResponse.json(
      { result: deleteFromDB, success: true },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({
      message: "catch at delete method of certification route",
      error,
      success: false,
    });
  }
}

// update; the image is optional, the current one is kept when none is sent
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const prisma = new PrismaClient();
    const id = parseInt(params.id, 10);
    const body = await req.formData();

    const title = body.get("title") as string;
    const image = body.get("image");
    const order = parseInt(body.get("order") as string, 10);
    const description = (body.get("description") as string) ?? "";

    if (isNaN(id) || !title || isNaN(order)) {
      return NextResponse.json(
        { message: "incomplete form data", success: false },
        { status: 400 }
      );
    }

    const existing = await prisma.certification.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json(
        { message: "certification not found", success: false },
        { status: 404 }
      );
    }

    let imageUrl = existing.image;

    if (image && typeof image !== "string" && image.size > 0) {
      const buffer = Buffer.from(await image.arrayBuffer());

      // timestamp in the name gives the new image a new URL, so browsers and next/image don't keep showing the cached old one
      const customFileName = `${title}_${Date.now()}.${image.name
        .split(".")
        .pop()}`;

      const uploadImage = await uploadFileToS3(buffer, customFileName);

      // uploadFileToS3 returns the error instead of throwing
      if (!uploadImage?.url) {
        return NextResponse.json(
          { message: "image upload failed", success: false },
          { status: 500 }
        );
      }

      imageUrl = uploadImage.url;
    }

    const result = await prisma.certification.update({
      where: { id },
      data: { title, order, image: imageUrl, description },
    });

    // the old file goes only after the row points at the new one
    if (imageUrl !== existing.image) {
      await deleteFileFromAWS(existing.image);
    }

    return NextResponse.json({ result, success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "catch at put method of certification route", success: false },
      { status: 500 }
    );
  }
}
