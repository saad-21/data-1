import { NextResponse } from 'next/server';

export async function GET() {
  // Retourne une liste vide pour que le build passe
  return NextResponse.json([]);
}

