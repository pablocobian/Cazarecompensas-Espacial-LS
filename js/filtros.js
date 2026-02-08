const app = Vue.createApp({
  data() {
    return {
      titulo: 'Cazarecompensas Espacial',
      nombre: '¿Buscas alguna recompensa? ¡Este es tu lugar, que esperas!',
      subtitulo: 'Filtros en VUE',
      recompensas: [
        { titulo: "Boba Fett", planeta: "Kamino", puntuacion: 9 },
        { titulo: "Atriox", planeta: "Doisac", puntuacion: 8 },
        { titulo: "Liara T'Soni", planeta: "Thessia", puntuacion: 9 },
        { titulo: "Darth Vader", planeta: "Tatooine", puntuacion: 10 }
      ],
      minimo: 0,
      buscar: '',
      seleccionados: [],
      nombreFooter: 'Pablo Cobian',
      mensaje: 'Hoy es: ' + new Date().toLocaleString(),
      bandera: true,
      contador: 0
    }
  },

  computed: {
    mejoresRecompensas() {
      return this.recompensas.filter(
        recompensa => recompensa.puntuacion >= this.minimo
      );
    },

    textoAmenaza() {
      if (this.minimo >= 8) {
        return "Alto";
      } else if (this.minimo >= 5) {
        return "Medio";
      } else {
        return "Bajo";
      }
    },

    claseAmenaza() {
      return {
        colorAmarillo: this.minimo < 5,
        colorVerde: this.minimo >= 5 && this.minimo < 8,
        colorRojo: this.minimo >= 8
      };
    },
    recompensasEncontradas() {
      return this.recompensas.filter(recompensa =>
        recompensa.titulo.toLowerCase().includes(this.buscar.toLowerCase()) ||
        recompensa.planeta.toLowerCase().includes(this.buscar.toLowerCase())
      );
    }
  },

methods:{
  agregarPorRango(){
    for(let i=0; i<this.mejoresRecompensas.length; i++){
      this.seleccionados.push(this.mejoresRecompensas[i])
    }
  },
  agregarPorBusqueda(){
    for(let i=0; i<this.recompensasEncontradas.length; i++){
      this.seleccionados.push(this.recompensasEncontradas[i])
    }
  },
   paraImprimir(){
    localStorage.setItem('recompensaObjetivo', JSON.stringify(this.seleccionados));
    window.location.href='imprimir.html';
  }
}});

app.mount('#app');
