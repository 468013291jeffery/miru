# CHAPTER 1｜Una invitación de boda y un desconocido
⟦GOAL|Decide si aceptas otro viernes|Decide si aceptas otro viernes⟧
⟦DONE|flag|friday_c01_seen|Descubre el hecho clave|Narración：El estudio de su tarjeta te recuerda el anuncio de las obras del hospital.⟧
⟦DONE|say|Expresar la intención de aceptar una invitación para el viernes e intercambiar datos de contacto personales o rechazar o posponer las invitaciones personales|Responde a su invitación|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Vestuario del hospital
⟦BG|friday_c01s01|Vestuario del hospital⟧
⟦TIME|19:10⟧
Narración：Tu turno ha terminado y has hecho el relevo de pacientes, pero sigues con los zapatos que llevas puestos todo el día.
Narración：Aparece una invitación de boda digital en tu teléfono. En la portada están tu exmarido y su nueva pareja.
Narración：Su mensaje personal dice: Espero que tú también encuentres tu felicidad.
Narración：El bocadillo que compraste al mediodía sigue intacto en la taquilla.
Narración：Fuera se encienden los letreros de los restaurantes. Por una vez, no tienes que cubrir otro turno.
Narración：Tu ex lleva el reloj que le ayudaste a elegir. La fotografía se hizo en una casa que nunca has visitado.
⟦FREE⟧


# SCENE｜Restaurante del barrio
⟦BG|friday_c01s02|Restaurante del barrio⟧
⟦TIME|20:00⟧
Narración：Acabas de sentarte en la última mesa libre junto a la ventana cuando el camarero mira inquieto hacia la entrada.
Daniel：“Es mi reserva. Pero por favor, quédate. Puedo cenar en la barra.”
Narración：El hombre lleva un jersey azul marino, algunas canas en las sienes y un cuaderno de arquitectura bajo el brazo.
Narración：El camarero encuentra otra silla. El desconocido pregunta si puede acompañarte, sin ponerte en un compromiso.
Daniel：“Esta noche solo quiero comer algo caliente y descansar de ser útil. ¿Y tú?”
Narración：No pregunta por qué estás sola ni intenta leer la invitación en tu teléfono.
Daniel：“Si prefieres cenar tranquila, se me da muy bien estar callado. Probablemente sea el único servicio que un arquitecto no te cobrará.”
⟦FREE⟧


# SCENE｜Entrada del restaurante
⟦BG|friday_c01s03|Entrada del restaurante⟧
⟦TIME|21:35⟧
Narración：Ha dejado de llover y el letrero del restaurante se refleja en la acera mojada.
Daniel：“Vengo todos los viernes. Dentro de ocho semanas quizá ya no esté en esta ciudad.”
Narración：Saca de su cuaderno una tarjeta con el nombre de su estudio.
Daniel：“Si te ha gustado esta noche, podríamos volver a vernos la semana que viene. Sin compromiso.”
Narración：Deja la tarjeta en la mesita de la puerta en vez de ponértela en la mano.
Narración：En el reverso ha anotado el horario del viernes, sin reservar nada a tu nombre.
Narración：El estudio que figura al pie coincide con el que has visto en el anuncio del nuevo edificio del hospital.
⟦SET|friday_c01_seen⟧


# CHOICE｜¿Te gustaría volver a ver a Daniel?
#### A｜Aceptar una invitación para el viernes e intercambiar datos de contacto personales
Narración：Se establece contacto personal. Toda nueva invitación requerirá confirmación mutua.
⟦OPT|A|set:friday_c01_A⟧
#### B｜Rechazar o posponer las invitaciones personales
Narración：Solo queda disponible la información pública de la exposición, sin acuerdo de contacto personal.
⟦OPT|B|set:friday_c01_B⟧
#·
Narración：El estudio de su tarjeta te recuerda el anuncio de las obras del hospital.

# CHAPTER 2｜Así que sabes quién soy
⟦GOAL|Descubre qué significa su relación anterior|Descubre qué significa su relación anterior⟧
⟦DONE|flag|friday_c02_seen|Descubre el hecho clave|Narración：Elise también figura en el anuncio público de la asociación para el proyecto de Chicago.⟧
⟦DONE|say|Expresar la intención de mantener la comunicación laboral por vías formales y permitir encuentros personales o suspender el contacto personal y comunicarse solo por canales formales|Fija límites de contacto|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Panel informativo del hospital
⟦BG|friday_c02s01|Panel informativo del hospital⟧
⟦TIME|08:30⟧
⟦IF|friday_c01_A⟧
Narración：Habéis intercambiado los datos de contacto, pero ninguno ha prometido otro encuentro.
⟦ELSE⟧
Narración：No aceptaste una invitación personal. La exposición pública de hoy no requiere contactar a Daniel.
⟦/IF⟧
Narración：El lunes por la mañana, las imágenes del nuevo edificio del hospital se suceden en la pantalla de la entrada.
Narración：El diseño lleva la firma de Daniel Hayes Architects.
Narración：Recuerdas haber enviado hace tres semanas observaciones sobre un problema en el recorrido de traslado posoperatorio.
Narración：La pantalla muestra el plano revisado. El pasillo que criticaste ha cambiado considerablemente.
Narración：Un anuncio público indica el horario de un encuentro con el arquitecto.
Narración：El nombre de la pantalla le da a tu desconocido una identidad bastante inoportuna.
⟦FREE⟧


# SCENE｜Exposición de arquitectura
⟦BG|friday_c02s02|Exposición de arquitectura⟧
⟦TIME|18:50⟧
Narración：Daniel responde a los visitantes junto a una maqueta de casi dos metros.
Daniel：“Tus observaciones sobre el recorrido posoperatorio fueron realmente útiles.”
Narración：Coloca sobre la mesa los planos públicos de antes y después de la revisión.
Daniel：“Había leído tus comentarios firmados. Pero antes del viernes nunca te había visto en persona.”
Narración：Al fondo, los voluntarios empiezan a retirar carteles. La maqueta sigue iluminada.
Daniel：“Tus observaciones pertenecen al proceso formal. La cena es otra cosa.”
Daniel：“El viernes pensaba en lo que habías pedido de cenar. El lunes leía tus críticas a mi diseño. Sinceramente, lo segundo fue más difícil de olvidar.”
⟦FREE⟧


# SCENE｜Cafetería de la librería
⟦BG|friday_c02s03|Cafetería de la librería⟧
⟦TIME|19:40⟧
Narración：Dos tazas de café descansan junto a los estantes cuando llega un correo de trabajo al teléfono de Daniel.
Narración：Gira la pantalla hacia sí, la consulta y deja sobre la mesa un dossier público.
Daniel：“Aún no he decidido lo de la asociación en Chicago. Tengo ocho semanas para darles una respuesta.”
Narración：En la portada figuran dos nombres: Daniel Hayes y Elise Warren.
Daniel：“Es mi socia. Y mi antigua prometida.”
Narración：Hace una pausa tras decir antigua prometida. Alguien pasa con un cochecito por la ventana y cambia la música de la cafetería.
Narración：No aparta la mirada; te da tiempo para asimilar su respuesta inesperada.
⟦SET|friday_c02_seen⟧


