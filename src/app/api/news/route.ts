import { NextResponse } from 'next/server';
import { db } from '@/db';
import { news } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';

export async function GET() {
  try {
    console.log('🔍 API: Fetching news from database...');
    console.log('📊 DATABASE_URL exists:', !!process.env.DATABASE_URL);
    
    if (!process.env.DATABASE_URL) {
      console.warn('⚠️ DATABASE_URL not configured, returning empty array');
      return NextResponse.json([]);
    }
    
    const allNews = await db
      .select()
      .from(news)
      .orderBy(desc(news.createdAt));

    console.log('✅ API: News fetched from DB:', allNews.length, 'items');

    // Transformar los nombres de columnas de snake_case a camelCase para el frontend
    const transformedNews = allNews.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image,
      category: item.category,
      content: item.content,
      duration: item.duration,
      featured: item.featured,
      created_at: item.createdAt.toISOString(),
      author_id: item.authorId,
    }));

    return NextResponse.json(transformedNews);
  } catch (error) {
    console.error('❌ API Error fetching news:', error);
    console.error('Error details:', error instanceof Error ? error.message : error);
    
    // Return empty array instead of error to use fallback data
    console.warn('⚠️ Returning empty array, frontend will use fallback data');
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  try {
    console.log('📝 API: Creating news...');
    
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    const body = await request.json();
    const { title, description, image, category, content, duration, featured } = body;

    const [newNews] = await db
      .insert(news)
      .values({
        title,
        description,
        image,
        category,
        content,
        duration: duration || '5 min',
        featured: featured || false,
      })
      .returning();

    console.log('✅ API: News created:', newNews.id);

    return NextResponse.json({
      id: newNews.id,
      title: newNews.title,
      description: newNews.description,
      image: newNews.image,
      category: newNews.category,
      content: newNews.content,
      duration: newNews.duration,
      featured: newNews.featured,
      created_at: newNews.createdAt.toISOString(),
      author_id: newNews.authorId,
    });
  } catch (error) {
    console.error('❌ API Error creating news:', error);
    return NextResponse.json(
      { error: 'Failed to create news', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    console.log('✏️ API: Updating news...');
    
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    const body = await request.json();
    const { id, title, description, image, category, content, duration, featured } = body;

    const [updatedNews] = await db
      .update(news)
      .set({
        title,
        description,
        image,
        category,
        content,
        duration,
        featured,
      })
      .where(eq(news.id, id))
      .returning();

    console.log('✅ API: News updated:', updatedNews.id);

    return NextResponse.json({
      id: updatedNews.id,
      title: updatedNews.title,
      description: updatedNews.description,
      image: updatedNews.image,
      category: updatedNews.category,
      content: updatedNews.content,
      duration: updatedNews.duration,
      featured: updatedNews.featured,
      created_at: updatedNews.createdAt.toISOString(),
      author_id: updatedNews.authorId,
    });
  } catch (error) {
    console.error('❌ API Error updating news:', error);
    return NextResponse.json(
      { error: 'Failed to update news', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    console.log('🗑️ API: Deleting news...');
    
    if (!process.env.DATABASE_URL) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'News ID is required' }, { status: 400 });
    }

    await db.delete(news).where(eq(news.id, id));

    console.log('✅ API: News deleted:', id);

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('❌ API Error deleting news:', error);
    return NextResponse.json(
      { error: 'Failed to delete news', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
