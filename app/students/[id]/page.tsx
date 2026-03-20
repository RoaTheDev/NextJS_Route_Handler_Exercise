import {StudentDetails} from "@/components/StudentDetails";
import {ApiRes, StudentType} from "@/types/studentType";

const StudentDetailsPage = async ({params}: { params: Promise<{ id: string }> }) => {

    const {id} = await params;
    const data: ApiRes<StudentType> = await (await fetch(`http://localhost:3000/api/students/${id}`)).json()

    return (
        <div className="w-full h-screen flex justify-center items-center">
            {data.payload && <StudentDetails student={data.payload}/>}
        </div>
    )
}
export default StudentDetailsPage;