# CHOICE｜¿Cómo separarás los comentarios profesionales del contacto personal?
#### A｜Mantener la comunicación laboral por vías formales y permitir encuentros personales
Narración：Los comentarios profesionales permanecen en el sistema formal; los encuentros de los viernes exigen un acuerdo aparte.
⟦OPT|A|set:friday_c02_A⟧
#### B｜Suspender el contacto personal y comunicarse solo por canales formales
Narración：No se hacen nuevas invitaciones privadas. Los eventos públicos y la comunicación formal siguen disponibles.
⟦OPT|B|set:friday_c02_B⟧
#·
Narración：Elise también figura en el anuncio público de la asociación para el proyecto de Chicago.

# CHAPTER 3｜Ocho viernes
⟦GOAL|Afronta el plazo de los ocho viernes|Afronta el plazo de los ocho viernes⟧
⟦DONE|flag|friday_c03_seen|Descubre el hecho clave|Narración：El acuerdo exige vender el estudio local.⟧
⟦DONE|say|Expresar la intención de aceptar citas durante un plazo limitado que pueda renegociarse o rechazar una relación con cuenta atrás y mantener la amistad|Define el acuerdo|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Taller comunitario de cocina del viernes
⟦BG|friday_c03s01|Taller comunitario de cocina del viernes⟧
⟦IF|friday_c02_A⟧
Narración：Los comentarios del proyecto siguen por vías formales y las invitaciones personales aún requieren acuerdo.
⟦ELSE⟧
Narración：La relación personal está en pausa. Asistir a una clase pública no reactiva las citas.
⟦/IF⟧
Narración：En la cocina comunitaria, Daniel contempla una sartén quemada, con el delantal salpicado de salsa de tomate.
Daniel：“Puedo diseñar un edificio de doce plantas, pero por lo visto no sé manejar dos sartenes a la vez.”
Narración：Deja el plato que salió bien en la mesa común y se ríe algo avergonzado.
Narración：El instructor toca la campana de fin de clase y reparte dos recetas a los participantes.
Daniel：“No se lo cuentes a nadie, pero lo único que hice bien hoy fue elegir la misma clase que tú.”
Daniel：“Probé un poquito de lo tuyo a escondidas. Si hay otra vez, ¿te plantearías salvar mi cena?”
⟦FREE⟧


# SCENE｜Paseo junto al río
⟦BG|friday_c03s02|Paseo junto al río⟧
⟦IF|friday_c01_A⟧
Narración：La invitación a la clase llegó al contacto que intercambiasteis. Asistir sigue siendo decisión tuya.
⟦ELSE⟧
Narración：La clase es una actividad pública de la exposición, sin invitación personal ni mensaje no autorizado.
⟦/IF⟧
Narración：Una ráfaga levanta la hoja de la receta. Él extiende la mano para sujetar una esquina.
Daniel：“Estuve a punto de casarme hace cinco años. Elise era mi prometida y sigue siendo mi socia.”
Narración：Mira las luces al otro lado del agua y tarda en continuar.
Daniel：“Curiosamente, desde que nos separamos trabajamos mejor juntos.”
Narración：Su pulgar frota la unión del vaso de papel al mencionar la boda, aunque su voz suena muy tranquila.
⟦FREE⟧


# SCENE｜Entrada del estudio
⟦BG|friday_c03s03|Entrada del estudio⟧
Narración：Se enciende la luz con sensor de movimiento cuando Daniel recibe un acuerdo de Elise.
Daniel：“Chicago quiere una respuesta dentro de ocho semanas. De ahí salen mis ocho viernes.”
Narración：Te muestra el calendario que puede compartir, sin revelar datos empresariales confidenciales.
Narración：Ocho semanas deja de ser un comentario casual. El documento indica una fecha concreta.
Narración：La venta del estudio local figura como requisito.
⟦SET|friday_c03_seen⟧


# CHOICE｜¿Con qué tipo de relación te sentirías cómoda?
#### A｜Aceptar citas durante un plazo limitado que pueda renegociarse
Narración：Ambos aceptan que puede haber invitaciones durante ese plazo, aunque cualquiera puede rechazar un encuentro concreto.
⟦OPT|A|set:friday_c03_A⟧
#### B｜Rechazar una relación con cuenta atrás y mantener la amistad
Narración：No se establece una cuenta atrás romántica. Siguen siendo posibles las actividades públicas o una amistad normal.
⟦OPT|B|set:friday_c03_B⟧
#·
Narración：El acuerdo exige vender el estudio local.


# CHAPTER 4｜Ella conoce una faceta suya que tú no conoces
⟦GOAL|Decide si puedes aceptar su pasado sin resolver|Decide si puedes aceptar su pasado sin resolver⟧
⟦DONE|flag|friday_c04_seen|Descubre el hecho clave|Narración：Elise dice que Chicago cuenta con la carta de intenciones que ya firmó.⟧
⟦DONE|say|Expresar la intención de preguntar por su relación anterior y los límites actuales o alejarse temporalmente y pedirle que resuelva primero su asociación empresarial|Aclara su pasado|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Exposición de diseño
⟦BG|friday_c04s01|Exposición de diseño⟧
⟦IF|friday_c03_A⟧
Narración：Se permiten invitaciones durante el plazo limitado, pero cualquiera puede rechazar un encuentro.
⟦ELSE⟧
Narración：No hay cuenta atrás romántica. Siguen siendo posibles los eventos públicos y la amistad.
⟦/IF⟧
Narración：Se exhibe una preciosa maqueta de una casa de dos plantas. Elise está a su lado.
Elise：“Él dibujó las ventanas de arriba. Yo rediseñé la cocina. En aquel entonces pensábamos vivir allí.”
Narración：Gira la maqueta a medias y deja ver dos pares de iniciales diminutas.
Narración：La mano de Daniel se detiene en la etiqueta. No explica lo del compromiso.
Narración：La cama doble y la terraza aún reflejan sus planes compartidos. Puedes ver el matrimonio que nunca llegaron a vivir.
⟦FREE⟧


# SCENE｜Cafetería pública
⟦BG|friday_c04s02|Cafetería pública⟧
Narración：Elise despliega la propuesta de venta del estudio.
Elise：“No puedes firmar una carta de intenciones y esperar que todos aguarden mientras cambias de opinión.”
Daniel：“Estoy comparando opciones. No niego lo que acordamos.”
Narración：Su café se ha enfriado y los documentos siguen abiertos por la línea de firma.
Elise：“Siempre dejas para el final lo más difícil de decir, Daniel. Lo hacías entonces y lo haces ahora.”
⟦FREE⟧


# SCENE｜Calle
⟦BG|friday_c04s03|Calle⟧
Narración：Daniel sostiene un paraguas cerrado mientras estáis en la acera.
Daniel：“Elegí nuestra futura casa sin preguntarle dónde quería vivir.”
Narración：Baja la mirada y esboza una sonrisa sin humor.
Narración：Un mensaje de Elise le recuerda que la firma de Chicago ha reservado el puesto basándose en su carta de intenciones firmada.
Daniel：“No quiero que tengas que adivinar qué lugar ocupas en un pasado que aún no he resuelto.”
Daniel：“Me gusta estar contigo porque no tengo que fingir que lo tengo todo claro.”
⟦SET|friday_c04_seen⟧


