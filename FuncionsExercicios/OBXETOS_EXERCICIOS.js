const exercicio = {
  $1:{
    enunciado:"Selecciona a táboa ‘customers’ onde o ‘City’ conteña ‘on’ e ‘as’",
    sentencia:"select * from customers where (City like '%on%') or (City like '%as%')",
    datos:[],
    funcion: (err, filas) => {
          if (err) {
              throw err;
          }
          console.log(filas)
      }
  },
  $2:{
    enunciado:"Selecciona a táboa ‘invoices’ onde lle deberás aplicar o campo ‘Total’ un aumento de precio dun 10%",
      sentencia:"select Total * ? + Total as 'Resultado_10%' from invoices",
      datos:[0.1],
      funcion:(err, filas) => {
        if (err) {
            throw err;
        }
        console.log(filas)
    }
  },
  $3:{
      enunciado:"Saca nunha tabla os valores dos artistas ou grupo cos albums asociados",
      sentencia:{
        sin_join:"select artists.Name as 'Artista', albums.Title as 'Titulo' from artists,albums where artists.ArtistId = albums.ArtistId ",
        con_join:"select artists.Name as 'Artista', albums.Title as 'Titulo' from artists inner join albums on artists.ArtistId = albums.ArtistId"
      },
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $3_1:{
      enunciado:"Saca nunha tabla os valores dos artistas ou grupo cos albums asociados limítaos a 5",
      sentencia:{
        sin_join:"select artists.Name as 'Artista', albums.Title as 'Titulo' from artists,albums where artists.ArtistId = albums.ArtistId limit 5",
        con_join:"select artists.Name as 'Artista', albums.Title as 'Titulo' from artists inner join albums on artists.ArtistId = albums.ArtistId limit 5"
      },
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $4:{
      enunciado:"Dime nunha táboa o título da canción, o autor e playlist a que pertence // tracks --> playlist_track,playlist_track --> playlist LIMITADO A 5 POR MOTIVOS DE TEMPO",
      sentencia:{
        sin_join:"select tracks.Composer as 'Autor_ou_Grupo',tracks.Name as 'titulo', playlists.Name as 'Playlist a que pertence' from tracks,playlist_track,playlists where tracks.TrackId = playlist_track.TrackId and playlist_track.PlaylistId = playlists.PlaylistId limit 5",
        con_join:"select tracks.Composer as 'Autor_ou_Grupo',tracks.Name as 'titulo', playlists.Name as 'Playlist a que pertence' from tracks inner join playlist_track on tracks.TrackId = playlist_track.TrackId inner join playlists on playlist_track.PlaylistId = playlists.PlaylistId limit 5"},
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $5:{
    enunciado:"Cáles son os ‘id’s’ das facturas dos clientes de Londres // BillingCity cidade",
    sentencia:{
      sin_join:"select InvoiceId from invoices where BillingCity = 'London'",
      },
    datos:[],
    funcion: (err, filas) => {
          if (err) {
              throw err;
          }
          console.log(filas)
      }
  },
  $6:{
    enunciado:"Cómo relacionarías as tablas seguintes? customers ,invoices, invoice_items, playlist_track, tracks",
    sentencia:{
      sin_join:"select * from customers cu,invoices i,invoice_items ii,playlist_track pt,playlists p where cu.CustomerId = i.CustomerId and i.InvoiceId = ii.InvoiceId and ii.TrackId = pt.TrackId and pt.PlaylistId = p.PlaylistId group by pt.TrackId limit 20",
        con_join:
            "select * from customers cu inner join invoices i on cu.CustomerId = i.CustomerId inner join invoice_items ii on i.InvoiceId = ii.InvoiceId inner join playlist_track pt on ii.TrackId = pt.TrackId inner join playlists p on pt.PlaylistId = p.PlaylistId group by pt.TrackId limit 20"
      },
    datos:[],
    funcion: (err, filas) => {
          if (err) {
              throw err;
          }
          console.log(filas)
      }
  },
  $7:{
          enunciado:"Cál é a suma das facturas do cliente de londres?. Para isto deberás usar a función sum",
          sentencia:{
              sin_join:"select customers.FirstName,sum(invoices.Total) as 'Total_factura' from invoices,customers where invoices.CustomerId = customers.CustomerId and customers.City = 'London' group by invoices.CustomerId;",
              con_join:"select customers.FirstName,sum(invoices.Total) as 'Total_factura' from invoices inner join customers on invoices.CustomerId = customers.CustomerId and customers.City = 'London' group by invoices.CustomerId;"
          },
          datos:[],
          funcion: (err, filas) => {
                if (err) {
                    throw err;
                }
                console.log(filas)
            }
        },
  $8:{
        enunciado:"Obtén o número de albums, para isto deberás usar a función ‘count’",
        sentencia:"select distinct count() as 'numAlbums' from albums",
        datos:[],
        funcion: (err, filas) => {
              if (err) {
                  throw err;
              }
              console.log(filas)
          }
      },
  $9:{
          enunciado:"Obtén o número de clientes por países de la tabla clientes, ordéao por países",
          sentencia:"select Country as 'Pais',count() as 'numClientes' from customers group by Country order by Country",
          datos:[],
          funcion: (err, filas) => {
                if (err) {
                    throw err;
                }
                console.log(filas)
            }
        },
  $10:{
      enunciado:"Dime os países que teñan máis de 3 clientes, ordéaos de maneira ascendente e descendente. Utliza a cláusula ‘HAVING’.",
      sentencia:"select Country as 'Pais',count() as 'numClientes' from customers group by Country having numClientes > ? order by Country",
      datos:[3],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $11:{
      enunciado:"Tipo de media (campo MediaTypeId,Name da tabla ‘media_types’) de la lista de cancións para AC/DC",
      sentencia:"select tracks.Composer as 'Grupo',tracks.Name as 'Cancion', media_types.Name as 'Media' from media_types,tracks where media_types.MediaTypeId = tracks.MediaTypeId and tracks.Composer = 'AC/DC'",
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $12:{
      enunciado:"Quén é o cliente coa máxima factura?",
      sentencia:{
          sin_join:"select distinct customers.FirstName as 'Cliente',max(invoices.Total) as 'maxFactura' from invoices,customers where customers.CustomerId = invoices.CustomerId",
          con_join:"select distinct customers.FirstName as 'Cliente',max(invoices.Total) as 'maxFactura' from invoices inner join customers on customers.CustomerId = invoices.CustomerId"
      },
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $13:{
      enunciado:"Quén é o cliente coa máxima factura?",
      sentencia:{
          sin_join:"select customers.FirstName as 'Cliente',sum(invoices.Total) as 'Total_Facturas' from invoices,customers where invoices.CustomerId = customers.CustomerId group by customers.CustomerId order by Cliente",
          con_join:"select customers.FirstName as 'Cliente',sum(invoices.Total) as 'Total_Facturas' from invoices inner join customers on invoices.CustomerId = customers.CustomerId group by customers.CustomerId order by Cliente"
      },
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  $14:{
      enunciado:"En qué cidades viven os empregados e cantos viven nesas cidades?",
      sentencia:"select City as 'Cidade',count() as 'numEmpregados' from employees group by City",
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
  /*$15:{
      enunciado:"Quénes son os artistas que teñen albums?, ordéaos por albums.",
      sentencia:{
          sin_join:"select distinct customers.FirstName as 'Cliente',max(invoices.Total) as 'maxFactura' from invoices,customers where customers.CustomerId = invoices.CustomerId",
          con_join:"select artists.name as 'Artistas', count(albums.AlbumId) as 'Num albums' from artists inner join albums on artists.ArtistId = albums.ArtistId group by artists.ArtistId order by Num albums desc"
      },
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
  }*/
  $16:{
      enunciado:"Media das facturas por cliente. Agrúpaos polo id do cliente.Nesta ocasión deberás usar a función ‘avg’",
      sentencia:"select CustomerId as 'idCliente',avg(Total) as 'mediaFacturaCleinte' from invoices group by CustomerId",
      datos:[],
      funcion: (err, filas) => {
            if (err) {
                throw err;
            }
            console.log(filas)
        }
    },
}

module.exports = {
  exercicio
}