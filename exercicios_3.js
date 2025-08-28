/**
 * NESTE ARQUIVO
 * EXECUTO AS CONSULTAS A BASE DE DATOS
 * A TRAVÉS DAS INSTRUCCIONS/funcións
 * DE SQLITE (each, all, get ....)
 */

const { db } = require("./FuncionsExercicios/datos.js");
const { exercicio } = require("./FuncionsExercicios/OBXETOS_EXERCICIOS.js")
db.all("select * from invoices where BillingCity = ?",["Berlin"],(err, filas) => {
          if (err) {
              throw err;
          }
          console.log(filas)
      })
//db.all(exercicio.$1.sentencia,exercicio.$1.funcion)
//db.each(exercicio.$1.sentencia,exercicio.$1.funcion)
//db.each(exercicio.$2.sentencia,exercicio.$2.datos,exercicio.$2.funcion)
//db.each(exercicio.$3.sentencia.con_join,exercicio.$3.datos,exercicio.$3.funcion)
//db.each(exercicio.$3_1.sentencia.con_join,exercicio.$3_1.datos,exercicio.$3_1.funcion)
//db.each(exercicio.$4.sentencia.con_join,exercicio.$4.datos,exercicio.$4.funcion)
//db.each(exercicio.$5.sentencia.sin_join,exercicio.$5.datos,exercicio.$5.funcion)
//db.each(exercicio.$6.sentencia.sin_join,exercicio.$6.datos,exercicio.$6.funcion)
//db.each(exercicio.$6.sentencia.con_join,exercicio.$6.datos,exercicio.$6.funcion)
//db.each(exercicio.$7.sentencia.sin_join,exercicio.$7.datos,exercicio.$7.funcion)
//db.each(exercicio.$7.sentencia.con_join,exercicio.$7.datos,exercicio.$7.funcion)
//db.get(exercicio.$8.sentencia,exercicio.$8.datos,exercicio.$8.funcion)
//db.each(exercicio.$8.sentencia,exercicio.$8.datos,exercicio.$8.funcion)
//db.each(exercicio.$9.sentencia,exercicio.$9.datos,exercicio.$9.funcion)
//db.each(exercicio.$10.sentencia,exercicio.$10.datos,exercicio.$10.funcion)
//db.each(exercicio.$11.sentencia,exercicio.$11.datos,exercicio.$11.funcion)
/*
db.get(exercicio.$12.sentencia.sin_join,exercicio.$12.datos,exercicio.$12.funcion)
db.get(exercicio.$12.sentencia.con_join,exercicio.$12.datos,exercicio.$12.funcion)
*/
//db.each(exercicio.$13.sentencia.sin_join,exercicio.$13.datos,exercicio.$13.funcion)
//db.each(exercicio.$13.sentencia.con_join,exercicio.$13.datos,exercicio.$13.funcion)
//db.each(exercicio.$14.sentencia,exercicio.$14.datos,exercicio.$14.funcion)
//db.each(exercicio.$16.sentencia,exercicio.$16.datos,exercicio.$16.funcion)
//db.get(exercicio.$1.sentencia,exercicio.$1.funcion)
//db.get(exercicio.$2.sentencia,exercicio.$2.datos,exercicio.$2.funcion)
//db.each(exercicio.$2.sentencia,exercicio.$2.datos,exercicio.$2.funcion)