# CHOICE｜¿Qué necesitas antes de seguir adelante?
#### A｜Preguntar por su relación anterior y los límites actuales
Narración：Daniel acepta aclarar la diferencia entre su antiguo compromiso y la asociación empresarial.
⟦OPT|A|set:friday_c04_A⟧
#### B｜Alejarse temporalmente y pedirle que resuelva primero su asociación empresarial
Narración：Se suspende el contacto privado. Los socios resuelven por sí mismos los asuntos pendientes del negocio.
⟦OPT|B|set:friday_c04_B⟧
#·
Narración：Elise dice que Chicago cuenta con la carta de intenciones que ya firmó.


# CHAPTER 5｜Todavía no te ha prometido un futuro
⟦GOAL|Decide si quieres esperar su respuesta|Decide si quieres esperar su respuesta⟧
⟦DONE|flag|friday_c05_seen|Descubre el hecho clave|Narración：La fecha propuesta de mudanza cae justo después del octavo viernes.⟧
⟦DONE|say|Expresar la intención de continuar las citas, pero pedirle transparencia sobre sus planes futuros o rechazar una mayor intimidad hasta que sus planes estén claros|Decide si esperas|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Mercado del viernes
⟦BG|friday_c05s01|Mercado del viernes⟧
⟦IF|friday_c04_A⟧
Narración：Daniel ha aceptado explicar los límites entre su antiguo compromiso y la asociación empresarial.
⟦ELSE⟧
Narración：El contacto privado está en pausa mientras los socios resuelven sus asuntos pendientes.
⟦/IF⟧
Narración：Las naranjas se amontonan en el mercado del viernes. Daniel sostiene dos tarjetas con recetas.
Daniel：“Hoy no seguimos mi plan. Puedes elegir el menú, o podemos no comprar nada.”
Narración：Una florista mueve el último ramo de lisianthus bajo el toldo.
Narración：Daniel deja la cesta y espera a ver si te apetece seguir mirando.
Daniel：“Seguramente estás acostumbrada al olor a desinfectante. Aquí nada de eso hoy. Solo pan un poco quemado.”
⟦FREE⟧


# SCENE｜Terraza comunitaria del edificio
⟦BG|friday_c05s02|Terraza comunitaria del edificio⟧
Narración：El viento ha torcido unas macetas de romero.
Narración：Daniel saca una bufanda de una bolsa de papel. La dejaste en un asiento público la última vez.
Daniel：“Vivo arriba. Si algún día quieres ver cómo vivo, podemos hacerlo en otra ocasión. Si no, no pasa nada.”
Narración：Vuelve a engancharse las llaves al cinturón y permanece fuera de la entrada común.
Narración：Ha doblado la bufanda con cuidado, sin deshacer el pequeño nudo torcido que le habías hecho.
Narración：Sus llaves tintinean. No te las entrega, lo que casi te hace preguntarte a quién pertenecieron antes.
⟦FREE⟧


# SCENE｜Vestíbulo del edificio
⟦BG|friday_c05s03|Vestíbulo del edificio⟧
Narración：Un mensajero pide a Daniel que firme la recepción de un sobre rígido.
Narración：Rompe el sello y deja ver parte de una propuesta de alquiler en Chicago.
Daniel：“No la he firmado. Es otra posibilidad.”
Narración：La fecha coincide exactamente con el octavo viernes del que hablasteis en el restaurante.
Narración：El alquiler empieza justo después de ese octavo viernes.
⟦SET|friday_c05_seen⟧


# CHOICE｜¿Cómo te sientes ante la posibilidad de acercaros más?
#### A｜Continuar las citas, pero pedirle transparencia sobre sus planes futuros
Narración：Las invitaciones siguen siendo posibles. Daniel promete avisar de cualquier cambio que afecte a vuestros planes.
⟦OPT|A|set:friday_c05_A⟧
#### B｜Rechazar una mayor intimidad hasta que sus planes estén claros
Narración：Se suspenden las nuevas invitaciones privadas. La decisión del alquiler sigue siendo responsabilidad suya.
⟦OPT|B|set:friday_c05_B⟧
#·
Narración：La fecha propuesta de mudanza cae justo después del octavo viernes.


# CHAPTER 6｜No soy tu paciente
⟦GOAL|Dile lo que realmente necesitas|Dile lo que realmente necesitas⟧
⟦DONE|flag|friday_c06_seen|Descubre el hecho clave|Narración：El proyecto del hospital sufre recortes y la propuesta original podría cancelarse.⟧
⟦DONE|say|Expresar la intención de explicar cómo deseas que te apoye y permitirle adaptarse o suspender las citas habituales y observar si cambia su conducta|Explica tus necesidades|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Cafetería del hospital
⟦BG|friday_c06s01|Cafetería del hospital⟧
⟦IF|friday_c05_A⟧
Narración：Las invitaciones siguen siendo posibles y Daniel ha prometido comunicar los cambios de agenda que afecten a vuestros planes.
⟦ELSE⟧
Narración：Se suspenden las nuevas invitaciones privadas. No eres responsable de la decisión del alquiler.
⟦/IF⟧
Narración：Las bandejas siguen en las mesas cuando el jefe de departamento trae un aviso sobre el nuevo centro.
Jefe de departamento：“Necesitamos comentarios clínicos sobre el recorrido posoperatorio. Puedes presentarlos por escrito.”
Narración：Varios compañeros empiezan a hablar del arquitecto por su nombre.
Narración：Fuera se aleja una ambulancia. La reunión está prevista dentro de tres días.
Narración：El reloj de pared marca las siete. Alguien habla del fin de semana y tu teléfono ya se ha encendido tres veces.
⟦FREE⟧


# SCENE｜Estudio de arquitectura
⟦BG|friday_c06s02|Estudio de arquitectura⟧
Narración：Tras oír tu horario, Daniel abre el calendario del teléfono.
Daniel：“Deberías descansar el viernes. Pensaba reservar un sitio fuera de la ciudad.”
Narración：Se detiene con el dedo suspendido sobre la página de reservas.
Daniel：“Espera. ¿Otra vez estoy decidiendo por alguien?”
Daniel：“Parece que se me da muy bien convertir la preocupación en una agenda. No tienes que vivir según la mía.”
⟦FREE⟧


# SCENE｜Esquina de la calle
⟦BG|friday_c06s03|Esquina de la calle⟧
Narración：Un quiosco está cerrando cuando él cierra la reserva sin enviarla.
Daniel：“Cuando me pongo nervioso, intento organizarlo todo.”
Narración：No vuelve a mencionar el viaje. Se guarda el teléfono en el bolsillo.
Narración：Una marca de eliminación en el aviso público tapa el espacio que dedicó toda una tarde a explicarte.
Narración：Se actualiza el anuncio público del hospital: se ha recortado el presupuesto y el diseño original podría cancelarse.
⟦SET|friday_c06_seen⟧


