import { NextResponse } from "next/server";
import { db } from "@/db";
import { rewards } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET - Obtener todas las recompensas
export async function GET() {
  try {
    console.log("[API /api/rewards] GET - Fetching all rewards...");
    
    const allRewards = await db
      .select()
      .from(rewards)
      .orderBy(rewards.createdAt);

    console.log(`[API /api/rewards] Found ${allRewards.length} rewards`);

    // Convertir fechas a strings para JSON
    const rewardsWithStringDates = allRewards.map((reward) => ({
      ...reward,
      id: reward.id,
      expirationDate: reward.expirationDate.toISOString(),
      createdAt: reward.createdAt.toISOString(),
      updatedAt: reward.updatedAt.toISOString(),
    }));

    return NextResponse.json(rewardsWithStringDates);
  } catch (error) {
    console.error("[API /api/rewards] Error fetching rewards:", error);
    return NextResponse.json(
      { error: "Failed to fetch rewards", details: String(error) },
      { status: 500 }
    );
  }
}

// POST - Crear nueva recompensa
export async function POST(request: Request) {
  try {
    console.log("[API /api/rewards] POST - Creating new reward...");
    
    const body = await request.json();
    console.log("[API /api/rewards] Request body:", body);

    const newReward = await db
      .insert(rewards)
      .values({
        name: body.name,
        type: body.type,
        image: body.image,
        qrImage: body.qrImage || null,
        manualCode: body.manualCode || null,
        link: body.link || null,
        expirationDate: new Date(body.expirationDate),
        isActive: body.isActive ?? true,
      })
      .returning();

    console.log("[API /api/rewards] Reward created:", newReward[0]);

    return NextResponse.json({
      ...newReward[0],
      id: newReward[0].id,
      expirationDate: newReward[0].expirationDate.toISOString(),
      createdAt: newReward[0].createdAt.toISOString(),
      updatedAt: newReward[0].updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("[API /api/rewards] Error creating reward:", error);
    return NextResponse.json(
      { error: "Failed to create reward", details: String(error) },
      { status: 500 }
    );
  }
}

// PUT - Actualizar recompensa existente
export async function PUT(request: Request) {
  try {
    console.log("[API /api/rewards] PUT - Updating reward...");
    
    const body = await request.json();
    console.log("[API /api/rewards] Request body:", body);

    if (!body.id) {
      return NextResponse.json(
        { error: "Reward ID is required" },
        { status: 400 }
      );
    }

    const updatedReward = await db
      .update(rewards)
      .set({
        name: body.name,
        type: body.type,
        image: body.image,
        qrImage: body.qrImage || null,
        manualCode: body.manualCode || null,
        link: body.link || null,
        expirationDate: new Date(body.expirationDate),
        isActive: body.isActive,
        updatedAt: new Date(),
      })
      .where(eq(rewards.id, body.id))
      .returning();

    if (updatedReward.length === 0) {
      return NextResponse.json(
        { error: "Reward not found" },
        { status: 404 }
      );
    }

    console.log("[API /api/rewards] Reward updated:", updatedReward[0]);

    return NextResponse.json({
      ...updatedReward[0],
      id: updatedReward[0].id,
      expirationDate: updatedReward[0].expirationDate.toISOString(),
      createdAt: updatedReward[0].createdAt.toISOString(),
      updatedAt: updatedReward[0].updatedAt.toISOString(),
    });
  } catch (error) {
    console.error("[API /api/rewards] Error updating reward:", error);
    return NextResponse.json(
      { error: "Failed to update reward", details: String(error) },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar recompensa
export async function DELETE(request: Request) {
  try {
    console.log("[API /api/rewards] DELETE - Deleting reward...");
    
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Reward ID is required" },
        { status: 400 }
      );
    }

    const deletedReward = await db
      .delete(rewards)
      .where(eq(rewards.id, id))
      .returning();

    if (deletedReward.length === 0) {
      return NextResponse.json(
        { error: "Reward not found" },
        { status: 404 }
      );
    }

    console.log("[API /api/rewards] Reward deleted:", deletedReward[0]);

    return NextResponse.json({ success: true, deleted: deletedReward[0] });
  } catch (error) {
    console.error("[API /api/rewards] Error deleting reward:", error);
    return NextResponse.json(
      { error: "Failed to delete reward", details: String(error) },
      { status: 500 }
    );
  }
}
