import {NextRequest, NextResponse} from "next/server";
import {ApiRes, StudentType} from "@/types/studentType";
import {prisma} from "@/lib/prisma";

export const GET = async (req: NextRequest) => {

    const query = req.nextUrl.searchParams;

    const name = query.get("name") ?? undefined;

    const students = await prisma.student.findMany(
        {
            where: {
                name: {
                    contains: name,
                    mode:'insensitive'
                },
            }
        }
    );

    const res: ApiRes<StudentType[]> = {
        message: "success", status: 200, payload: students.map(
            student => ({
                ...student, joinedDate: student.joinedDate.toISOString()
            })
        )
    }

    return new NextResponse<ApiRes<StudentType[]>>(JSON.stringify(res));
}