# CHOICE｜¿Cómo quieres que te cuide?
#### A｜Explicar cómo deseas que te apoye y permitirle adaptarse
Narración：Daniel cancela el viaje no confirmado y te consultará antes de hacer otro plan.
⟦OPT|A|set:friday_c06_A⟧
#### B｜Suspender las citas habituales y observar si cambia su conducta
Narración：Las citas de los viernes quedan en pausa. Solo se mantiene el contacto necesario o acordado.
⟦OPT|B|set:friday_c06_B⟧
#·
Narración：El proyecto del hospital sufre recortes y la propuesta original podría cancelarse.


# CHAPTER 7｜No podemos fingir que no importa
⟦GOAL|Evita que el romance comprometa tu criterio|Evita que el romance comprometa tu criterio⟧
⟦DONE|flag|friday_c07_seen|Descubre el hecho clave|Narración：Los socios piden a Daniel que se retire del proyecto local.⟧
⟦DONE|say|Expresar la intención de revelar la información pertinente sobre la relación y apartarte de la evaluación directa o suspender el contacto personal y continuar con los comentarios clínicos independientes|Separa trabajo y amor|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Presentación pública del proyecto del hospital
⟦BG|friday_c07s01|Presentación pública del proyecto del hospital⟧
⟦IF|friday_c06_A⟧
Narración：Daniel ha cancelado el viaje no confirmado y te consultará antes de hacer planes.
⟦ELSE⟧
Narración：Las citas habituales de los viernes están suspendidas; el contacto se limita a lo necesario o acordado.
⟦/IF⟧
Narración：El corredor de traslado posoperatorio está resaltado en rojo en la maqueta.
Responsable de proyecto：“Se revisará la propuesta modificada a la luz de los recortes. Todos los comentarios quedarán registrados.”
Narración：Daniel está sentado con el equipo de diseño y no inicia una conversación personal contigo.
Narración：Alguien propone eliminar una sala de espera. Varios profesionales sanitarios levantan la mano.
Narración：El pasillo del hospital que tan bien conoces se ha convertido en unas líneas sobre un plano. Daniel sabe que quizá estés en total desacuerdo.
⟦FREE⟧


# SCENE｜Sala de consulta independiente
⟦BG|friday_c07s02|Sala de consulta independiente⟧
⟦IF|friday_c02_A⟧
Narración：El personal comprueba primero si alguna relación personal requiere recusación. Las observaciones clínicas siguen siendo bienvenidas.
⟦ELSE⟧
Narración：Los registros indican que el contacto personal se suspendió. Los comentarios clínicos se gestionan de forma independiente.
⟦/IF⟧
Narración：Una empleada proporciona formularios separados para conflictos de intereses y observaciones clínicas.
Personal：“Puedes presentar tu opinión profesional sin revelar detalles irrelevantes de tu vida privada.”
Narración：Explica las opciones para apartarte de la evaluación directa.
Narración：El registro electrónico documenta el procedimiento sin otorgar puntos adicionales a ningún diseño.
Narración：Solo rompe el silencio el roce de las hojas. La conversación privada de anoche no te da ningún privilegio al cruzar esta puerta.
⟦FREE⟧


# SCENE｜Orilla del río
⟦BG|friday_c07s03|Orilla del río⟧
Narración：El banco está mojado. Daniel está junto al paseo leyendo un mensaje de su estudio.
Daniel：“No tienes que cambiar lo que consideras correcto por mi trabajo.”
Narración：Apaga la pantalla, pero tiene los hombros visiblemente tensos.
Daniel：“Me gustas. Querer que te pongas de mi parte en una reunión es otra cosa, y debe seguir siéndolo.”
Narración：Sus socios le piden que deje de dirigir el proyecto local.
⟦SET|friday_c07_seen⟧


# CHOICE｜¿Cómo afrontarás el conflicto profesional?
#### A｜Revelar la información pertinente sobre la relación y apartarte de la evaluación directa
Narración：Se registra la declaración necesaria y personal independiente asume la evaluación directa.
⟦OPT|A|set:friday_c07_A⟧
#### B｜Suspender el contacto personal y continuar con los comentarios clínicos independientes
Narración：Se suspende el contacto personal. Las observaciones clínicas siguen por vías formales.
⟦OPT|B|set:friday_c07_B⟧
#·
Narración：Los socios piden a Daniel que se retire del proyecto local.


# CHAPTER 8｜El viernes que no apareció
⟦GOAL|Decide cómo responder a su ausencia|Decide cómo responder a su ausencia⟧
⟦DONE|flag|friday_c08_seen|Descubre el hecho clave|Narración：Sus bienes personales garantizan la deuda.⟧
⟦DONE|say|Expresar la intención de pedir sinceridad y un nuevo compromiso, permitiendo recuperar la confianza o cancelar las citas habituales, pero permitir una explicación|Responde a su ausencia|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Restaurante
⟦BG|friday_c08s01|Restaurante⟧
⟦IF|friday_c07_A⟧
Narración：La declaración del conflicto consta en el expediente y personal independiente gestiona la evaluación directa.
⟦ELSE⟧
Narración：El contacto personal está en pausa, pero las observaciones clínicas siguen por vías formales.
⟦/IF⟧
Narración：Un camarero retira el segundo cubierto de la mesa reservada.
Narración：Daniel no llega a la hora acordada ni al evento público. Solo hay un aviso de cancelación.
Narración：El aviso no da explicaciones, ni siquiera propone otra fecha.
Narración：Se apagan una a una las luces de la entrada. El cajero empieza a contar la recaudación.
Narración：El camarero pasa por tercera vez junto a la ventana y por fin retira el vaso de agua intacto.
⟦FREE⟧


# SCENE｜Sala de exposiciones pública
⟦BG|friday_c08s02|Sala de exposiciones pública⟧
Narración：Elise está desmontando uno de los paneles del estudio.
Elise：“Está resolviendo una renovación de crédito, no saliendo conmigo. No tienes por qué darle vueltas a eso.”
Narración：Guarda sus documentos en el bolso sin divulgar información bancaria privada.
Elise：“Si está dispuesto a contarte lo que pasa de verdad, deja que lo haga él mismo.”
Elise：“Es extraordinariamente bueno haciendo creer a todos que las cosas van bien. He pasado demasiadas noches esperando por eso.”
⟦FREE⟧


# SCENE｜Esquina de la calle, al día siguiente
⟦BG|friday_c08s03|Esquina de la calle, al día siguiente⟧
Narración：Un pliegue del puño de la camisa de Daniel se ha quedado sin planchar.
Daniel：“Cancelé nuestros planes sin explicarte por qué me escondía.”
Narración：Admite que el estudio tiene dificultades económicas. No te pide perdón ni dinero.
Daniel：“Mis propios bienes forman parte de la garantía del préstamo bancario.”
Daniel：“Prefiero que me veas derrumbarme a dejarte otra vez mirando una silla vacía hasta que cierren.”
Daniel：“Ayer pasé dos veces por delante del restaurante y no entré. Ojalá no hubiera sido tan cobarde.”
⟦SET|friday_c08_seen⟧


