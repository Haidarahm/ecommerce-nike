import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products, categories, productImages } from "@/lib/db/schema";
import { eq, desc, asc, like, and, gte, lte } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    const offset = (page - 1) * limit;

    // Build where conditions
    let whereConditions = [eq(products.isActive, true)];

    if (category) {
      whereConditions.push(eq(categories.slug, category));
    }

    if (search) {
      whereConditions.push(like(products.name, `%${search}%`));
    }

    if (minPrice) {
      whereConditions.push(gte(products.price, parseFloat(minPrice)));
    }

    if (maxPrice) {
      whereConditions.push(lte(products.price, parseFloat(maxPrice)));
    }

    // Build order by
    let orderBy = [];
    if (sortBy === "price") {
      orderBy.push(
        sortOrder === "asc" ? asc(products.price) : desc(products.price)
      );
    } else if (sortBy === "name") {
      orderBy.push(
        sortOrder === "asc" ? asc(products.name) : desc(products.name)
      );
    } else {
      orderBy.push(
        sortOrder === "asc" ? asc(products.createdAt) : desc(products.createdAt)
      );
    }

    // Fetch products with category and primary image
    const productsData = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        description: products.description,
        shortDescription: products.shortDescription,
        price: products.price,
        comparePrice: products.comparePrice,
        sku: products.sku,
        brand: products.brand,
        isFeatured: products.isFeatured,
        isNew: products.isNew,
        isOnSale: products.isOnSale,
        stockQuantity: products.stockQuantity,
        category: {
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
        },
        primaryImage: productImages.url,
      })
      .from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .leftJoin(
        productImages,
        and(
          eq(productImages.productId, products.id),
          eq(productImages.isPrimary, true)
        )
      )
      .where(and(...whereConditions))
      .orderBy(...orderBy)
      .limit(limit)
      .offset(offset);

    // Get total count for pagination
    const totalCount = await db
      .select({ count: products.id })
      .from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(and(...whereConditions));

    const total = totalCount.length;

    return NextResponse.json({
      products: productsData,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.price || !body.categoryId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create product
    const [newProduct] = await db
      .insert(products)
      .values({
        name: body.name,
        slug: body.slug || body.name.toLowerCase().replace(/\s+/g, "-"),
        description: body.description,
        shortDescription: body.shortDescription,
        price: body.price,
        comparePrice: body.comparePrice,
        costPrice: body.costPrice,
        sku: body.sku,
        barcode: body.barcode,
        weight: body.weight,
        dimensions: body.dimensions,
        categoryId: body.categoryId,
        brand: body.brand,
        model: body.model,
        color: body.color,
        size: body.size,
        material: body.material,
        isFeatured: body.isFeatured || false,
        isNew: body.isNew || false,
        isOnSale: body.isOnSale || false,
        stockQuantity: body.stockQuantity || 0,
        lowStockThreshold: body.lowStockThreshold || 5,
        tags: body.tags || [],
        metadata: body.metadata || {},
      })
      .returning();

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
