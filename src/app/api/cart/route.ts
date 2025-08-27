import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { cart, cartItems, products, productImages } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const sessionId = searchParams.get("sessionId");

    if (!userId && !sessionId) {
      return NextResponse.json(
        { error: "User ID or session ID required" },
        { status: 400 }
      );
    }

    // Find cart
    let cartData;
    if (userId) {
      cartData = await db
        .select()
        .from(cart)
        .where(eq(cart.userId, userId))
        .limit(1);
    } else if (sessionId) {
      cartData = await db
        .select()
        .from(cart)
        .where(eq(cart.sessionId, sessionId))
        .limit(1);
    } else {
      return NextResponse.json(
        { error: "User ID or session ID required" },
        { status: 400 }
      );
    }

    if (cartData.length === 0) {
      return NextResponse.json({ items: [], total: 0 });
    }

    const cartId = cartData[0].id;

    // Get cart items with product details
    const cartItemsData = await db
      .select({
        id: cartItems.id,
        quantity: cartItems.quantity,
        product: {
          id: products.id,
          name: products.name,
          slug: products.slug,
          price: products.price,
          comparePrice: products.comparePrice,
          sku: products.sku,
          stockQuantity: products.stockQuantity,
        },
        primaryImage: productImages.url,
      })
      .from(cartItems)
      .leftJoin(products, eq(cartItems.productId, products.id))
      .leftJoin(
        productImages,
        and(
          eq(productImages.productId, products.id),
          eq(productImages.isPrimary, true)
        )
      )
      .where(eq(cartItems.cartId, cartId));

    // Calculate total
    const total = cartItemsData.reduce((sum, item) => {
      if (item.product && item.product.price) {
        return sum + Number(item.product.price) * item.quantity;
      }
      return sum;
    }, 0);

    return NextResponse.json({
      items: cartItemsData,
      total: total.toFixed(2),
    });
  } catch (error) {
    console.error("Error fetching cart:", error);
    return NextResponse.json(
      { error: "Failed to fetch cart" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, sessionId, productId, quantity = 1 } = body;

    if (!productId || (!userId && !sessionId)) {
      return NextResponse.json(
        { error: "Product ID and user ID or session ID required" },
        { status: 400 }
      );
    }

    // Find or create cart
    let cartData;
    if (userId) {
      cartData = await db
        .select()
        .from(cart)
        .where(eq(cart.userId, userId))
        .limit(1);
    } else {
      cartData = await db
        .select()
        .from(cart)
        .where(eq(cart.sessionId, sessionId))
        .limit(1);
    }

    let cartId;
    if (cartData.length === 0) {
      // Create new cart
      const [newCart] = await db
        .insert(cart)
        .values({
          userId: userId || null,
          sessionId: sessionId || null,
        })
        .returning();
      cartId = newCart.id;
    } else {
      cartId = cartData[0].id;
    }

    // Check if item already exists in cart
    const existingItem = await db
      .select()
      .from(cartItems)
      .where(
        and(eq(cartItems.cartId, cartId), eq(cartItems.productId, productId))
      )
      .limit(1);

    if (existingItem.length > 0) {
      // Update quantity
      const [updatedItem] = await db
        .update(cartItems)
        .set({
          quantity: existingItem[0].quantity + quantity,
          updatedAt: new Date(),
        })
        .where(eq(cartItems.id, existingItem[0].id))
        .returning();

      return NextResponse.json(updatedItem);
    } else {
      // Add new item
      const [newItem] = await db
        .insert(cartItems)
        .values({
          cartId,
          productId,
          quantity,
        })
        .returning();

      return NextResponse.json(newItem, { status: 201 });
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    return NextResponse.json(
      { error: "Failed to add item to cart" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { itemId, quantity } = body;

    if (!itemId || quantity === undefined) {
      return NextResponse.json(
        { error: "Item ID and quantity required" },
        { status: 400 }
      );
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or negative
      await db.delete(cartItems).where(eq(cartItems.id, itemId));
      return NextResponse.json({ message: "Item removed from cart" });
    }

    // Update quantity
    const [updatedItem] = await db
      .update(cartItems)
      .set({
        quantity,
        updatedAt: new Date(),
      })
      .where(eq(cartItems.id, itemId))
      .returning();

    return NextResponse.json(updatedItem);
  } catch (error) {
    console.error("Error updating cart item:", error);
    return NextResponse.json(
      { error: "Failed to update cart item" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const itemId = searchParams.get("itemId");

    if (!itemId) {
      return NextResponse.json({ error: "Item ID required" }, { status: 400 });
    }

    await db.delete(cartItems).where(eq(cartItems.id, itemId));

    return NextResponse.json({ message: "Item removed from cart" });
  } catch (error) {
    console.error("Error removing cart item:", error);
    return NextResponse.json(
      { error: "Failed to remove cart item" },
      { status: 500 }
    );
  }
}
