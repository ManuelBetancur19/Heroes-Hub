import type { Heroe } from "./tipos";

export const filtrarHeroes = (heroes: Heroe[], texto: string): Heroe[] => {
    const textoNormalizado = texto.trim().toLocaleLowerCase();

    return heroes.filter(heroe =>
        heroe.nombre.trim().toLocaleLowerCase().includes(textoNormalizado)
    );
};