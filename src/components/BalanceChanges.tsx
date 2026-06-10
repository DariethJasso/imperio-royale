import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function BalanceChanges() {

    const balanceChanges = [
        {
            image:"https://www.deckshop.pro/img/card_ed/Miner.png",
            cardName:"Miner",
            razonChange:"Puntos de vida",
            porcentajeChange:"+10%",
            description:"El miner aumentó su salud base de 20 a 30 puntos de vida, lo que le permite sobrevivir mejor en combate y resistir más daño inicial.",
        },
        {
            image:"https://www.deckshop.pro/img/card_ed/DartGob.png",
            cardName:"Dart Goblin",
            razonChange:"Daño de ataque",
            porcentajeChange:"+10%",
            description:"El dart goblin ahora hace 10 puntos de daño adicionales, aumentando su capacidad de daño en combate.",
        },
        {
            image:"https://www.deckshop.pro/img/card_ed/Hog.png",
            cardName:"Hog",
            razonChange:"Daño de ataque",
            porcentajeChange:"-10%",
            description:"El hog ahora hace 10 puntos de daño menos, reduciendo su capacidad de daño en combate.",
        },
        {
            image:"https://www.deckshop.pro/img/card_ed/SpiritEmpress.png",
            cardName:"Spirit Empress",
            razonChange:"Daño a torres",
            porcentajeChange:"+10%",
            description:"La spirit empress ahora hace 10 puntos de daño adicionales a las torres, aumentando su capacidad de daño en combate.",
        },
        {
            image:"https://www.deckshop.pro/img/card_ed/Fireball.png",
            cardName:"Fireball",
            razonChange:"Daño a torres",
            porcentajeChange:"+10%",
            description:"La fireball ahora hace 10 puntos de daño adicionales a las torres, aumentando su capacidad de daño en combate.",
        }
    ];

    return (
        <div className="max-w-[1400px] mx-auto px-16 py-16">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-1xl font-bold text-blue-400">META Y ESTABILIZACIÓN</h2>
                    <h2 className="text-3xl font-bold text-white mb-8">CAMBIOS DE BALANCE</h2>
                </div>
                <Link href="/balance-changes" className="text-blue-400 hover:underline flex items-center gap-1">
                Ver todos los cambios <ChevronRight />
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                {balanceChanges.map((change, index) => (
                    <div key={index} className="bg-blue-950/20 rounded-2xl p-4 flex flex-col items-center">
                        <img src={change.image} alt={change.cardName} className="w-20" />
                        <h3 className="text-white font-bold text-lg">{change.cardName}</h3>
                        <p className="text-gray-400 font-bold text-sm">{change.razonChange}</p>
                        <div className="w-full h-px bg-blue-900 my-4"></div>
                        <div className={`${change.porcentajeChange.startsWith("+") ? "text-green-400 bg-green-950/20 border border-green-800" : "text-red-400 bg-red-950/20 border border-red-800"} rounded-full px-2 py-1 mb-2`}>
                            <p className=" font-bold text-sm">{change.porcentajeChange}</p>
                        </div>
                        <p className="text-gray-400 font-bold text-xs">{change.description}</p>
                    </div>
                ))}
            </div>

      </div>
    );
}