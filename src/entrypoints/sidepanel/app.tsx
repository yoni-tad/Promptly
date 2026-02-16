import AddContent from "@/components/AddContent";
import ContentCard from "@/components/ContentCard";
import Head from "@/components/Head";

export default function App() {
    return (
        <div className="flex flex-col min-h-screen gap-4">
            <Head />
            <div className="flex-1 p-4">
                <ContentCard />
            </div>
            <AddContent />
        </div>
    )
}
