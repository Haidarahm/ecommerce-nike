import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { categories } from "@/lib/db/schema";
import { eq, asc, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const includeInactive = searchParams.get("includeInactive") === "true";
    const sortBy = searchParams.get("sortBy") || "sortOrder";
    const sortOrder = searchParams.get("sortOrder") || "asc";

    let whereConditions = [];
    if (!includeInactive) {
      whereConditions.push(eq(categories.isActive, true));
    }

    // Build order by
    let orderBy = [];
    if (sortBy === "name") {
      orderBy.push(
        sortOrder === "asc" ? asc(categories.name) : desc(categories.name)
      );
    } else {
      orderBy.push(
        sortOrder === "asc"
          ? asc(categories.sortOrder)
          : desc(categories.sortOrder)
      );
    }

    const categoriesData = await db
      .select()
      .from(categories)
      .where(whereConditions.length > 0 ? whereConditions[0] : undefined)
      .orderBy(...orderBy);

    return NextResponse.json(categoriesData);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.slug) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create category
    const [newCategory] = await db
      .insert(categories)
      .values({
        name: body.name,
        slug: body.slug,
        description: body.description,
        image: body.image,
        parentId: body.parentId,
        isActive: body.isActive !== undefined ? body.isActive : true,
        sortOrder: body.sortOrder || 0,
      })
      .returning();

    return NextResponse.json(newCategory, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 500 }
    );
  }
}