# CHOICE｜¿Qué necesitarías para volver a confiar en él?
#### A｜Pedir sinceridad y un nuevo compromiso, permitiendo recuperar la confianza
Narración：Acordáis que las futuras cancelaciones exigirán una explicación a tiempo y que la confianza se recuperará con hechos.
⟦OPT|A|set:friday_c08_A⟧
#### B｜Cancelar las citas habituales, pero permitir una explicación
Narración：Se cancelan las citas habituales. Solo queda una oportunidad de dar explicaciones acordada por ambos.
⟦OPT|B|set:friday_c08_B⟧
#·
Narración：Sus bienes personales garantizan la deuda.


# CHAPTER 9｜Por fin lo ves sin su habitual aplomo
⟦GOAL|Conoce su vulnerabilidad y elige el siguiente paso|Conoce su vulnerabilidad y elige el siguiente paso⟧
⟦DONE|flag|friday_c09_seen|Descubre el hecho clave|Narración：Elise trae los documentos formales para vender el estudio.⟧
⟦DONE|say|Expresar la intención de comentar opciones prácticas juntos, manteniendo la independencia personal o dejar claro que su carrera es responsabilidad suya y reducir el contacto|Decide si participas|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Estudio
⟦BG|friday_c09s01|Estudio⟧
⟦IF|friday_c08_A⟧
Narración：Habéis acordado explicar las cancelaciones a tiempo y reconstruir la confianza con hechos.
⟦ELSE⟧
Narración：Las citas habituales están canceladas. Solo queda una oportunidad acordada para explicarse.
⟦/IF⟧
Narración：Las etiquetas de liquidación cubren el taller que antes estaba lleno de maquetas.
Daniel：“Quizá tengamos que vender esa máquina de corte. También debo organizar la salida de varios empleados.”
Narración：Comparte los planes de personal que está autorizado a comentar, respetando su intimidad.
Narración：Junto a la ventana hay una maqueta sin desmontar, fechada hace cinco años.
Narración：Una esquina de la pequeña maqueta está torcida. A su lado hay una tarjeta navideña dibujada por el hijo de un empleado.
⟦FREE⟧


# SCENE｜Cafetería
⟦BG|friday_c09s02|Cafetería⟧
Narración：Dos opciones profesionales cubren la mesa. Coloca encima el puesto de Chicago.
Daniel：“Si lo acepto, al menos no me preocuparé por las nóminas del mes que viene.”
Narración：Se frota la frente y admite que ha presentado la decisión como algo más fácil de lo que era.
Daniel：“Temía que dejaras de ver al hombre que lo tiene todo bajo control.”
Daniel：“Te echo de menos. No quiero tener valor para verte solo cuando traigo buenas noticias.”
Daniel：“Intenté escribirte una explicación elegante y la borré siete veces. Quizá al final solo necesitabas la verdad.”
⟦FREE⟧


# SCENE｜Parque
⟦BG|friday_c09s03|Parque⟧
Narración：Unos niños persiguen palomas cerca del banco.
Daniel：“Puedes limitarte a escuchar. No tienes que resolver esto y desde luego no tienes que gastar dinero en mí.”
Narración：Vuelve a guardar en su sobre una hoja con sus gastos personales.
Narración：Alguien vuela una cometa. Él observa el hilo tenso y deja por fin de disimular lo cansado que está.
Narración：Elise le comunica que los documentos formales de venta han llegado al estudio.
⟦SET|friday_c09_seen⟧


# CHOICE｜¿Hasta qué punto quieres participar en su decisión?
#### A｜Comentar opciones prácticas juntos, manteniendo la independencia personal
Narración：Daniel registra alternativas profesionales independientes. Tú no asumes obligaciones económicas.
⟦OPT|A|set:friday_c09_A⟧
#### B｜Dejar claro que su carrera es responsabilidad suya y reducir el contacto
Narración：Disminuye el contacto personal. Él gestiona de forma independiente su carrera y sus deudas.
⟦OPT|B|set:friday_c09_B⟧
#·
Narración：Elise trae los documentos formales para vender el estudio.


# CHAPTER 10｜No me conviertas en tu motivo para quedarte
⟦GOAL|Deja que asuma la decisión de quedarse o marcharse|Deja que asuma la decisión de quedarse o marcharse⟧
⟦DONE|flag|friday_c10_seen|Descubre el hecho clave|Narración：El empleador de Chicago rechaza un periodo de prueba remoto.⟧
⟦DONE|say|Expresar la intención de animarle a comparar las tres opciones de forma independiente o aclarar que no respaldarás ninguna opción y dejarle decidir|Respeta su decisión|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de reuniones del estudio
⟦BG|friday_c10s01|Sala de reuniones del estudio⟧
⟦IF|friday_c09_A⟧
Narración：Daniel ha registrado alternativas profesionales independientes. Tú no tienes ninguna obligación económica.
⟦ELSE⟧
Narración：El contacto personal ha disminuido y él gestiona su carrera y sus deudas por su cuenta.
⟦/IF⟧
Narración：Dos planes diferentes para retener o trasladar al personal se extienden sobre la mesa larga.
Elise：“El comprador está dispuesto a conservar a la mayoría de la plantilla. Tu plan de equipo pequeño todavía no tiene contratos.”
Narración：Daniel presenta las previsiones de gastos sin invocar su vida privada.
Narración：La secretaria de la reunión registra ambas propuestas para compararlas.
Narración：Los dos planes indican quién se queda y quién se marcha. Por primera vez, Daniel no ofrece una respuesta inmediata.
⟦FREE⟧


# SCENE｜Calle
⟦BG|friday_c10s02|Calle⟧
Narración：El semáforo tarda una eternidad en cambiar. Daniel aprieta el mango del paraguas plegado.
Daniel：“Por un momento quise decirte que me quedaría por ti.”
Narración：Mira al suelo y vuelve a pensar sus palabras.
Daniel：“Pero si me quedo, necesito saber por qué tomo esa decisión.”
Daniel：“Nunca quiero echarte en cara un «me quedé por ti» en mitad de una discusión.”
⟦FREE⟧


# SCENE｜Terraza comunitaria del edificio
⟦BG|friday_c10s03|Terraza comunitaria del edificio⟧
Narración：Esboza una tercera opción en una nota adhesiva.
Daniel：“Reducir el equipo, aceptar encargos independientes y preguntar por condiciones de trabajo remoto para el otro puesto.”
Narración：No te asigna ni una responsabilidad.
Narración：Aparta la única silla de la terraza. La ciudad que se extiende más allá no ofrece respuestas.
Narración：Aparece una negativa en su teléfono: el empleador de Chicago no acepta un periodo de prueba remoto.
⟦SET|friday_c10_seen⟧


# CHOICE｜¿Cómo responderás a su dilema profesional?
#### A｜Animarle a comparar las tres opciones de forma independiente
Narración：Compara las tres opciones profesionales por su cuenta; tú no eres responsable de la decisión.
⟦OPT|A|set:friday_c10_A⟧
#### B｜Aclarar que no respaldarás ninguna opción y dejarle decidir
Narración：Daniel decide de forma independiente. Tus sentimientos no pueden utilizarse como promesa ni garantía.
⟦OPT|B|set:friday_c10_B⟧
#·
Narración：El empleador de Chicago rechaza un periodo de prueba remoto.


