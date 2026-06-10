import { ChevronRight, Heart } from "lucide-react";
import Link from "next/link";

export default function Cards() {

    const mazos = [
        {
            type:"Ciclo rapido",
            elixir:3.5,
            title:"Ciclo rapido",
            createdBy:"Darieth Jasso",
            cards:[
                {name:"Arqueras",image:"https://www.deckshop.pro/img/c/Archers.png"},
                {name:"Gigante",image:"https://www.deckshop.pro/img/c/Giant.png"},
                {name:"Bby Dragon",image:"https://www.deckshop.pro/img/c/BabyD.png"},
                {name:"Caballero",image:"https://www.deckshop.pro/img/c/Knight.png"},
                {name:"Mago F.",image:"https://www.deckshop.pro/img/c/Wiz.png"},
                {name:"Ballesta",image:"https://www.deckshop.pro/img/c/XBow.png"},
                {name:"Bola F",image:"https://www.deckshop.pro/img/c/Fireball.png"},
                {name:"Mago H.",image:"https://www.deckshop.pro/img/c/IceWiz.png"},
            ],
            likes:100
        },
        {
            type:"Ciclo rapido",
            elixir:3.5,
            title:"Ciclo rapido",
            createdBy:"Darieth Jasso",
            cards:[
                {name:"Arqueras",image:"https://www.deckshop.pro/img/c/Archers.png"},
                {name:"Gigante",image:"https://www.deckshop.pro/img/c/Giant.png"},
                {name:"Bby Dragon",image:"https://www.deckshop.pro/img/c/BabyD.png"},
                {name:"Caballero",image:"https://www.deckshop.pro/img/c/Knight.png"},
                {name:"Mago F.",image:"https://www.deckshop.pro/img/c/Wiz.png"},
                {name:"Ballesta",image:"https://www.deckshop.pro/img/c/XBow.png"},
                {name:"Bola F",image:"https://www.deckshop.pro/img/c/Fireball.png"},
                {name:"Mago H.",image:"https://www.deckshop.pro/img/c/IceWiz.png"},
            ],
            likes:100
        },
        {
            type:"Ciclo rapido",
            elixir:3.5,
            title:"Ciclo rapido",
            createdBy:"Darieth Jasso",
            cards:[
                {name:"Arqueras",image:"https://www.deckshop.pro/img/c/Archers.png"},
                {name:"Gigante",image:"https://www.deckshop.pro/img/c/Giant.png"},
                {name:"Bby Dragon",image:"https://www.deckshop.pro/img/c/BabyD.png"},
                {name:"Caballero",image:"https://www.deckshop.pro/img/c/Knight.png"},
                {name:"Mago F.",image:"https://www.deckshop.pro/img/c/Wiz.png"},
                {name:"Ballesta",image:"https://www.deckshop.pro/img/c/XBow.png"},
                {name:"Bola F",image:"https://www.deckshop.pro/img/c/Fireball.png"},
                {name:"Mago H.",image:"https://www.deckshop.pro/img/c/IceWiz.png"},
            ],
            likes:100
        }
    ]
    return (
        <div className="bg-blue-950/20 mx-auto px-16 py-16">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-1xl font-bold text-blue-400">SINERGÍA Y VICTORIAS</h2>
                    <h2 className="text-3xl font-bold text-white mb-8">MAZOS POPULARES</h2>
                </div>
                <Link href="/balance-changes" className="text-blue-400 hover:underline flex items-center gap-1">
                Ver todos los mazos <ChevronRight />
                </Link>
            </div>
            <div className="grid grid-cols-3 gap-4">
                {mazos.map((mazo, index) => (
                    <div key={index} className="bg-blue-950/20 rounded-lg">
                        <div className="p-5">
                            <div className="flex justify-between items-center">
                            <div className="bg-blue-900 border border-blue-400 rounded-lg p-2 text-xs font-bold">
                                {mazo.type}
                            </div>
                            <div className="bg-violet-900 border border-violet-400 rounded-lg p-2 flex items-center gap-2 text-xs font-bold">
                                <img src="https://clashroyale.wiki/wp-content/uploads/2016/03/Elixir.png" alt="elixir" className="w-3 h-3" />
                                {mazo.elixir} elixir
                            </div>
                        </div>
                        <h2 className="text-white text-lg font-bold mt-4">{mazo.title}</h2>
                        <p className="text-gray-400 text-sm">Creado por: <span className="text-white font-bold">{mazo.createdBy}</span></p>
                        <div className="grid grid-cols-4 gap-5 mt-4 justify-items-center">
                            {mazo.cards.map((card, index) => (
                                <div key={index} className="relative flex items-center gap-2">
                                    <img src={card.image} alt={card.name} className="w-18" />
                                    <p className="text-white text-xs absolute -bottom-4 left-0 right-0 text-center font-bold">{card.name}</p>
                                </div>
                            ))}
                        </div>
                        </div>
                        <div className="w-full h-px bg-blue-900 my-2"></div>
                        <div className="flex justify-between items-center">
                            <div className="p-5 w-full flex justify-between items-center gap-4">
                                <span className="flex items-center gap-2 text-sm font-bold"><Heart className="w-4 h-4" /> {mazo.likes}</span>
                                <Link href="/balance-changes" className="text-blue-400 hover:underline flex items-center gap-1 text-xs">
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