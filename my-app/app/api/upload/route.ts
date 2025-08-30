import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file received' },
        { status: 400 }
      );
    }

    // In a production environment, you would want to:
    // 1. Validate the file type and size
    // 2. Sanitize the filename
    // 3. Store the file in a proper storage solution (e.g., S3, Google Cloud Storage)
    // 4. Save file metadata to a database

    // For demo purposes, we'll just save it to the public/uploads directory
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Create a safe filename
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const safeFilename = `${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '')}`;
    
    // In a real app, you'd want to use a proper file storage solution
    const path = join(process.cwd(), 'public', 'uploads', safeFilename);
    await writeFile(path, buffer);
    
    // Return the file path or URL
    return NextResponse.json({
      success: true,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      url: `/uploads/${safeFilename}`,
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { error: 'Error uploading file' },
      { status: 500 }
    );
  }
}
