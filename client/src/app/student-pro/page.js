import StudentHero from "@/components/student-pro/StudentHero";
import StudentPersona from "@/components/student-pro/StudentPersona";
import StudentJourney from "@/components/student-pro/StudentJourney";
import StudentWhy from "@/components/student-pro/StudentWhy";
import StudentCurriculum from "@/components/student-pro/StudentCurriculum";
import StudentTechStack from "@/components/student-pro/StudentTechStack";
import StudentPlacement from "@/components/student-pro/StudentPlacement";
import StudentStories from "@/components/student-pro/StudentStories";
import StudentCertificate from "@/components/student-pro/StudentCertificate";
import StudentFAQ from "@/components/student-pro/StudentFAQ";
import StudentCTA from "@/components/student-pro/StudentCTA";
import StudentBreadcrumb from "@/components/student-pro/StudentBreadcrumb";
export default function StudentProPage() {
    return(
        <main>
            <StudentHero/>
            <StudentBreadcrumb/>
            <StudentPersona/>
            <StudentJourney/>
            <StudentWhy/>
            <StudentCurriculum/>
            <StudentTechStack/>
            <StudentPlacement/>
            <StudentStories/>
            <StudentCertificate/>
            <StudentFAQ/>
            <StudentCTA/>
        </main>    
    );
}