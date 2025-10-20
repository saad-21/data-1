import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { testimonials } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single record by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const testimonial = await db.select()
        .from(testimonials)
        .where(eq(testimonials.id, parseInt(id)))
        .limit(1);

      if (testimonial.length === 0) {
        return NextResponse.json({ 
          error: 'Testimonial not found',
          code: 'NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(testimonial[0], { status: 200 });
    }

    // List with pagination and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const publishedParam = searchParams.get('published');

    let query = db.select().from(testimonials);

    // Filter by published status
    if (publishedParam !== null) {
      const publishedValue = publishedParam === 'true';
      query = query.where(eq(testimonials.published, publishedValue));
    }

    const results = await query
      .orderBy(desc(testimonials.createdAt))
      .limit(limit)
      .offset(offset);

    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, title, institution, content, rating, published } = body;

    // Validate required fields
    if (!name || name.trim() === '') {
      return NextResponse.json({ 
        error: "Name is required and cannot be empty",
        code: "MISSING_NAME" 
      }, { status: 400 });
    }

    if (!title || title.trim() === '') {
      return NextResponse.json({ 
        error: "Title is required and cannot be empty",
        code: "MISSING_TITLE" 
      }, { status: 400 });
    }

    if (!institution || institution.trim() === '') {
      return NextResponse.json({ 
        error: "Institution is required and cannot be empty",
        code: "MISSING_INSTITUTION" 
      }, { status: 400 });
    }

    if (!content || content.trim() === '') {
      return NextResponse.json({ 
        error: "Content is required and cannot be empty",
        code: "MISSING_CONTENT" 
      }, { status: 400 });
    }

    // Validate rating
    if (rating === undefined || rating === null) {
      return NextResponse.json({ 
        error: "Rating is required",
        code: "MISSING_RATING" 
      }, { status: 400 });
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ 
        error: "Rating must be an integer between 1 and 5",
        code: "INVALID_RATING" 
      }, { status: 400 });
    }

    // Prepare insert data
    const insertData = {
      name: name.trim(),
      title: title.trim(),
      institution: institution.trim(),
      content: content.trim(),
      rating,
      published: published !== undefined ? published : true,
      createdAt: new Date().toISOString(),
    };

    const newTestimonial = await db.insert(testimonials)
      .values(insertData)
      .returning();

    return NextResponse.json(newTestimonial[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const body = await request.json();
    const { name, title, institution, content, rating, published } = body;

    // Check if testimonial exists
    const existing = await db.select()
      .from(testimonials)
      .where(eq(testimonials.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ 
        error: 'Testimonial not found',
        code: 'NOT_FOUND' 
      }, { status: 404 });
    }

    // Validate fields if provided
    if (name !== undefined && (!name || name.trim() === '')) {
      return NextResponse.json({ 
        error: "Name cannot be empty",
        code: "INVALID_NAME" 
      }, { status: 400 });
    }

    if (title !== undefined && (!title || title.trim() === '')) {
      return NextResponse.json({ 
        error: "Title cannot be empty",
        code: "INVALID_TITLE" 
      }, { status: 400 });
    }

    if (institution !== undefined && (!institution || institution.trim() === '')) {
      return NextResponse.json({ 
        error: "Institution cannot be empty",
        code: "INVALID_INSTITUTION" 
      }, { status: 400 });
    }

    if (content !== undefined && (!content || content.trim() === '')) {
      return NextResponse.json({ 
        error: "Content cannot be empty",
        code: "INVALID_CONTENT" 
      }, { status: 400 });
    }

    if (rating !== undefined && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
      return NextResponse.json({ 
        error: "Rating must be an integer between 1 and 5",
        code: "INVALID_RATING" 
      }, { status: 400 });
    }

    // Prepare update data
    const updateData: any = {};
    
    if (name !== undefined) updateData.name = name.trim();
    if (title !== undefined) updateData.title = title.trim();
    if (institution !== undefined) updateData.institution = institution.trim();
    if (content !== undefined) updateData.content = content.trim();
    if (rating !== undefined) updateData.rating = rating;
    if (published !== undefined) updateData.published = published;

    const updated = await db.update(testimonials)
      .set(updateData)
      .where(eq(testimonials.id, parseInt(id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ 
        error: 'Testimonial not found',
        code: 'NOT_FOUND' 
      }, { status: 404 });
    }

    return NextResponse.json(updated[0], { status: 200 });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    // Check if testimonial exists
    const existing = await db.select()
      .from(testimonials)
      .where(eq(testimonials.id, parseInt(id)))
      .limit(1);

    if (existing.length === 0) {
      return NextResponse.json({ 
        error: 'Testimonial not found',
        code: 'NOT_FOUND' 
      }, { status: 404 });
    }

    const deleted = await db.delete(testimonials)
      .where(eq(testimonials.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ 
        error: 'Testimonial not found',
        code: 'NOT_FOUND' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      message: 'Testimonial deleted successfully',
      testimonial: deleted[0]
    }, { status: 200 });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}