import {ApiRes, StudentType} from "@/types/studentType";
import {StudentCard} from "@/components/StudentCard";

const StudentPage = async () => {

    const data: ApiRes<StudentType[]> = await (await fetch(`http://localhost:3000/api/students`)).json()

    return (

        <div className="flex flex-wrap justify-center ">
            {data.payload && data.payload.map((student) => (
                <div key={student.id}
                     className="w-[30%]">
                    <StudentCard student={student}/>
                </div>
            ))}
        </div>
    )

}
export default StudentPage;