# CHAPTER 11｜La boda de tu exmarido
⟦GOAL|Afronta lo que despierta la boda de tu ex|Afronta lo que despierta la boda de tu ex⟧
⟦DONE|flag|friday_c11_seen|Descubre el hecho clave|Narración：Daniel recibe la fecha límite definitiva del contrato de Chicago.⟧
⟦DONE|say|Expresar la intención de compartir voluntariamente detalles de tu antiguo matrimonio y tus necesidades o mantener tu pasado en privado y describir únicamente tus necesidades actuales|Comparte tus sentimientos|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Cafetería pública del hotel
⟦BG|friday_c11s01|Cafetería pública del hotel⟧
⟦IF|friday_c10_A⟧
Narración：Las tres opciones profesionales se comparan de forma independiente. Tú no eres responsable de la decisión.
⟦ELSE⟧
Narración：Daniel decidirá por sí mismo, sin tomar tus sentimientos por una promesa o garantía.
⟦/IF⟧
Narración：Flores blancas decoran la cafetería pública del hotel. La invitación digital vuelve a iluminarse.
Narración：Tu exmarido se casa hoy. Asistir o no es decisión tuya.
Narración：Invitados vestidos de gala atraviesan el vestíbulo. La cafetería permanece abierta a todos.
Narración：Aparece un mensaje de felicitación en la página pública de la invitación.
Narración：La cuenta atrás de la boda ha llegado a cero. Tú tuviste una página igual.
⟦FREE⟧


# SCENE｜Pasillo público del hotel
⟦BG|friday_c11s02|Pasillo público del hotel⟧
Narración：El pasillo conduce a la salida. Un mensaje de tu ex contiene una sola frase.
Exmarido (mensaje)：“Espero que estés bien. No hace falta que vengas expresamente por lo de hoy.”
Narración：Puedes descartar el recordatorio o guardar el teléfono un rato.
Narración：La música llega desde el salón de baile. La puerta del fondo está abierta.
Narración：Aplausos y brindis de boda familiares se escapan por la puerta. Al otro extremo del pasillo reina el silencio.
⟦FREE⟧


# SCENE｜Esquina de la calle
⟦BG|friday_c11s03|Esquina de la calle⟧
Narración：La florista recoge los cubos cuando Daniel llega al lugar público acordado para veros.
Daniel：“Si quieres hablar del pasado, te escucho. Si no, podemos hablar de hoy.”
Narración：No pregunta si es mejor que tu exmarido.
Daniel：“No quiero competir con un hombre de tus recuerdos. Hoy escucharé lo que te apetezca contarme.”
Narración：Al mismo tiempo, llega a su correo la fecha límite para firmar el contrato de Chicago.
⟦SET|friday_c11_seen⟧


# CHOICE｜¿Cuánto de tu pasado quieres compartir?
#### A｜Compartir voluntariamente detalles de tu antiguo matrimonio y tus necesidades
Narración：Daniel solo conoce la historia personal que decides contarle.
⟦OPT|A|set:friday_c11_A⟧
#### B｜Mantener tu pasado en privado y describir únicamente tus necesidades actuales
Narración：Los detalles del antiguo matrimonio permanecen privados. Solo se conservan las necesidades que has expresado.
⟦OPT|B|set:friday_c11_B⟧
#·
Narración：Daniel recibe la fecha límite definitiva del contrato de Chicago.


# CHAPTER 12｜Ella nunca fue tu rival
⟦GOAL|Escucha la versión de su antigua prometida|Escucha la versión de su antigua prometida⟧
⟦DONE|flag|friday_c12_seen|Descubre el hecho clave|Narración：El plazo de su contrato fuera de la ciudad y tu entrevista de ascenso coinciden el mismo día.⟧
⟦DONE|say|Expresar la intención de aceptar que puede recuperar tu confianza con hechos o mantener las distancias y esperar a que cumpla|Valora recuperar la confianza|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Exposición de arquitectura
⟦BG|friday_c12s01|Exposición de arquitectura⟧
⟦IF|friday_c11_A⟧
Narración：Daniel conoce los hechos de tu antiguo matrimonio que compartiste voluntariamente.
⟦ELSE⟧
Narración：Tu antiguo matrimonio sigue siendo privado y Daniel solo conoce tus necesidades actuales expresadas.
⟦/IF⟧
Narración：La vieja maqueta de la casa lleva una etiqueta para retirarla.
Elise：“Entonces organizaba hasta el último detalle. Pero no quería una vida que otra persona hubiera rellenado por mí.”
Narración：Elise despega su nombre de la tarjeta de exposición y lo guarda en una bolsa.
Elise：“No llegamos a casarnos. Eso no significa que quiera que sea infeliz para siempre.”
Elise：“Recordará todos tus aniversarios. Entonces, yo solo quería que me preguntara si era realmente feliz.”
⟦FREE⟧


# SCENE｜Sala de reuniones pública
⟦BG|friday_c12s02|Sala de reuniones pública⟧
⟦IF|friday_c08_A⟧
Narración：Muestra el registro de explicaciones a tiempo desde la cancelación y reconoce que recuperar la confianza lleva tiempo.
⟦ELSE⟧
Narración：Las citas habituales siguen canceladas. Las explicaciones deben llegar por las vías acordadas.
⟦/IF⟧
Narración：El traspaso de personal y los acuerdos de deuda están escritos en la pizarra de cristal.
Elise：“Resolvamos formalmente lo que queda. No podemos dirigir un negocio como gestionábamos nuestro compromiso.”
Narración：Daniel entrega la lista revisada a quien redacta el acta.
Narración：Ambos confirman sus responsabilidades respectivas en vez de intercambiar promesas personales.
Narración：Quienes antes planearon una boda juntos ahora se sientan a la misma mesa para planear cómo avanzar por separado.
⟦FREE⟧


# SCENE｜Orilla del río
⟦BG|friday_c12s03|Orilla del río⟧
Narración：El viento revuelve el pelo de Daniel.
Daniel：“Antes creía que amar a alguien significaba protegerla de todos los riesgos.”
Narración：Hace una pausa y te mira con sinceridad.
Daniel：“Empiezo a entender que amar a alguien también significa aceptar que sus decisiones pueden ser distintas de las mías.”
Narración：Dos recordatorios aparecen juntos en su teléfono: el plazo de su contrato y tu entrevista de ascenso coinciden el mismo día.
⟦SET|friday_c12_seen⟧


# CHOICE｜¿Cómo quieres que se gane tu confianza?
#### A｜Aceptar que puede recuperar tu confianza con hechos
Narración：Recuperar la confianza depende del cumplimiento, no de las promesas verbales.
⟦OPT|A|set:friday_c12_A⟧
#### B｜Mantener las distancias y esperar a que cumpla
Narración：Se mantiene la distancia personal. Los encuentros futuros requieren tu confirmación.
⟦OPT|B|set:friday_c12_B⟧
#·
Narración：El plazo de su contrato fuera de la ciudad y tu entrevista de ascenso coinciden el mismo día.


