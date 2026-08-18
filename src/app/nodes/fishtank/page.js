import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import GraphCard from "@/components/GraphCard";

export default function Fishtank(){
    // mock data --> i will make this data come from the database
    const tempData = [
    {time: "12:00", temp: 25 },
    {time: "12:30", temp: 25.3 },
    {time: "13:00", temp: 28.9 },
    {time: "13:30", temp: 26 },
    {time: "14:00", temp: 10 },
    {time: "14:30", temp: 25}
    ];

    const tdsData = [
    {time: "12:00", temp: 320 },
    {time: "12:30", temp: 342.6 },
    {time: "13:00", temp: 300.1 },
    {time: "13:30", temp: 210},
    {time: "14:00", temp: 150 },
    {time: "14:30", temp: 54},
    ];
    return (
    <>
        <Navbar selected_node="fishtank"/>
        <main>
            <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
                <StatCard Title="Temperature" Value="num C" Description="DS18B20"/>
                <StatCard Title="TDS" Value="num ppm" Description="SEN0244"/>
                <StatCard Title="Pump" Value="ON/OFF" Description="12V motor"/>
                <StatCard Title="feeder" Value="ON/OFF" Description="automatic feeder"/>
            </div>
        
        <GraphCard Data={tempData} Title="Temperature" Units="ºC"/>
        <GraphCard Data={tdsData} Title="TDS" Units="PPM"/>
        </main>

    </> 
    );
}