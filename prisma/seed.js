import {prisma} from "@/lib/prisma";

export const seed = async () => {
    await prisma.student.createMany({
        data: [
            {
                name: "ROA",
                email: "roa@gmail.com",
                gender: "Male",
                class: "SR",
                status: "ACTIVE",
                phone: "+93520301"
            },
            {
                name: "REM",
                email: "rem@gmail.com",
                gender: "Female",
                class: "SR",
                status: "INACTIVE",
                phone: "+83529101"
            },
            {
                name: "Alice",
                email: "alice@gmail.com",
                gender: "Female",
                class: "PP",
                status: "ACTIVE",
                phone: "+160352031"
            },
            {
                name: "Gwen",
                email: "gwen@gmail.com",
                gender: "Female",
                class: "PVH",
                status: "ACTIVE",
                phone: "+6379352031"
            },
            {
                name: "Arisu",
                email: "arisu@gmail.com",
                gender: "Male",
                class: "PVH",
                status: "ACTIVE",
                phone: "+734935352"
            }
        ]
    });
}

seed().then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
