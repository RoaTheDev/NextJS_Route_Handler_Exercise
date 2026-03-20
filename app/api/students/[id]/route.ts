import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {ApiRes, StudentRequest, StudentType} from "@/types/studentType";

type StudentParams = {
    params: Promise<{ id: string }>
}


export const GET = async (_: NextRequest, {params}: StudentParams) => {

    const {id} = await params;


    const student = await prisma.student.findFirst({
        where: {
            id: Number(id)
        }
    })
    if (!student) {
        return new NextResponse<ApiRes<StudentType>>(JSON.stringify({
            message: "fail",
            status: 404,
            payload: null
        }), {status: 404})
    }
    const res: ApiRes<StudentType> = {
        message: "success",
        status: 200,
        payload: {...student, joinedDate: student.joinedDate.toISOString()}
    }

    return new NextResponse<ApiRes<StudentType>>(JSON.stringify(res), {status: 200})
}

export const PUT = async (req: NextRequest, {params}: StudentParams) => {

    const {id} = await params;
    const {name, class: className, email, gender}: StudentRequest = await req.json();

    const student = await prisma.student.update({
        data: {
            name: name ? name : undefined,
            class: className ? className : undefined,
            email: email ? email : undefined,
            gender: gender ? gender : undefined
        },
        where: {
            id: Number(id)
        }
    });
    if (!student) {
        new NextResponse<ApiRes<StudentType>>(JSON.stringify({
            message: "fail",
            status: 404,
            payload: null
        }), {status: 404})
    }
    const res: ApiRes<StudentType> = {
        message: "success",
        status: 200,
        payload: {...student, joinedDate: student.joinedDate.toISOString()}
    }
    return new NextResponse<StudentType>(JSON.stringify(res), {status: 200})

}