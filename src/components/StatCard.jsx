export default function StatCard({Title, Value, Description}){
    return(
        <div className="w-full rounded-xl border border-[#1F2A3A] bg-[#111827] p-5">
            <p className="sm:text-sm lg:text-3xl text-gray-400">
                {Title}
            </p>
            <p className="mt-2 sm:text-3xl font-semibold">
                {Value}
            </p>
            <p className="mt-1 sm:text-xs lg:text-sm text-gray-500">
                {Description}
            </p>
        </div>
    );
}