# CHAPTER 13｜Ninguno de los dos puede permitirse perder
⟦GOAL|Elige un camino que respete tu carrera y sentimientos|Elige un camino que respete tu carrera y sentimientos⟧
⟦DONE|flag|friday_c13_seen|Descubre el hecho clave|Narración：Ha llegado el octavo viernes.⟧
⟦DONE|say|Expresar la intención de hablar de un plan concreto de relación a distancia o visitas alternas o poner en pausa la relación para que cada cual decida de forma independiente|Decide tus planes|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Auditorio del hospital
⟦BG|friday_c13s01|Auditorio del hospital⟧
⟦IF|friday_c12_A⟧
Narración：La confianza depende de hechos demostrados, no solo de promesas.
⟦ELSE⟧
Narración：Se mantiene la distancia personal. Nuevos encuentros requieren tu confirmación.
⟦/IF⟧
Narración：La pantalla muestra los requisitos para dirigir el nuevo centro.
Jefe de departamento：“Este puesto exige más tiempo, pero ofrece mayor control sobre tu horario.”
Narración：Un compañero deja los materiales de la entrevista en una silla vacía.
Narración：Tienes tu propia oportunidad profesional. No necesitas esperar las noticias de otra persona.
Narración：El nuevo cargo aparece en la pantalla grande. La fecha de tu entrevista cae en la última casilla de aquella cuenta atrás.
⟦FREE⟧


# SCENE｜Cafetería de la estación
⟦BG|friday_c13s02|Cafetería de la estación⟧
⟦IF|friday_c07_A⟧
Narración：La recusación está registrada y la discusión del ascenso es independiente del equipo de diseño.
⟦ELSE⟧
Narración：Los registros clínicos siguen por canales independientes. El contacto personal no se reanuda por defecto.
⟦/IF⟧
Narración：Daniel coloca por separado en la mesa el contrato de otra ciudad y el presupuesto del proyecto local.
Daniel：“Estas opciones tienen ingresos y riesgos muy distintos. Sigo haciendo números.”
Narración：Escribe el plazo de su decisión personal en una nota adhesiva.
Daniel：“No tienes que cambiar tu entrevista por mi contrato.”
Daniel：“Si consigues ese puesto, me encantaría ser el primero en enterarme. Pero no esperes primero mis noticias.”
⟦FREE⟧


# SCENE｜Librería
⟦BG|friday_c13s03|Librería⟧
Narración：La librería está a punto de cerrar y un empleado devuelve varias guías de viaje a sus estantes.
Daniel：“Si seguimos viéndonos, ¿cómo te gustaría que funcionara? Y si no, no me debes ninguna explicación.”
Narración：Abre los horarios de ambas ciudades sin reservarte ningún billete.
Narración：En el calendario de la librería, aquel viernes del que tanto hablasteis ya no está lejos. Es hoy.
Narración：La fecha de la pared confirma que ha llegado el octavo viernes.
⟦SET|friday_c13_seen⟧


# CHOICE｜¿Qué clase de futuro contemplarías juntos?
#### A｜Hablar de un plan concreto de relación a distancia o visitas alternas
Narración：Se prepara una propuesta de visitas sin comprar billetes por adelantado.
⟦OPT|A|set:friday_c13_A⟧
#### B｜Poner en pausa la relación para que cada cual decida de forma independiente
Narración：Se aplaza la decisión sobre la relación mientras cada uno cierra sus decisiones profesionales.
⟦OPT|B|set:friday_c13_B⟧
#·
Narración：Ha llegado el octavo viernes.


# CHAPTER 14｜El último viernes
⟦GOAL|Decide cómo pasar el último viernes|Decide cómo pasar el último viernes⟧
⟦DONE|flag|friday_c14_seen|Descubre el hecho clave|Narración：Llega una invitación para un nuevo proyecto local después de que ambos hayáis tomado vuestras decisiones.⟧
⟦DONE|say|Expresar la intención de confirmar el deseo mutuo de seguir intentándolo y acordar un horario de comunicación o hacer de esta noche una despedida o una pausa|Responde a la despedida|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Restaurante
⟦BG|friday_c14s01|Restaurante⟧
⟦IF|friday_c13_A⟧
Narración：La propuesta de visitas está pendiente de confirmación, sin reservas anticipadas.
⟦ELSE⟧
Narración：La relación está en pausa mientras cada uno finaliza sus decisiones profesionales.
⟦/IF⟧
Narración：Es la misma mesa junto a la ventana donde os conocisteis. La carta de temporada ha cambiado una vez desde entonces.
Narración：Daniel deja una hoja donde ha escrito su decisión profesional definitiva.
Daniel：“Esta vez te contaré primero los hechos y luego escucharé lo que quieras hacer.”
Narración：El camarero retira los cubiertos sobrantes sin preguntar si reservaréis para la semana que viene.
Daniel：“En estas ocho semanas, lo que más me asustaba no era marcharme de la ciudad. Era pensar que algún día la palabra viernes solo te traería recuerdos amargos.”
Daniel：“Cuando nos conocimos, ocho semanas me parecían muchísimo tiempo. Ahora no quiero ni que se enfríe este café.”
⟦FREE⟧


# SCENE｜Orilla del río
⟦BG|friday_c14s02|Orilla del río⟧
Narración：Las luces de la ribera se encienden una a una mientras saca sus acuerdos laborales confirmados.
Daniel：“Me quede o me vaya, las consecuencias son mías.”
Narración：Dobla de nuevo el papel y espera a escuchar cómo te sientes.
Narración：Un barco pasa a lo lejos. Ninguno de los dos tiene que alcanzarlo.
Narración：Las luces dispersas sobre el agua no retienen ningún barco. La ciudad parece acostumbrada a las despedidas.
⟦FREE⟧


# SCENE｜Andén del tren
⟦BG|friday_c14s03|Andén del tren⟧
Narración：El panel empieza a mostrar los trenes de la noche. Daniel permanece detrás de la línea de seguridad.
Daniel：“Me da miedo no volver a verte nunca. Pero no te pediré que me impidas marchar.”
Narración：Su teléfono vibra una vez. De momento no mira.
Narración：El panel actualiza el siguiente tren, pero no aprovecha los minutos restantes para exigirte una promesa.
Narración：Llega a su correo una invitación para un nuevo proyecto local, enviada después de vuestra conversación.
⟦SET|friday_c14_seen⟧


# CHOICE｜¿Es un nuevo comienzo o una despedida?
#### A｜Confirmar el deseo mutuo de seguir intentándolo y acordar un horario de comunicación
Narración：Solo entran en vigor las condiciones de contacto de prueba acordadas por ambos.
⟦OPT|A|set:friday_c14_A⟧
#### B｜Hacer de esta noche una despedida o una pausa
Narración：Esta noche marca una separación. El contacto privado futuro requiere un nuevo acuerdo.
⟦OPT|B|set:friday_c14_B⟧
#·
Narración：Llega una invitación para un nuevo proyecto local después de que ambos hayáis tomado vuestras decisiones.


