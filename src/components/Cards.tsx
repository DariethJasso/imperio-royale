import { ChevronRight, Heart } from "lucide-react";
import Link from "next/link";

export default function Cards() {

    const mazos = [
        {
            type:"Ciclo rapido",
            elixir:3.5,
            title:"EvoMortar Cart HeroGobs Bait",
            createdBy:"Hush",
            cards:[
                { name: "Skelly Barrel", image: "https://www.deckshop.pro/img/card_evo/SkellyBarrel.png" },
                { name: "Gobs", image: "https://www.deckshop.pro/img/card_hero/Gobs.png" },
                { name: "Mortar", image: "https://www.deckshop.pro/img/card_evo/Mortar.png" },
                { name: "Cannon Cart", image: "https://www.deckshop.pro/img/c/CannonCart.png" },
                { name: "Fireball", image: "https://www.deckshop.pro/img/c/Fireball.png" },
                { name: "Minions", image: "https://www.deckshop.pro/img/c/Minions.png" },
                { name: "Rascals", image: "https://www.deckshop.pro/img/c/Rascals.png" },
                { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/c/BarbBarrel.png" }
            ],
            likes:100
        },
        {
            type:"Ciclo rapido",
            elixir:3.8,
            title:"RHogs EvoRR FM Zappies",
            createdBy:"Maxiato",
            cards:[
                { name: "Goblin Cage", image: "https://www.deckshop.pro/img/card_evo/GoblinCage.png" },
                { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/card_hero/BarbBarrel.png" },
                { name: "Royal Recruits", image: "https://www.deckshop.pro/img/card_evo/RoyalRecruits.png" },
                { name: "Royal Hogs", image: "https://www.deckshop.pro/img/c/RoyalHogs.png" },
                { name: "Flying Machine", image: "https://www.deckshop.pro/img/c/FlyingMachine.png" },
                { name: "Zappies", image: "https://www.deckshop.pro/img/c/Zappies.png" },
                { name: "Arrows", image: "https://www.deckshop.pro/img/c/Arrows.png" },
                { name: "Electro Spirit", image: "https://www.deckshop.pro/img/c/ElectroSpirit.png" }
            ],
            likes:100
        },
        {
            type:"Ciclo rapido",
            elixir:3.9,
            title:"GS Evo Ram HeroWiz MW",
            createdBy:"",
            cards:[
                { name: "Ram", image: "https://www.deckshop.pro/img/card_evo/Ram.png" },
                { name: "Wizard", image: "https://www.deckshop.pro/img/card_hero/Wiz.png" },
                { name: "Ghost", image: "https://www.deckshop.pro/img/card_evo/Ghost.png" },
                { name: "Giant Skeleton", image: "https://www.deckshop.pro/img/c/GiantSkelly.png" },
                { name: "Mother Witch", image: "https://www.deckshop.pro/img/c/MotherWitch.png" },
                { name: "Vines", image: "https://www.deckshop.pro/img/c/Vines.png" },
                { name: "Zappies", image: "https://www.deckshop.pro/img/c/Zappies.png" },
                { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/c/BarbBarrel.png" }
            ],
            likes:100
        }
    ]
    return (
        <div className="bg-blue-950/20 mx-auto px-16 py-16">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h2 className="text-sm sm:text-base font-bold text-blue-400">SINERGÍA Y VICTORIAS</h2>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">MAZOS POPULARES</h2>
                </div>
                <Link href="/mazos" className="text-blue-400 hover:underline flex items-center gap-1 text-sm sm:text-base">
                Ver todos los mazos <ChevronRight />
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mazos.map((mazo, index) => (
                    <div key={index} className="bg-blue-950/20 rounded-lg">
                        <div className="p-5">
                            <div className="flex justify-between items-center">
                            {/* <div className="bg-blue-900 border border-blue-400 rounded-lg p-2 text-xs font-bold">
                                {mazo.type}
                            </div> */}
                            <div className="bg-violet-950 border border-violet-400 rounded-lg p-2 flex items-center gap-2 text-xs font-bold">
                                <img src="https://clashroyale.wiki/wp-content/uploads/2016/03/Elixir.png" alt="elixir" className="w-3 h-3" />
                                {mazo.elixir} elixir
                            </div>
                        </div>
                        <h2 className="text-white text-md font-bold mt-4 truncate">{mazo.title}</h2>
                        <p className="text-gray-400 text-sm">Creado por: <span className="text-white font-bold">{mazo.createdBy}</span></p>
                        <div className="grid grid-cols-4 gap-1 mt-4 justify-items-center">
                            {mazo.cards.map((card, index) => (
                                <div key={index} className="relative flex items-center gap-2">
                                    <img src={card.image} alt={card.name} className="w-14" />
                                    {/* <p className="text-white text-xs absolute -bottom-4 left-0 right-0 text-center font-bold">{card.name}</p> */}
                                </div>
                            ))}
                        </div>
                        </div>
                        <div className="w-full h-px bg-blue-900 my-2"></div>
                        <div className="flex justify-between items-center">
                            <div className="p-5 w-full flex justify-between items-center gap-4">
                                {/* <span className="flex items-center gap-2 text-sm font-bold"><Heart className="w-4 h-4" /> {mazo.likes}</span> */}
                                <div></div>
                                <Link href="/mazos" className="text-blue-400 hover:underline flex items-center gap-1 text-xs">
                                VER GUIA DE USO <ChevronRight className="w-3 h-3" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}