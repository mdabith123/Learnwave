import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

// GET /api/student/resources
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token)
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const decoded = await verifyToken(token)
    if (!decoded)
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const subject = searchParams.get('subject')
    const semester = searchParams.get('semester')
    const branch = searchParams.get('branch')
    const scheme = searchParams.get('scheme')
    const isModelPaper = searchParams.get('isModelPaper') === 'true'
    const limit = parseInt(searchParams.get('limit') || '10')

    const whereClause: any = {}

    if (subject) whereClause.subject = subject
    if (semester) whereClause.semester = parseInt(semester)
    if (branch && branch !== 'COMMON') {
      whereClause.OR = [
        { branch: branch },
        { branch: 'COMMON' }
      ]
    } else if (branch === 'COMMON') {
      whereClause.branch = 'COMMON'
    }

    if (scheme) whereClause.scheme = scheme
    if (searchParams.has('isModelPaper')) whereClause.is_model_paper = isModelPaper

    const resources = await db.resources.findMany({
      where: whereClause,
      include: {
        users: {
          select: {
            user_profiles: {
              select: {
                first_name: true,
                last_name: true
              }
            }
          }
        }
      },
      orderBy: { created_at: 'desc' },
      take: limit
    })

    const formatted = resources.map(resource => {
      const profile = resource.users?.user_profiles
      const uploaderName = profile
        ? `${profile.first_name} ${profile.last_name}`
        : 'Admin'

      return {
        id: resource.id,
        title: resource.title,
        description: resource.description,
        subject: resource.subject,
        semester: resource.semester,
        type: resource.type,
        fileName: resource.fileName,
        fileUrl: resource.fileUrl,
        fileSize: resource.fileSize,
        scheme: resource.scheme,
        branch: resource.branch,
        moduleNumber: resource.module_number,
        isModelPaper: resource.is_model_paper,
        uploadedBy: uploaderName,
        createdAt: resource.created_at,
        downloadCount: resource.downloadCount
      }
    })

    return NextResponse.json({ success: true, resources: formatted })
  } catch (error) {
    console.error('Error fetching student resources:', error)
    return NextResponse.json({ error: 'Failed to fetch resources' }, { status: 500 })
  }
}
