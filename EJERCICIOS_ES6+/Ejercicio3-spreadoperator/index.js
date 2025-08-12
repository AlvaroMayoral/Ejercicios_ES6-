//3.1 Dado el siguiente array, crea una copia usando spread operators.
const pointsList0 = [32, 54, 21, 64, 75, 43]
const pointsList1 = [...pointsList0]
pointsList1.push(22)
console.log(pointsList1)

//3.2 Dado el siguiente objeto, crea una copia usando spread operators.
const toi = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' }
const toi1 = { ...toi }
delete toi1.color
console.log(toi1)

//3.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando spread operatos.
const pointsList = [32, 54, 21, 64, 75, 43]
const pointsList2 = [54, 87, 99, 65, 32]
const pointsList3 = [...pointsList, ...pointsList2]
console.log(pointsList3)

//3.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos con spread operators.
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' }
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk'] }
const fusionObjects = { ...toy, ...toyUpdate }
console.log(fusionObjects)

//3.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2 pero sin editar el array inicial. De nuevo, usando spread operatos.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja']
const [pos0, pos1, , ...resto] = colors
const colorscopy = [pos0, pos1, ...resto]
console.log(colorscopy)
