import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { guides } from '@/db/schema';
import { eq } from 'drizzle-orm';

// GET - Obtener todas las guías
export async function GET() {
  try {
    const allGuides = await db.select().from(guides).orderBy(guides.createdAt);
    return NextResponse.json(allGuides);
  } catch (error) {
    console.error('Error fetching guides:', error);
    return NextResponse.json(
      { error: 'Error al obtener las guías' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva guía
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newGuide = await db.insert(guides).values({
      title: body.title,
      description: body.description,
      image: body.image,
      difficulty: body.difficulty || 'Intermedio',
      keyPoints: JSON.stringify(body.keyPoints || []),
      tips: JSON.stringify(body.tips || []),
      duration: body.duration || '10 min',
      stepsCount: body.stepsCount || 3,
    }).returning();

    return NextResponse.json(newGuide[0], { status: 201 });
  } catch (error) {
    console.error('Error creating guide:', error);
    return NextResponse.json(
      { error: 'Error al crear la guía' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar guía existente
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.id) {
      return NextResponse.json(
        { error: 'ID de guía requerido' },
        { status: 400 }
      );
    }

    const updatedGuide = await db
      .update(guides)
      .set({
        title: body.title,
        description: body.description,
        image: body.image,
        difficulty: body.difficulty,
        keyPoints: JSON.stringify(body.keyPoints),
        tips: JSON.stringify(body.tips),
        duration: body.duration,
        stepsCount: body.stepsCount,
        updatedAt: new Date(),
      })
      .where(eq(guides.id, body.id))
      .returning();

    if (updatedGuide.length === 0) {
      return NextResponse.json(
        { error: 'Guía no encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedGuide[0]);
  } catch (error) {
    console.error('Error updating guide:', error);
    return NextResponse.json(
      { error: 'Error al actualizar la guía' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar guía
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID de guía requerido' },
        { status: 400 }
      );
    }

    const deletedGuide = await db
      .delete(guides)
      .where(eq(guides.id, id))
      .returning();

    if (deletedGuide.length === 0) {
      return NextResponse.json(
        { error: 'Guía no encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting guide:', error);
    return NextResponse.json(
      { error: 'Error al eliminar la guía' },
      { status: 500 }
    );
  }
}
