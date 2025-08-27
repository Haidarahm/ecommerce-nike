import { db } from "./index";
import { products, categories, productImages, reviews } from "./schema";
import { eq, and, desc, asc, like, gte, lte, count } from "drizzle-orm";

export type ProductWithDetails = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  price: number;
  comparePrice: number | null;
  sku: string | null;
  brand: string | null;
  isFeatured: boolean;
  isNew: boolean;
  isOnSale: boolean;
  stockQuantity: number;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
  primaryImage: string | null;
  averageRating: number | null;
  reviewCount: number;
};

export async function getFeaturedProducts(
  limit: number = 8
): Promise<ProductWithDetails[]> {
  try {
    const featuredProducts = await db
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
      .where(eq(products.isFeatured, true))
      .orderBy(desc(products.createdAt))
      .limit(limit);

    // Get ratings for each product
    const productsWithRatings = await Promise.all(
      featuredProducts.map(async (product) => {
        const ratingData = await db
          .select({
            averageRating: reviews.rating,
            reviewCount: count(reviews.id),
          })
          .from(reviews)
          .where(eq(reviews.productId, product.id));

        return {
          ...product,
          averageRating: ratingData[0]?.averageRating || null,
          reviewCount: Number(ratingData[0]?.reviewCount || 0),
        };
      })
    );

    return productsWithRatings;
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getProductsByCategory(
  categorySlug: string,
  limit: number = 12,
  page: number = 1
): Promise<{ products: ProductWithDetails[]; total: number }> {
  try {
    const offset = (page - 1) * limit;

    const categoryProducts = await db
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
      .where(
        and(eq(products.isActive, true), eq(categories.slug, categorySlug))
      )
      .orderBy(desc(products.createdAt))
      .limit(limit)
      .offset(offset);

    // Get total count
    const totalCount = await db
      .select({ count: count(products.id) })
      .from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(
        and(eq(products.isActive, true), eq(categories.slug, categorySlug))
      );

    const total = Number(totalCount[0]?.count || 0);

    // Get ratings for each product
    const productsWithRatings = await Promise.all(
      categoryProducts.map(async (product) => {
        const ratingData = await db
          .select({
            averageRating: reviews.rating,
            reviewCount: count(reviews.id),
          })
          .from(reviews)
          .where(eq(reviews.productId, product.id));

        return {
          ...product,
          averageRating: ratingData[0]?.averageRating || null,
          reviewCount: Number(ratingData[0]?.reviewCount || 0),
        };
      })
    );

    return {
      products: productsWithRatings,
      total,
    };
  } catch (error) {
    console.error("Error fetching products by category:", error);
    return { products: [], total: 0 };
  }
}

export async function searchProducts(
  query: string,
  limit: number = 12,
  page: number = 1
): Promise<{ products: ProductWithDetails[]; total: number }> {
  try {
    const offset = (page - 1) * limit;

    const searchResults = await db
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
      .where(
        and(eq(products.isActive, true), like(products.name, `%${query}%`))
      )
      .orderBy(desc(products.createdAt))
      .limit(limit)
      .offset(offset);

    // Get total count
    const totalCount = await db
      .select({ count: count(products.id) })
      .from(products)
      .where(
        and(eq(products.isActive, true), like(products.name, `%${query}%`))
      );

    const total = Number(totalCount[0]?.count || 0);

    // Get ratings for each product
    const productsWithRatings = await Promise.all(
      searchResults.map(async (product) => {
        const ratingData = await db
          .select({
            averageRating: reviews.rating,
            reviewCount: count(reviews.id),
          })
          .from(reviews)
          .where(eq(reviews.productId, product.id));

        return {
          ...product,
          averageRating: ratingData[0]?.averageRating || null,
          reviewCount: Number(ratingData[0]?.reviewCount || 0),
        };
      })
    );

    return {
      products: productsWithRatings,
      total,
    };
  } catch (error) {
    console.error("Error searching products:", error);
    return { products: [], total: 0 };
  }
}
