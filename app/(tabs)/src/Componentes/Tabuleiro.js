import React from "react";
import { View } from 'react-native'
import Celula from "./Celula";
import Estilos from '../Estilos/Estilo'

export default function Tabuleiro({
    tabuleiro,
    aoPressionar,
    aoPressionarLongo,
}) {
    return(
        <View style={Estilos.tabuleiro}>
            {tabuleiro.map((linha, i) => (
                <View key={i} style={Estilos.linha}>
                    {linha.map((celula, j) => (
                        <Celula
                            key={`${i}-${j}`}
                            celula={celula}
                            aoPressionar={() => aoPressionar(i,j)}
                            aoPressionarLongo={() => aoPressionarLongo(i,j)}
                        />
                    ))}
                </View>
            ))}
        </View>
    );
}