# CHAPTER 15｜Días sin cuenta atrás
⟦GOAL|Comprueba si cumple sus promesas sin un plazo|Comprueba si cumple sus promesas sin un plazo⟧
⟦DONE|flag|friday_c15_seen|Descubre el hecho clave|Narración：Un martes, en vez de un viernes, propone una cita corriente.⟧
⟦DONE|say|Expresar la intención de expresar el deseo de una relación que deje espacio para las vidas de ambos o mantener la amistad o seguir viviendo de forma independiente|Define el contacto cotidiano|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Exposición pública del nuevo edificio del hospital
⟦BG|friday_c15s01|Exposición pública del nuevo edificio del hospital⟧
⟦IF|friday_c14_A⟧
Narración：Solo están vigentes las condiciones de contacto de prueba acordadas por ambos.
⟦ELSE⟧
Narración：Esta noche marcó una pausa; el contacto personal posterior requiere un nuevo acuerdo.
⟦/IF⟧
Narración：El panel público se ha actualizado con el plan definitivo de circulación y el proceso de revisión.
Responsable de proyecto：“Los comentarios clínicos se evaluaron de manera independiente. La nueva versión ya se muestra al público.”
Narración：Alguien retira del panel una foto de la antigua maqueta.
Narración：Tu criterio profesional no ha quedado invalidado por ninguna relación romántica.
Narración：Vuelve a encenderse una pequeña luz en la sala de espera que antes se había eliminado. Tu criterio clínico ha marcado una diferencia propia.
⟦FREE⟧


# SCENE｜Cafetería pública
⟦BG|friday_c15s02|Cafetería pública⟧
⟦IF|friday_c13_A⟧
Narración：El plan de dos ciudades solo incluye fechas posibles. No se han comprado billetes sin confirmar.
⟦ELSE⟧
Narración：Cada decisión profesional está cerrada, sin esperar por defecto que nadie se mude.
⟦/IF⟧
Narración：Daniel trae su nuevo horario y la confirmación de que ha terminado el traspaso.
Daniel：“Prometí no desaparecer cuando las cosas se pusieran difíciles. Estas son las horas a las que realmente puedo comprometerme esta semana.”
Narración：No presenta promesas incumplidas como logros.
Narración：Quedan dos notas adhesivas en blanco sobre la mesa. El próximo encuentro todavía requiere el acuerdo de ambos.
Daniel：“Hoy llegué diez minutos antes. No para comprar tu perdón. Por fin aprendí a no hacer esperar a la gente.”
⟦FREE⟧


# SCENE｜Cocina comunitaria
⟦BG|friday_c15s03|Cocina comunitaria⟧
Narración：Se oye un suave burbujeo en la olla. Apaga el fuego siguiendo las instrucciones.
Daniel：“Al menos esta vez no he quemado la salsa de tomate.”
Narración：Deja un plato en la mesa común para quien quiera probarlo.
Narración：Sube vapor de la olla. Esta vez nadie trata la cena como una tarea que hay que terminar.
Daniel：“Si te apetece, podríamos cenar el martes que viene. No tenemos que esperar al viernes.”
⟦SET|friday_c15_seen⟧


# CHOICE｜¿Qué clase de relación cotidiana deseas?
#### A｜Expresar el deseo de una relación que deje espacio para las vidas de ambos
Narración：La relación puede formar parte de los días normales, pero cada invitación sigue requiriendo confirmación.
⟦OPT|A|set:friday_c15_A⟧
#### B｜Mantener la amistad o seguir viviendo de forma independiente
Narración：La relación romántica no se reanuda por defecto. Solo se mantiene la relación que permites expresamente.
⟦OPT|B|set:friday_c15_B⟧
#·
Narración：Un martes, en vez de un viernes, propone una cita corriente.


# CHAPTER 16｜Todos los días le pertenecen
⟦GOAL|Elige la vida que realmente quieres|Elige la vida que realmente quieres⟧
⟦DONE|flag|friday_c16_seen|Descubre el hecho clave|Narración：El viernes ya no es tu única vía de escape de la vida.⟧
⟦DONE|say|Confirmar el tipo de relación para la siguiente etapa, rechazar el romance o mantener la amistad|Elige tu vida|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Ciudad al amanecer
⟦BG|friday_c16s01|Ciudad al amanecer⟧
⟦IF|friday_c15_A⟧
Narración：La relación puede formar parte de la vida cotidiana, con cada invitación aún sujeta a confirmación.
⟦ELSE⟧
Narración：No se ha reanudado automáticamente la relación romántica. Solo permanece la que has acordado.
⟦/IF⟧
Narración：Los viajeros de la mañana llevan el desayuno desde un carrito de café hacia el metro.
Narración：Aparece tiempo libre en tu calendario personal.
Narración：Tus turnos de hospital y tus planes personales aparecen en pantallas distintas.
Narración：Hoy no necesitas permiso de nadie para decidir qué hacer con tu tiempo libre.
Narración：Una casilla vacía del calendario ya no es tiempo de espera. Es un día entero que puedes usar como quieras.
⟦FREE⟧


# SCENE｜Restaurante conocido
⟦BG|friday_c16s02|Restaurante conocido⟧
Narración：El camarero gira el cartel de reserva de la mesa junto a la ventana para indicar que está libre.
Daniel：“Antes creía que este sitio era mi vía de escape del trabajo. Luego entendí que la vida no debería tener una sola salida.”
Narración：Deja la carta en la mesa sin pedir por ti de antemano.
Narración：El reloj pasa de las siete, como cualquier día laborable.
Daniel：“Si una noche no te apetece ver a nadie, puedes quedártela para ti.”
⟦FREE⟧


# SCENE｜Porche de entrada
⟦BG|friday_c16s03|Porche de entrada⟧
Narración：Una brisa suave cruza el porche. Daniel está al pie de las escaleras.
Daniel：“La próxima vez, si te apetece verme, dime cuándo te viene bien.”
Narración：No amplía automáticamente el acuerdo de ocho semanas.
Narración：Suena la campanilla del restaurante. Más allá quedan incontables noches todavía sin planear.
Narración：La calle de fuera conduce a muchos lugares. El viernes solo es un punto de partida.
⟦SET|friday_c16_seen⟧


# CHOICE｜¿Qué clase de vida quieres ahora?
#### A｜Ambos aceptan seguir saliendo y sus lugares de trabajo son compatibles
Narración：El martes por la noche hay dos recetas nuevas en la cocina compartida. Daniel llega a la hora que ambos acordaron. Después de cenar, el tiempo queda libre. Cada día te pertenece.
⟦OPT|A|set:friday_c16_A⟧
#### B｜Ambos aceptan voluntariamente una relación a distancia y confirman un horario de comunicación
Narración：Llega el tren de Chicago y él sale de la estación con una bolsa de fin de semana. Pueden ajustar juntos la agenda del próximo mes. Los encuentros ya no dependen de una cuenta regresiva.
⟦OPT|B|set:friday_c16_B⟧
#### C｜Ambos desean mantener un contacto limitado mientras se recupera la confianza
Narración：La reserva del restaurante de siempre es solo para un café. Daniel llega puntual y empieza con hechos, no promesas. El próximo encuentro sigue siendo una decisión de ambos.
⟦OPT|C|set:friday_c16_C⟧
#### D｜Rechazar una relación romántica o poner fin al contacto
Narración：Llega otro viernes. Las luces del hospital quedan atrás y la mesa junto a la ventana está disponible para todos. Ninguna cita fija ocupa tu agenda. Puedes cenar sola o comenzar otra vida.
⟦OPT|D|set:friday_c16_D⟧
#·
Narración：El viernes ya no es tu única vía de escape de la vida.
