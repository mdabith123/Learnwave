import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
    try {
        const token = request.headers.get('authorization')?.replace('Bearer ', '')
        if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const decoded = await verifyToken(token)
        if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const { searchParams } = new URL(request.url)
        const semester = searchParams.get('semester')
        const branch = searchParams.get('branch')
        const scheme = searchParams.get('scheme')

        const whereClause: any = {}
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

        const resources = await db.resources.findMany({
            where: whereClause,
            select: {
                subject: true,
                type: true,
                is_model_paper: true
            }
        })

        const counts: Record<string, { notes: number, model: number, pyq: number, total: number }> = {}

        resources.forEach(res => {
            if (!counts[res.subject]) {
                counts[res.subject] = { notes: 0, model: 0, pyq: 0, total: 0 }
            }

            counts[res.subject].total++

            if (res.is_model_paper) {
                counts[res.subject].model++
            } else if (res.type === 'PYQ') {
                counts[res.subject].pyq++
            } else {
                counts[res.subject].notes++
            }
        })

        return NextResponse.json({ success: true, counts })
    } catch (error) {
        console.error('Error fetching resource counts:', error)
        return NextResponse.json({ error: 'Failed' }, { status: 500 })
    }
}
