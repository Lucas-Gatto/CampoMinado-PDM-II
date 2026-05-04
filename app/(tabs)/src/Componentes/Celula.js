import React from "react";
import { Pressable,Text } from "react-native";
import Bandeira from "./Bandeira";
import Bomba from "./Bomba";
import Estilos from '../Estilos/Estilo'

export default function Celula({ celula, aoPressionar, aoPressionarLongo }) {
    return (
        <Pressable
            style = {[
                Estilos.celula,
                celula.revelada ? Estilos.celulaRevelada : Estilos.celulaCoberta,
            ]}
            onPress={aoPressionar}
            onLongPress={aoPressionarLongo}
            delayLongPress={200}>
            {celula.bandeira && !celula.revelada && <Bandeira />}
            {celula.revelada && celula.bomba && <Bomba />}
            {celula.revelada && celula.vizinhos > 0 && (
                <Text style={[
                    Estilos.textoCelula,
                    { color: Estilos.coresNumeros[celula.vizinhos]},
                ]}>
                {celula.vizinhos}
                </Text>
            )}
        </Pressable>
    );
}