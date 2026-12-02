# CHAPTER 1｜Esta noche quiere recuperar a su ex
⟦GOAL|Decide si participas en el plan de reconciliación de tu amiga|Decide si participas en el plan de reconciliación de tu amiga⟧
⟦DONE|flag|ex_c01_seen|Descubre el hecho clave|Ryan：“El catorce de noviembre del año pasado, ¿Chloe estuvo realmente en tu casa aquella noche?”⟧
⟦DONE|say|Expresar la intención de negarse a ponerlo a prueba o pedirles que hablen directamente o aceptar transmitir su deseo una sola vez, sin fingir una cita ni guardar secretos|Responde a Chloe|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Comedor privado
⟦BG|ex_c01s01|Comedor privado⟧
⟦TIME|19:00⟧
Narración：Chloe ha elegido su restaurante favorito de antes del divorcio y hasta ha pedido el vino que sirvieron en su boda.
Chloe：“Seis meses. Creía que a estas alturas sería feliz, pero creo que todavía lo echo de menos.”
Narración：Pone el teléfono boca abajo. En la pantalla estaba abierto el perfil de Ryan.
Chloe：“Creo que le interesa otra persona. Me conoces mejor que nadie. Ayúdame, solo esta vez.”
Narración：Se oye la voz del gerente del restaurante fuera. Ella levanta la vista de inmediato y se alisa el pelo.
Narración：No es una cena cualquiera con tu mejor amiga. Está claro que ha preparado algo.
Narración：Chloe desliza hacia ti una copa del vino de su boda. Ese gesto familiar adquiere de pronto el peso de algo más que un favor.
⟦FREE⟧


# SCENE｜Barra del restaurante
⟦BG|ex_c01s02|Barra del restaurante⟧
⟦TIME|20:10⟧
Narración：Ryan está cerrando la cuenta de la última mesa. Al levantar la vista y verte, su sonrisa vacila.
Ryan：“¿Te dijo que esta noche solo era una cena?”
Narración：Mira hacia el comedor privado y devuelve un vaso a la barra.
Ryan：“Llevamos seis meses divorciados. Ayer me preguntó si podíamos empezar de nuevo. Le dije que no.”
Narración：Limpia una gota de agua de la encimera, más sereno en sus movimientos que en su voz.
Ryan：“No aceptes nada en mi nombre ni te pongas en una situación incómoda.”
Ryan：“Sabe que odio que la gente decida por otros. ¿Cómo has acabado metida en esto?”
⟦FREE⟧


# SCENE｜Entrada del restaurante
⟦BG|ex_c01s03|Entrada del restaurante⟧
⟦TIME|21:20⟧
Narración：Chloe sale con el abrigo. Ryan la sigue hasta la puerta y los tres quedáis bajo una farola.
Chloe：“Os lleváis tan bien. ¿Podrías preguntarle si le interesa alguien?”
Ryan：“Chloe, no la metas en medio de esto.”
Narración：Su expresión cambia, como si acabara de comprender que su cena tan cuidadosamente preparada no era bienvenida.
Chloe：“Solo quiero saber por qué no quiere volver.”
Narración：La mano de Chloe sigue cerca de tu brazo, pero nada en la expresión de Ryan indica que quiera reconciliarse.
Narración：Ryan la mira a ella y luego a ti, como si por fin hubiera decidido dejar de esquivar una pregunta.
⟦SET|ex_c01_seen⟧


# CHOICE｜¿Ayudarás a Chloe a poner a prueba los sentimientos de Ryan?
#### A｜Negarse a ponerlo a prueba o pedirles que hablen directamente
Narración：Se rechaza expresamente la prueba. Chloe debe decidir si expresa ella misma su deseo de reconciliarse.
⟦OPT|A|set:ex_c01_A⟧
#### B｜Aceptar transmitir su deseo una sola vez, sin fingir una cita ni guardar secretos
Narración：El deseo de reconciliación de Chloe se convierte en la petición de transmitir un mensaje directo, no en una prueba secreta a Ryan.
⟦OPT|B|set:ex_c01_B⟧
#·
Ryan：“El catorce de noviembre del año pasado, ¿Chloe estuvo realmente en tu casa aquella noche?”

# CHAPTER 2｜¿Qué mentira encubrí por ti?
⟦GOAL|Descubre lo que ayudaste a ocultar sin saberlo|Descubre lo que ayudaste a ocultar sin saberlo⟧
⟦DONE|flag|ex_c02_seen|Descubre el hecho clave|Narración：¿Por qué destacaron esa nota en la primera foto para la exposición del aniversario?⟧
⟦DONE|say|Expresar la intención de aclarar los hechos de aquella noche solo con permiso de Chloe, sin avalarla personalmente o retirarse de la disputa matrimonial y pedirles que hablen directamente|Decide si intervienes|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Apartamento de Chloe
⟦BG|ex_c02s01|Apartamento de Chloe⟧
⟦TIME|11:00⟧
⟦IF|ex_c01_A⟧
Narración：Anoche te negaste a poner a prueba a Ryan, pero su pregunta sigue pendiente entre los tres.
⟦ELSE⟧
Narración：Solo aceptaste transmitir un mensaje directo, no fingir una cita. La pregunta de Ryan sigue sin respuesta.
⟦/IF⟧
Narración：Al día siguiente, Chloe aparta unas tazas de café sin recoger y abre un correo del año pasado.
Chloe：“Aquella noche de la que habló, no estaba en tu casa. Fui a la entrevista final para una residencia artística de cerámica.”
Narración：Te muestra la confirmación y el billete de tren que aún conserva de aquella noche.
Chloe：“Temía que volviera a decirme que la oportunidad no merecía salir de la ciudad. Así que mentí.”
Narración：Admite que te utilizó como excusa para pasar la noche fuera sin contártelo nunca.
Narración：Usó tu nombre como coartada. La foto de las dos de hace diez años hace que la mentira duela especialmente.
⟦FREE⟧


# SCENE｜Restaurante por la tarde
⟦BG|ex_c02s02|Restaurante por la tarde⟧
⟦TIME|15:10⟧
Narración：Ha terminado el servicio de almuerzo. Queda media fila de mesas recién limpiadas.
Ryan：“Creía que se preparaba para dejarme. Solo después entendí que quería una vida propia.”
Narración：No justifica su comportamiento anterior ni te pide confirmar nada que Chloe no te haya autorizado a compartir.
Ryan：“Al final firmamos el divorcio. No fue por una sola noche. Fue porque ninguno de los dos quería ser el primero en decir la verdad.”
Narración：Retira un vaso vacío y regresa a la mesa.
Ryan：“No quiero que vuelvas a pagar por nuestros errores.”
Ryan：“Hasta pensé en llamarte para comprobar su historia. Tardé demasiado en darme cuenta de que no había preguntado de verdad a mi propia esposa.”
⟦FREE⟧


# SCENE｜Espacio de trabajo compartido
⟦BG|ex_c02s03|Espacio de trabajo compartido⟧
⟦TIME|17:30⟧
Narración：Llega a tu correo profesional una propuesta para la campaña de aniversario del restaurante.
Narración：Ryan busca una consultora de marca. Puedes aceptar, recomendar a otra persona o rechazar el trabajo.
Narración：Adjunta fotos de los primeros días del restaurante. La primera muestra el tablón de mensajes manuscritos antes de la apertura.
Narración：Al ampliar la imagen aparece una nota amarillenta: Conserva lo que amas de verdad. Tus clientes lo notarán.
Narración：La escribiste sin darle importancia hace años. Tus iniciales siguen debajo.
Narración：La esquina del papel se curva, pero alguien la ha fijado cuidadosamente con otra chincheta transparente.
Ryan (correo)：“Antes de utilizar esta foto, necesitamos permiso de quien escribió la nota.”
⟦SET|ex_c02_seen⟧


# CHOICE｜¿Intervendrás para aclarar la antigua disputa matrimonial?
#### A｜Aclarar los hechos de aquella noche solo con permiso de Chloe, sin avalarla personalmente
Narración：Ambas partes pueden recibir la cronología autorizada. No tienes obligación de determinar las responsabilidades de su matrimonio.
⟦OPT|A|set:ex_c02_A⟧
#### B｜Retirarse de la disputa matrimonial y pedirles que hablen directamente
Narración：Los excónyuges deben aclarar los hechos por sí mismos. Ya no eres su testigo ni su mensajera.
⟦OPT|B|set:ex_c02_B⟧
#·
Narración：¿Por qué destacaron esa nota en la primera foto para la exposición del aniversario?

# CHAPTER 3｜Recuerda cosas que tú has olvidado
⟦GOAL|Afronta los detalles que él recuerda de ti|Afronta los detalles que él recuerda de ti⟧
⟦DONE|flag|ex_c03_seen|Descubre el hecho clave|Narración：Chloe pregunta qué harías si a Ryan le gustara alguien que las dos conocéis.⟧
⟦DONE|say|Expresar la intención de permitir una relación más cercana siempre que no haya citas secretas o mantener una relación estrictamente amistosa o profesional|Define vuestra relación|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Muro de recuerdos del restaurante
⟦BG|ex_c03s01|Muro de recuerdos del restaurante⟧
⟦IF|ex_c02_A⟧
Narración：La aclaración anterior solo abarcó hechos autorizados. Los demás detalles del matrimonio no son responsabilidad tuya.
⟦ELSE⟧
Narración：Ya no medías en su matrimonio. El aniversario es estrictamente un asunto profesional.
⟦/IF⟧
Narración：Una nota curvada sigue clavada en el antiguo tablón.
Ryan：“Entonces escribiste: «Lo que tiene mala pinta no es la comida. Es la cara del dueño».”
Narración：Se ríe a su pesar y endereza la foto del día de la inauguración.
Narración：Fue la semana más difícil de la apertura. Todavía se distingue una fecha descolorida al dorso de la nota.
Ryan：“Estuve a punto de cerrar el local la noche de la inauguración. Tu broma me devolvió a la cocina.”
⟦FREE⟧


# SCENE｜Espacio público para eventos
⟦BG|ex_c03s02|Espacio público para eventos⟧
Narración：Está en marcha una reunión para planear el aniversario. Ryan acerca dos sillas.
Ryan：“Aquel día me ayudaste a encontrar a mis primeros clientes. Nunca lo he olvidado.”
Narración：Gira la maqueta promocional hacia la lista de colaboradores sin tratar aquel favor como una promesa romántica.
Narración：Cerca, algunos clientes habituales ordenan fotos antiguas.
Ryan：“Hasta recuerdo el abrigo que llevabas. Qué raro, ¿verdad? No sé por qué lo recuerdo tan claramente.”
Narración：Los clientes recuerdan los viejos tiempos. Solo él recuerda qué llevaba puesto alguien que no era el centro del evento.
⟦FREE⟧


# SCENE｜Esquina de la calle
⟦BG|ex_c03s03|Esquina de la calle⟧
Narración：Frente a una floristería, Chloe ve salir a Ryan del espacio de eventos todavía sonriendo.
Chloe：“Cuando estaba sometido a más presión, siempre pensé que debía arreglárselas solo.”
Narración：Cambia el ramo de mano y mira hacia el letrero del restaurante.
Narración：Chloe no identifica a la supuesta mujer. Te mira, esperando una respuesta que quizá no quiera oír.
Chloe：“¿Qué harías si la persona que le gusta fuera alguien a quien las dos conocemos?”
⟦SET|ex_c03_seen⟧


# CHOICE｜¿Qué clase de relación quieres tener con Ryan?
#### A｜Permitir una relación más cercana siempre que no haya citas secretas
Narración：Ryan tiene permiso para conocerte mejor, sin ocultar la situación.
⟦OPT|A|set:ex_c03_A⟧
#### B｜Mantener una relación estrictamente amistosa o profesional
Narración：El contacto se limita a la amistad o al trabajo necesario, sin compromiso romántico.
⟦OPT|B|set:ex_c03_B⟧
#·
Narración：Chloe pregunta qué harías si a Ryan le gustara alguien que las dos conocéis.


# CHAPTER 4｜Una pregunta que no puedes responder por ella
⟦GOAL|Responde a una confesión que lo cambia todo|Responde a una confesión que lo cambia todo⟧
⟦DONE|flag|ex_c04_seen|Descubre el hecho clave|Narración：Chloe os invita a ti y a Ryan a la boda de un amigo común.⟧
⟦DONE|say|Expresar la intención de reconocer una posible atracción y acordar contárselo primero a Chloe o rechazar claramente una relación romántica o ponerla en pausa|Responde a su confesión|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Estudio de Chloe
⟦BG|ex_c04s01|Estudio de Chloe⟧
⟦IF|ex_c03_A⟧
Narración：Ryan tiene permiso para conocerte mejor, siempre que no se oculte la situación.
⟦ELSE⟧
Narración：El contacto sigue limitado a la amistad o al trabajo necesario, sin compromiso romántico.
⟦/IF⟧
Narración：Una taza recién salida del horno tiene una grieta fina.
Chloe：“Quiero recuperarlo, pero no quiero recuperar mi vida de antes.”
Narración：Se quita el delantal y deja la invitación a la residencia junto al estante de secado.
Chloe：“Parece que quiero conservarlo todo. Pero nadie quiere quedarse donde estaba.”
Narración：Hay dos tazas sin cocer sobre la mesa. Una se hizo con un molde de los tiempos de su matrimonio.
⟦FREE⟧


# SCENE｜Despacho del restaurante
⟦BG|ex_c04s02|Despacho del restaurante⟧
Narración：Ryan separa el calendario laboral de los documentos con la fecha del divorcio.
Ryan：“Después de separarnos empecé a verte de otra manera. Hasta después del divorcio no quise de verdad acercarme a ti.”
Narración：No utiliza los defectos de su exmujer para explicar sus sentimientos.
Ryan：“Sé lo importante que es ella para ti. Por eso no quiero convertirte en un secreto.”
Ryan：“No quiero disfrazarlo de destino. Ocurrió después del divorcio y asumiré las consecuencias.”
⟦FREE⟧


# SCENE｜Orilla del río
⟦BG|ex_c04s03|Orilla del río⟧
Narración：Ryan mantiene las dos manos en los bolsillos del abrigo junto a la barandilla.
Ryan：“Me gustas. No tienes que responder ahora ni ocultarlo por mí.”
Narración：Mira las luces lejanas del restaurante sin acercarse.
Narración：Aparece en tu teléfono una invitación a la boda de un amigo común. Chloe también está en la lista.
Narración：No hay música detrás de su confesión, solo viento y una invitación que volverá a reuniros a los tres.
Ryan：“Sabía que al decirlo quizá no volvería a verte. Pero no quería seguir fingiendo.”
⟦SET|ex_c04_seen⟧


# CHOICE｜¿Cómo responderás a su confesión?
#### A｜Reconocer una posible atracción y acordar contárselo primero a Chloe
Narración：Solo se establece atracción si la expresas de forma explícita. Sigue pendiente hablar con Chloe.
⟦OPT|A|set:ex_c04_A⟧
#### B｜Rechazar claramente una relación romántica o ponerla en pausa
Narración：Ryan acepta tu negativa o tu petición de tiempo. La confesión no establece una relación.
⟦OPT|B|set:ex_c04_B⟧
#·
Narración：Chloe os invita a ti y a Ryan a la boda de un amigo común.


# CHAPTER 5｜Una invitación de boda para tres
⟦GOAL|Decide qué contarle a tu amiga sobre la boda|Decide qué contarle a tu amiga sobre la boda⟧
⟦DONE|flag|ex_c05_seen|Descubre el hecho clave|Narración：Un mensaje reenviado informa a Chloe de que Ryan te confesó sus sentimientos en privado.⟧
⟦DONE|say|Expresar la intención de explicar sinceramente el contacto actual y los sentimientos sin inventar compromisos o compartir solo hechos confirmados y pedir hablar de los sentimientos más adelante|Decide qué revelar|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Salón de bodas
⟦BG|ex_c05s01|Salón de bodas⟧
⟦IF|ex_c04_A⟧
Narración：La atracción solo se ha reconocido con tu acuerdo explícito. Todavía hay que hablar con Chloe.
⟦ELSE⟧
Narración：Ryan aceptó tu negativa o petición de tiempo. Su confesión no estableció ninguna relación.
⟦/IF⟧
Narración：Los amigos colocan instintivamente juntas las tarjetas de sitio de Ryan y Chloe.
Ryan：“Estamos divorciados. Hoy hemos venido como invitados separados.”
Narración：Un amigo aparta las tarjetas con incomodidad. La banda sigue tocando.
Narración：Chloe aprieta el tallo de la copa, con una sonrisa congelada.
Narración：Los amigos encuadran instintivamente a los excónyuges juntos. El fotógrafo ya ha levantado la cámara.
⟦FREE⟧


# SCENE｜Terraza pública del hotel
⟦BG|ex_c05s02|Terraza pública del hotel⟧
Narración：Los invitados levantan sus cámaras para fotografiar la celebración.
Narración：Ryan está junto a la barandilla, dejando espacio para que pase la gente.
Narración：El fotógrafo pide que todos miren a cámara y se oyen varios disparos.
Narración：Una foto de la zona donde estáis Ryan y tú entra en el álbum compartido de invitados.
Narración：La canción lenta que llega del salón es la que sonó en la boda de Chloe.
Narración：Al empezar el estribillo, Chloe permanece al borde de la pista mientras las parejas giran tras el cristal.
⟦FREE⟧


# SCENE｜Vestíbulo del hotel
⟦BG|ex_c05s03|Vestíbulo del hotel⟧
Narración：Chloe amplía y reduce la fotografía.
Chloe：“¿Hay algo entre vosotros que no me hayáis contado?”
Narración：Deja el teléfono sobre una mesa cercana en lugar de plantártelo delante de la cara.
Narración：El mensaje de su amiga sigue abierto. Tiene blancos los dedos con los que sujeta el teléfono.
Narración：Otra amiga manda un mensaje mencionando que Ryan quiso hablar contigo a solas de sus sentimientos.
⟦SET|ex_c05_seen⟧


# CHOICE｜¿Qué estás preparada para contarle a Chloe?
#### A｜Explicar sinceramente el contacto actual y los sentimientos sin inventar compromisos
Narración：Los hechos que compartes voluntariamente forman una cronología que ambas podéis verificar.
⟦OPT|A|set:ex_c05_A⟧
#### B｜Compartir solo hechos confirmados y pedir hablar de los sentimientos más adelante
Narración：Se conservan los hechos confirmados. Los sentimientos que no hayas compartido siguen siendo privados.
⟦OPT|B|set:ex_c05_B⟧
#·
Narración：Un mensaje reenviado informa a Chloe de que Ryan te confesó sus sentimientos en privado.


# CHAPTER 6｜La primera grieta en diez años de amistad
⟦GOAL|Afronta la primera grieta de una amistad de diez años|Afronta la primera grieta de una amistad de diez años⟧
⟦DONE|flag|ex_c06_seen|Descubre el hecho clave|Narración：El banco del restaurante pide verificar un aval del matrimonio.⟧
⟦DONE|say|Expresar la intención de respetar su necesidad de distancia y dejar de mediar entre ellos o solicitar una conversación en un momento acordado sin exigir una reconciliación inmediata|Respeta sus límites|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Apartamento de Chloe
⟦BG|ex_c06s01|Apartamento de Chloe⟧
⟦IF|ex_c05_A⟧
Narración：Los hechos que compartiste voluntariamente forman una cronología que ambas podéis verificar.
⟦ELSE⟧
Narración：Se han conservado los hechos confirmados; los sentimientos que no revelaste siguen siendo privados.
⟦/IF⟧
Narración：La llave de repuesto que una vez mandaste hacer para Chloe sigue colgada junto a la puerta.
Chloe：“Diez años. Y lo que más miedo me da es descubrir que fui la última en enterarme.”
Narración：Mira la invitación de boda sobre la mesa sin romperla.
Chloe：“Necesito saber qué es real y qué son solo cosas que dice la gente.”
Chloe：“Eres la única persona ante la que nunca tuve que explicarme. Ahora ni siquiera sé si puedo seguir pensando eso.”
Chloe：“¿Sabes qué es lo humillante? No sé si me duele más que él no me quiera o que tú quizá no me lo hayas contado.”
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|ex_c06s02|Restaurante⟧
⟦IF|ex_c04_A⟧
Narración：Chloe sabe que insististe en no ocultar nada. Todavía necesita tiempo para asimilar la confesión de Ryan.
⟦ELSE⟧
Narración：Ryan explica que no recibió ningún compromiso romántico. Su confesión no significa que estuvierais saliendo.
⟦/IF⟧
Narración：Ryan ha aplazado la reunión de planificación del aniversario de hoy.
Ryan：“Fui yo quien se declaró. Ella no tomó esa decisión por mí.”
Narración：Redacta su propia versión para Chloe sin repetir tu respuesta privada.
Narración：El gerente del restaurante traslada la reunión al día siguiente.
Ryan：“Debo afrontar las consecuencias de lo que dije. Tú no deberías tener que explicarle por qué me gusta alguien.”
⟦FREE⟧


# SCENE｜Parque público
⟦BG|ex_c06s03|Parque público⟧
Narración：Junto al banco del parque, Chloe mete la vieja llave en un sobre.
Chloe：“No me escribas todos los días como antes. Necesito tiempo para asimilarlo.”
Narración：Indica cuándo puedes contactar con ella para devolveros vuestras cosas.
Narración：Hay dos hojas de distinto color junto al banco. El paraguas de repuesto que compartíais sigue en el bolso de Chloe.
Narración：El restaurante de Ryan recibe un aviso bancario sobre un aval conjunto.
⟦SET|ex_c06_seen⟧


# CHOICE｜¿Cómo respetarás la petición de espacio de Chloe?
#### A｜Respetar su necesidad de distancia y dejar de mediar entre ellos
Narración：Entra en vigor la pausa de contacto que pidió Chloe. Ya no transmites mensajes entre ellos.
⟦OPT|A|set:ex_c06_A⟧
#### B｜Solicitar una conversación en un momento acordado sin exigir una reconciliación inmediata
Narración：Se solicita hablar. Solo habrá un encuentro si Chloe acepta.
⟦OPT|B|set:ex_c06_B⟧
#·
Narración：El banco del restaurante pide verificar un aval del matrimonio.


# CHAPTER 7｜Ella sigue figurando en su contrato
⟦GOAL|Decide cómo manejar sus obligaciones pendientes|Decide cómo manejar sus obligaciones pendientes⟧
⟦DONE|flag|ex_c07_seen|Descubre el hecho clave|Narración：Chloe recibe un aviso formal de que el aval podría prorrogarse.⟧
⟦DONE|say|Expresar la intención de pedir que los vínculos financieros se resuelvan de forma independiente mediante abogados o retirarse del proyecto y la disputa en vez de negociar dinero por ellos|Decide si intervienes|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de reuniones del abogado
⟦BG|ex_c07s01|Sala de reuniones del abogado⟧
⟦IF|ex_c06_A⟧
Narración：La pausa de contacto de Chloe está vigente. Ya no actúas como su mensajera.
⟦ELSE⟧
Narración：Se ha solicitado una conversación y solo se organizará si Chloe acepta.
⟦/IF⟧
Narración：Dos sobres de documentos separados llevan los nombres de Ryan y Chloe.
Abogada：“El divorcio no extingue automáticamente un aval bancario. Todavía hay que realizar trámites formales.”
Narración：Chloe acerca su propio sobre.
Narración：Ryan ve por fin la fecha exacta hasta la que se extiende el aval.
Narración：Cuando el abogado lee el nombre de la avalista, Chloe mira a Ryan, como si su matrimonio aún resonara en otra parte.
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|ex_c07s02|Restaurante⟧
Narración：Hay informes de ingresos debajo de un posavasos. Ryan guarda la calculadora en un cajón.
Ryan：“Siempre di por hecho que todo iría bien mientras pagáramos puntualmente.”
Narración：Contacta con un asesor financiero independiente para evaluar cómo liberar el aval.
Narración：No te pide dinero ni apela a los sentimientos de Chloe para que ella asuma el riesgo.
Ryan：“El día del divorcio le dije que nunca volvería a causarle problemas. Ahora veo que lo dije demasiado pronto.”
⟦FREE⟧


# SCENE｜Espacio de trabajo compartido
⟦BG|ex_c07s03|Espacio de trabajo compartido⟧
Narración：La propuesta de campaña de aniversario está sobre la mesa.
Responsable de proyecto：“Si sigues como consultora, tendrás que aclarar los posibles conflictos de intereses o derivar el proyecto.”
Narración：Tus obligaciones profesionales pueden mantenerse independientes de las tres relaciones personales.
Narración：El proyecto en pantalla y el antiguo aval no contienen sentimientos, pero reúnen los tres nombres en una misma tarde.
Narración：Chloe recibe un aviso del banco: su exposición al riesgo podría prolongarse hasta la liberación del aval.
⟦SET|ex_c07_seen⟧


# CHOICE｜¿Hasta qué punto quieres intervenir en la disputa financiera?
#### A｜Pedir que los vínculos financieros se resuelvan de forma independiente mediante abogados
Narración：Los abogados gestionan la liberación del aval. Solo recibes las conclusiones autorizadas para compartir.
⟦OPT|A|set:ex_c07_A⟧
#### B｜Retirarse del proyecto y la disputa en vez de negociar dinero por ellos
Narración：Te retiras del proyecto o la disputa. El banco y los abogados dejan de enviarte documentos relacionados.
⟦OPT|B|set:ex_c07_B⟧
#·
Narración：Chloe recibe un aviso formal de que el aval podría prorrogarse.


# CHAPTER 8｜La carta que nunca envió
⟦GOAL|Escucha la verdad tras la carta nunca enviada|Escucha la verdad tras la carta nunca enviada⟧
⟦DONE|flag|ex_c08_seen|Descubre el hecho clave|Narración：Chloe te pregunta si Ryan te gusta desde hace mucho tiempo.⟧
⟦DONE|say|Expresar la intención de animar a que cada uno se disculpe por separado, sin discutir aún una reconciliación o retirarse de la reunión y dejar que lo resuelvan ellos|Afronta el pasado|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Estudio de Chloe
⟦BG|ex_c08s01|Estudio de Chloe⟧
⟦IF|ex_c07_A⟧
Narración：Los abogados gestionan la liberación del aval y tú solo recibes las conclusiones autorizadas.
⟦ELSE⟧
Narración：Te has retirado del proyecto o la disputa; el banco y los abogados ya no te envían documentos relacionados.
⟦/IF⟧
Narración：En el estudio de Chloe hay una carta sin enviar entre dos catálogos de cerámica.
Chloe：“Escribí disculpas. Y muchas cosas que entonces no me atrevía a decir.”
Narración：Solo lee las partes que quiere compartir y vuelve a cerrar el resto.
Narración：La última frase, «Primero quiero ser yo misma», no está tachada.
Narración：El papel se ha doblado tantas veces que un pliegue atraviesa las palabras «Quiero volver a casa».
⟦FREE⟧


# SCENE｜Exterior del restaurante
⟦BG|ex_c08s02|Exterior del restaurante⟧
Narración：Ryan gira el letrero a Cerrado temporalmente.
Ryan：“La noche que fue a aquella entrevista de residencia, creí que ya no quería nuestro hogar.”
Narración：Admite que después castigó la relación con su silencio.
Ryan：“No le pregunté qué quería realmente. Solo quería que volviera.”
Ryan：“Antes creía que, si no volvía a casa, no me quería. Ahora veo que nunca le di otra opción que regresar.”
⟦FREE⟧


# SCENE｜Cafetería pública
⟦BG|ex_c08s03|Cafetería pública⟧
Narración：Tres asientos están separados por una mesa amplia.
Chloe：“Solo estoy dispuesta a hablar por mí misma. Ya no quiero que nadie cuente mi versión por mí.”
Narración：Ryan pone el teléfono boca abajo y acepta no compartir información privada sin permiso.
Narración：Chloe guarda la carta. Cuando vuelve a hablar, ya no pregunta qué hizo entonces su marido.
Narración：De repente te mira y pregunta algo a lo que lleva mucho tiempo dando vueltas.
⟦SET|ex_c08_seen⟧


# CHOICE｜¿Cómo responderás a su historia sin resolver?
#### A｜Animar a que cada uno se disculpe por separado, sin discutir aún una reconciliación
Narración：Se reconoce la responsabilidad de cada uno de disculparse; la disculpa no es condición para volver juntos.
⟦OPT|A|set:ex_c08_A⟧
#### B｜Retirarse de la reunión y dejar que lo resuelvan ellos
Narración：Abandonas el papel de mediadora. Los ex cónyuges se comunicarán directamente a partir de ahora.
⟦OPT|B|set:ex_c08_B⟧
#·
Narración：Chloe te pregunta si Ryan te gusta desde hace mucho tiempo.


# CHAPTER 9｜¿Quieres saber la verdad?
⟦GOAL|Decide cómo responder al rumor|Decide cómo responder al rumor⟧
⟦DONE|flag|ex_c09_seen|Descubre el hecho clave|Narración：El rumor falso llega al nuevo colaborador de Chloe.⟧
⟦DONE|say|Expresar la intención de corregir públicamente la cronología con el consentimiento de los implicados o mantener los asuntos privados fuera de las declaraciones públicas y aclararlos directamente con los implicados|Responde al rumor|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Patio comunitario del edificio
⟦BG|ex_c09s01|Patio comunitario del edificio⟧
⟦IF|ex_c08_A⟧
Narración：Se ha reconocido la responsabilidad de cada uno de disculparse, sin condicionar una reconciliación.
⟦ELSE⟧
Narración：Has abandonado el papel de mediadora. Los ex cónyuges deben comunicarse directamente.
⟦/IF⟧
Narración：Chloe se sienta en el banco más cercano a la entrada.
Chloe：“¿Cuándo empezaste a sentir algo distinto por él?”
Narración：Apoya las manos sobre las rodillas en lugar de responder por ti.
Narración：Sientas o no algo por él, puedes compartir solo aquello con lo que te sientas cómoda.
Chloe：“Lo absurdo es que deseo tu felicidad por encima de todo. Solo me aterra que sea precisamente él quien te haga feliz.”
Narración：Después de preguntar, deja intacto el azucarero que antes compartíais.
⟦FREE⟧


# SCENE｜Esquina de la calle
⟦BG|ex_c09s02|Esquina de la calle⟧
⟦IF|ex_c05_A⟧
Narración：Los hechos revelados la noche de la boda se añaden a la cronología. Los sentimientos no compartidos quedan fuera.
⟦ELSE⟧
Narración：La cronología solo incluye hechos confirmados anteriormente. Lo que no se ha comentado sigue siendo desconocido.
⟦/IF⟧
Narración：Junto a un quiosco, Ryan explica las fechas de su divorcio y su confesión a un amigo común neutral.
Ryan：“No puedo demostrar qué pensaba otra persona. Pero sé cuándo dije algo.”
Narración：Comparte una cronología autorizada, sin incluir conversaciones privadas.
Narración：Pasa una furgoneta mientras colocan los carteles del aniversario del restaurante.
Ryan：“Puedo decirte cuándo empecé a querer verte. No puedo esperar que te enamoraras de mí el mismo día.”
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|ex_c09s03|Restaurante⟧
Narración：El teléfono laboral del restaurante no deja de sonar. Han combinado fotos antiguas de grupo y nuevas imágenes en un solo mensaje.
Narración：Quien lo reenvió afirma que fotografías de distintos años muestran una única aventura durante el matrimonio.
Ryan：“Tenemos que corregirlo, pero no exponiendo la vida privada de nadie.”
Narración：La foto reenviada se ha recortado por el ángulo más engañoso y ya nadie menciona cuándo se tomó.
Narración：El nuevo colaborador de Chloe recibe el mismo mensaje.
⟦SET|ex_c09_seen⟧


# CHOICE｜¿Cómo responderás al rumor falso?
#### A｜Corregir públicamente la cronología con el consentimiento de los implicados
Narración：Se prepara una cronología autorizada y limitada para una declaración de rectificación.
⟦OPT|A|set:ex_c09_A⟧
#### B｜Mantener los asuntos privados fuera de las declaraciones públicas y aclararlos directamente con los implicados
Narración：Se retiene el borrador público. Los hechos confirmados solo se comparten en privado con los afectados directos.
⟦OPT|B|set:ex_c09_B⟧
#·
Narración：El rumor falso llega al nuevo colaborador de Chloe.


# CHAPTER 10｜¿Quién es la villana de esta historia?
⟦GOAL|Deja de reescribir el pasado por otros|Deja de reescribir el pasado por otros⟧
⟦DONE|flag|ex_c10_seen|Descubre el hecho clave|Narración：Ryan recibe la oferta de un comprador que podría facilitar la liberación del aval conjunto.⟧
⟦DONE|say|Expresar la intención de publicar conjuntamente una rectificación de hechos de alcance limitado o informar solo a los afectados directos y rechazar una declaración pública|Aclara los hechos|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Estudio
⟦BG|ex_c10s01|Estudio⟧
⟦IF|ex_c09_A⟧
Narración：Se prepara una cronología autorizada para una rectificación de alcance limitado.
⟦ELSE⟧
Narración：El borrador público está en pausa. Los hechos confirmados se comparten en privado con los afectados directos.
⟦/IF⟧
Narración：En la mesa de muestras, el colaborador de Chloe pregunta con cautela por los rumores del divorcio.
Chloe：“Puedo explicar mi obra. No voy a utilizar mi matrimonio para promocionar una exposición.”
Narración：Desliza la nueva lista de piezas y pone fin a la conversación.
Narración：El colaborador deja una fecha provisional de inauguración sin cancelar el proyecto.
Narración：La pieza más bonita del expositor se coció después del divorcio de Chloe. No le ha puesto el nombre de nadie.
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|ex_c10s02|Restaurante⟧
⟦IF|ex_c09_A⟧
Narración：Los amigos comunes empiezan a comprobar la cronología autorizada. El borrador público se limita a lo necesario.
⟦ELSE⟧
Narración：Las aclaraciones se envían solo a los afectados directos. Los detalles no autorizados del matrimonio siguen siendo privados.
⟦/IF⟧
Narración：Ryan mantiene la rectificación de hechos separada de los registros privados del matrimonio.
Ryan：“Evité los problemas de mi matrimonio. No los causó otra mujer.”
Narración：Elimina cualquier detalle familiar que Chloe no le haya permitido compartir.
Narración：El responsable de la campaña de aniversario guarda el borrador hasta obtener la autorización necesaria.
Ryan：“Antes se me daba muy bien decir «Déjalo». Ahora me toca reconocer cuántas veces la hirieron esas palabras.”
⟦FREE⟧


# SCENE｜Cafetería
⟦BG|ex_c10s03|Cafetería⟧
Narración：Chloe remueve el hielo del vaso.
Chloe：“Yo también conté a mis amigos una versión parcial. Me hacía sentir un poco menos humillada.”
Narración：Propone corregir únicamente las fechas confirmadas y su estado civil.
Chloe：“Temía que la gente pensara que mi matrimonio había fracasado. Así que solo conté la mitad que me hacía sentir menos fracasada.”
Narración：El asesor de Ryan informa de que un comprador está dispuesto a hacerse cargo del negocio y colaborar para liberar el aval.
⟦SET|ex_c10_seen⟧


# CHOICE｜¿Cuánto deberías revelar para corregir los rumores?
#### A｜Publicar conjuntamente una rectificación de hechos de alcance limitado
Narración：Se emite una declaración mínima de hechos tras obtener los permisos necesarios.
⟦OPT|A|set:ex_c10_A⟧
#### B｜Informar solo a los afectados directos y rechazar una declaración pública
Narración：Las aclaraciones solo llegan a los afectados directos. No se publica material privado.
⟦OPT|B|set:ex_c10_B⟧
#·
Narración：Ryan recibe la oferta de un comprador que podría facilitar la liberación del aval conjunto.


# CHAPTER 11｜Está vendiendo parte del pasado de ella
⟦GOAL|Afronta la pérdida de lo que construyeron juntos|Afronta la pérdida de lo que construyeron juntos⟧
⟦DONE|flag|ex_c11_seen|Descubre el hecho clave|Narración：El plazo del comprador y la inauguración de Chloe coinciden el mismo día.⟧
⟦DONE|say|Expresar la intención de apoyar una decisión evaluada de forma independiente, sin dejar que los sentimientos influyan en la operación o rechazar intervenir en la decisión empresarial y centrarse en asuntos personales|Decide si participas|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Despacho del restaurante
⟦BG|ex_c11s01|Despacho del restaurante⟧
⟦IF|ex_c10_A⟧
Narración：Se ha publicado la rectificación de alcance limitado con los permisos necesarios.
⟦ELSE⟧
Narración：Solo los afectados directos han recibido aclaraciones. No se ha publicado material privado.
⟦/IF⟧
Narración：La carta de intenciones del comprador incluye una propuesta de nueva marca.
Ryan：“Quieren cambiar el nombre. Puede que hasta quiten el letrero de la fachada.”
Narración：Mira la foto de grupo del año de apertura antes de volver a la oferta.
Narración：Su asesor le recuerda que el valor sentimental y el riesgo del aval deben evaluarse por separado.
Narración：Ryan retira de la pared una muestra del antiguo letrero. Las medidas escritas a mano por Chloe siguen detrás.
⟦FREE⟧


# SCENE｜Estudio de Chloe
⟦BG|ex_c11s02|Estudio de Chloe⟧
⟦IF|ex_c07_A⟧
Narración：El abogado solo comparte las conclusiones del trámite que las partes han acordado revelarte.
⟦ELSE⟧
Narración：Te has retirado de la disputa y no recibirás los documentos del aval ni la oferta original.
⟦/IF⟧
Narración：En el estudio de Chloe hay un prototipo en miniatura del letrero original del restaurante.
Chloe：“Cambié esa tipografía doce veces. Entonces dormíamos en el restaurante mientras todavía estaba en obras.”
Narración：Devuelve la muestra a su caja de recuerdos sin reclamar los derechos de marca ya asignados en el acuerdo.
Chloe：“Duele, claro. Pero ya no quiero mantener unido un matrimonio con un nombre.”
Narración：Recorre con el dedo el borde del antiguo logotipo. Por primera vez, no considera su antiguo negocio una razón para volver juntos.
⟦FREE⟧


# SCENE｜Despacho del abogado
⟦BG|ex_c11s03|Despacho del abogado⟧
Narración：La pantalla muestra dos posibles vías para liberar el aval.
Abogada：“Todavía deben verificarse las condiciones de la operación. Ninguna relación personal sustituye la confirmación escrita del banco.”
Narración：Entrega los documentos a las partes con derecho a revisarlos.
Narración：La abogada rodea dos plazos de la misma fecha. Sus futuros separados vuelven a chocar.
Narración：El plazo del comprador coincide con la inauguración de la exposición de Chloe.
⟦SET|ex_c11_seen⟧


# CHOICE｜¿Hasta qué punto quieres intervenir en la decisión de venta?
#### A｜Apoyar una decisión evaluada de forma independiente, sin dejar que los sentimientos influyan en la operación
Narración：Continúa la evaluación independiente. Las intenciones románticas no determinan la operación.
⟦OPT|A|set:ex_c11_A⟧
#### B｜Rechazar intervenir en la decisión empresarial y centrarse en asuntos personales
Narración：Te retiras de la decisión empresarial. Los titulares de derechos y asesores gestionan la operación de forma independiente.
⟦OPT|B|set:ex_c11_B⟧
#·
Narración：El plazo del comprador y la inauguración de Chloe coinciden el mismo día.


# CHAPTER 12｜¿Adónde irás esa noche?
⟦GOAL|Elige dónde quieres estar esa noche|Elige dónde quieres estar esa noche⟧
⟦DONE|flag|ex_c12_seen|Descubre el hecho clave|Narración：Después de la exposición, Chloe pide una conversación privada que no involucre a Ryan.⟧
⟦DONE|say|Expresar la intención de elegir apoyar la exposición de Chloe o reservar tiempo para ambos eventos o elegir apoyar a Ryan o reservarte el tiempo para ti|Elige tu noche|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Exposición de arte
⟦BG|ex_c12s01|Exposición de arte⟧
⟦IF|ex_c11_A⟧
Narración：Continúa la evaluación independiente. Los sentimientos no determinan la operación.
⟦ELSE⟧
Narración：Te has retirado de la decisión empresarial y la dejas en manos de los titulares y asesores.
⟦/IF⟧
Narración：La nueva serie de cerámicas de Chloe, titulada «El espacio que queda», se exhibe en las paredes de la galería.
Narración：Revisa las etiquetas con la comisaria sin mencionar por una vez el restaurante de Ryan.
Narración：El personal coloca el horario de apertura cerca de la entrada.
Narración：Asistas o no, y sea cual sea la hora, no se convertirá en una prueba de lealtad.
Narración：Tu teléfono muestra juntos la entrada a la exposición y el evento del restaurante. No tienes que demostrar quién te importa más.
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|ex_c12s02|Restaurante⟧
Narración：Los documentos de cierre y de financiación alternativa están sobre la barra.
Ryan：“Hoy tengo que cerrar mi decisión. No voy a usarla para obligar a nadie a venir.”
Narración：Entrega las llaves al gerente encargado del trámite.
Narración：Los letreros de neón se encienden uno a uno al otro lado de la calle.
Narración：La lámpara instalada el día de apertura parece especialmente brillante esta noche. Ryan está ante una decisión que le pertenece.
⟦FREE⟧


# SCENE｜Plaza de la ciudad
⟦BG|ex_c12s03|Plaza de la ciudad⟧
Narración：El panel público muestra la dirección de la exposición y el horario del restaurante cercano.
Narración：Ambos eventos están en marcha, pero tu tiempo sigue siendo tuyo.
Narración：Chloe envía un mensaje sobre sus propios sentimientos y pide hablar a solas contigo después de la exposición.
Narración：Dos calles llevan a la galería y al restaurante. Una tercera lleva a tu casa.
Narración：Añade: Esta vez no tenemos que hablar de Ryan en absoluto.
⟦SET|ex_c12_seen⟧


# CHOICE｜¿Qué quieres hacer esta noche?
#### A｜Elegir apoyar la exposición de Chloe o reservar tiempo para ambos eventos
Narración：Se registra tu deseo de apoyar la exposición de Chloe sin dar por hecho que asistas.
⟦OPT|A|set:ex_c12_A⟧
#### B｜Elegir apoyar a Ryan o reservarte el tiempo para ti
Narración：Tu horario sigue siendo tuyo. La ausencia no se considera una traición.
⟦OPT|B|set:ex_c12_B⟧
#·
Narración：Después de la exposición, Chloe pide una conversación privada que no involucre a Ryan.


# CHAPTER 13｜Por fin deja de preguntarte si lo quieres
⟦GOAL|Decide si das otra oportunidad a la amistad|Decide si das otra oportunidad a la amistad⟧
⟦DONE|flag|ex_c13_seen|Descubre el hecho clave|Narración：Está a punto de confirmarse el resultado de la liberación del aval conjunto de Ryan.⟧
⟦DONE|say|Expresar la intención de intentar establecer nuevos límites y reconstruir la amistad y la confianza o respetar una pausa o el final de la amistad sin exigir perdón|Define vuestra amistad|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Estudio de Chloe
⟦BG|ex_c13s01|Estudio de Chloe⟧
⟦IF|ex_c12_A⟧
Narración：Se ha registrado tu intención de apoyar la exposición de Chloe sin asumir que asistieras.
⟦ELSE⟧
Narración：Tu horario sigue siendo tuyo y la ausencia no se considera una traición.
⟦/IF⟧
Narración：El estudio vuelve a estar en silencio, con papel de embalaje de la exposición esparcido por el suelo.
Chloe：“Creía que recuperarlo demostraría que no había perdido frente a nadie.”
Narración：Coloca una taza desconchada en el estante para repararla.
Chloe：“Lo que realmente me asusta es que los dos sigáis adelante mientras yo soy la única que se queda donde estaba.”
Chloe：“Varias veces estuve a punto de llamarte. Luego entendí que las cosas que quería decir ya no te correspondía procesarlas por mí.”
⟦FREE⟧


# SCENE｜Cafetería pública
⟦BG|ex_c13s02|Cafetería pública⟧
Narración：Chloe deja sobre la mesa una foto de hace diez años.
Chloe：“Antes te pedía que validaras tantas decisiones mías, como si siempre tuvieras que ponerte de mi parte.”
Narración：No te pide que la perdones de inmediato.
Chloe：“Si todavía podemos ser amigas, quiero que cada una tenga su propia vida.”
Chloe：“A veces lo que echo de menos no es a él. Somos nosotras dos, cuando bastaba con llamarte para que estuvieras ahí.”
Narración：Su sonrisa es breve. Diez años de intimidad y la distancia desconocida de hoy se sientan a la misma mesa.
⟦FREE⟧


# SCENE｜Entrada del restaurante
⟦BG|ex_c13s03|Entrada del restaurante⟧
Narración：Ryan recoge las tarjetas de sitio que sobraron del aniversario.
Ryan：“Antes esperaba que alguien dijera por mí las cosas difíciles.”
Narración：Anota los asuntos que debe afrontar personalmente.
Ryan：“Esta vez quiero que ella esté bien por sí misma, no para sentirme mejor al empezar otra relación.”
Narración：Su abogado le comunica que pronto se espera la confirmación escrita sobre el aval conjunto.
⟦SET|ex_c13_seen⟧


# CHOICE｜¿Qué tipo de amistad te gustaría tener ahora con Chloe?
#### A｜Intentar establecer nuevos límites y reconstruir la amistad y la confianza
Narración：Se inicia un intento de reparar la amistad. Reanudarla requiere vuestro acuerdo mutuo.
⟦OPT|A|set:ex_c13_A⟧
#### B｜Respetar una pausa o el final de la amistad sin exigir perdón
Narración：La amistad sigue en pausa o termina. No se impone ningún encuentro privado.
⟦OPT|B|set:ex_c13_B⟧
#·
Narración：Está a punto de confirmarse el resultado de la liberación del aval conjunto de Ryan.


# CHAPTER 14｜¿Y si de verdad empezamos a salir?
⟦GOAL|Decide si quieres empezar una relación con él|Decide si quieres empezar una relación con él⟧
⟦DONE|flag|ex_c14_seen|Descubre el hecho clave|Narración：Los tres recibís una invitación a la siguiente reunión de amigos comunes.⟧
⟦DONE|say|Expresar la intención de establecer voluntariamente una relación pública o no oculta o rechazar el romance o seguir observando sus acciones|Decide sobre el romance|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de reuniones del abogado
⟦BG|ex_c14s01|Sala de reuniones del abogado⟧
⟦IF|ex_c13_A⟧
Narración：Se ha iniciado un intento de reparar la amistad y cualquier reanudación está sujeta a un acuerdo mutuo.
⟦ELSE⟧
Narración：La amistad sigue suspendida o terminada, sin encuentros privados obligatorios.
⟦/IF⟧
Narración：La confirmación escrita del banco y el plan alternativo están en carpetas separadas.
Abogada：“Un aval solo se libera cuando se cumplen las condiciones del banco. Todo asunto pendiente sigue sujeto a los acuerdos escritos.”
Narración：Chloe y Ryan acusan recibo de sus propios documentos.
Narración：Ya no necesitan contactar en privado para preguntar por el mismo trámite.
Narración：El último acuse de recibo queda en silencio en la pantalla. Ninguna foto nueva de los dos podría sustituirlo.
⟦FREE⟧


# SCENE｜Zona pública del restaurante
⟦BG|ex_c14s02|Zona pública del restaurante⟧
Narración：El comedor público está ordenado y Ryan ha archivado cuidadosamente las notas antiguas del tablón.
Ryan：“Quiero estar contigo, no porque por fin me haya convertido en alguien que merece una recompensa.”
Narración：Deja sus datos de contacto sobre la mesa, dándote espacio para rechazarlos.
Ryan：“No tienes que aceptar una relación para consolarme ni demostrar que otra persona está equivocada.”
Ryan：“Me haría feliz que te gustara. Pero no quiero que por mí sientas que no puedes lamentar lo que has perdido.”
⟦FREE⟧


# SCENE｜Orilla del río
⟦BG|ex_c14s03|Orilla del río⟧
Narración：Las luces brillan sobre el agua. Ryan está al otro lado del paseo.
Ryan：“Si quieres seguir conociéndome, podemos hacerlo sin escondernos y conservar lo privado entre nosotros.”
Narración：No decide por Chloe si aceptará una relación entre vosotros.
Narración：Tres nombres conocidos aparecen en el grupo de amigos. El pasado ya no puede decidir si quieres acercarte más a él.
Narración：La siguiente invitación de vuestros amigos comunes llega a los tres.
⟦SET|ex_c14_seen⟧


# CHOICE｜¿Te gustaría tener una relación con Ryan?
#### A｜Establecer voluntariamente una relación pública o no oculta
Narración：La relación romántica exige acuerdo mutuo entre Ryan y tú. Chloe no tiene obligación de aprobarla.
⟦OPT|A|set:ex_c14_A⟧
#### B｜Rechazar el romance o seguir observando sus acciones
Narración：No se establece una relación romántica. Solo permanece el contacto que aceptas expresamente.
⟦OPT|B|set:ex_c14_B⟧
#·
Narración：Los tres recibís una invitación a la siguiente reunión de amigos comunes.


# CHAPTER 15｜No todos tienen que sentarse a la misma mesa
⟦GOAL|Decide si aún quieres compartir una mesa|Decide si aún quieres compartir una mesa⟧
⟦DONE|flag|ex_c15_seen|Descubre el hecho clave|Narración：Varios meses después, cada uno alcanza un nuevo hito en su vida.⟧
⟦DONE|say|Expresar la intención de aceptar nuevas formas de pasar tiempo juntos sin renunciar a la independencia o terminar una o ambas relaciones y mantener una distancia cordial|Elige tus límites|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Reunión de amigos comunes
⟦BG|ex_c15s01|Reunión de amigos comunes⟧
⟦IF|ex_c14_A⟧
Narración：La relación romántica exige acuerdo entre Ryan y tú. Chloe no está obligada a aprobarla.
⟦ELSE⟧
Narración：No se ha establecido una relación romántica. Solo permanece el contacto que has aceptado expresamente.
⟦/IF⟧
Narración：El personal ha preparado una zona de asientos libres en el evento público.
Narración：Puedes asistir por separado, sentarte lejos de los demás o decidir no ir.
Narración：Los amigos retiran las antiguas etiquetas de asiento de pareja.
Narración：Nadie tiene que posar para una foto para demostrar que todas las relaciones se han reparado.
Narración：Alguien levanta un teléfono para una foto de grupo, pero los asientos vacíos hacen que la petición resulte de pronto extraña.
⟦FREE⟧


# SCENE｜Esquina de la calle
⟦BG|ex_c15s02|Esquina de la calle⟧
Narración：Junto a la floristería, Chloe introduce en un sobre la llave que simboliza vuestra antigua amistad.
Chloe：“Puede quedarse conmigo o puedo devolvértela. Depende de lo que sea realmente nuestra relación ahora.”
Narración：No te pide volver a los tiempos en los que estabas siempre disponible.
Narración：Una invitación a su nueva exposición descansa sobre el mostrador público.
Narración：Por primera vez, su invitación no dice que lleves a alguien. Solo ofrece tiempo para las dos.
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|ex_c15s03|Restaurante⟧
Narración：Ryan mantiene separados los planes de negocio y su calendario personal.
Ryan：“Decidas lo que decidas hoy, no cambiará aquello de lo que soy responsable.”
Narración：Silencia el grupo de amigos comunes y se concentra en su propio trabajo.
Ryan：“Mantendré abierto el restaurante. Que quieras cruzar esa puerta o no es asunto tuyo y de nadie más.”
Narración：Un calendario nuevo junto a la ventana está lleno de eventos de los próximos meses.
⟦SET|ex_c15_seen⟧


# CHOICE｜¿Cómo serán tus relaciones de ahora en adelante?
#### A｜Aceptar nuevas formas de pasar tiempo juntos sin renunciar a la independencia
Narración：Cada persona elige cuándo y cómo encontrarse. No se recuperan automáticamente las antiguas obligaciones.
⟦OPT|A|set:ex_c15_A⟧
#### B｜Terminar una o ambas relaciones y mantener una distancia cordial
Narración：Al menos una relación queda en pausa o termina. Toda invitación futura requiere un nuevo acuerdo.
⟦OPT|B|set:ex_c15_B⟧
#·
Narración：Varios meses después, cada uno alcanza un nuevo hito en su vida.


# CHAPTER 16｜No he traicionado a nadie
⟦GOAL|Elige una vida que no definan los demás|Elige una vida que no definan los demás⟧
⟦DONE|flag|ex_c16_seen|Descubre el hecho clave|Narración：El verdadero final es que ella ya no tiene que dar explicaciones por nadie más.⟧
⟦DONE|say|Confirmar las relaciones y los límites que se eligen, rechazar más contacto o dejar abierta la posibilidad sin comprometerse|Elige tu futuro|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Ciudad al amanecer
⟦BG|ex_c16s01|Ciudad al amanecer⟧
⟦IF|ex_c15_A⟧
Narración：Cada persona elige sus propios momentos para encontrarse, sin retomar las antiguas obligaciones automáticas.
⟦ELSE⟧
Narración：Al menos una relación está en pausa o ha terminado. Las invitaciones futuras requieren un nuevo acuerdo.
⟦/IF⟧
Narración：Una invitación a un nuevo proyecto de marca aparece en tu correo profesional.
Narración：Tu nombre figura solo en la primera página del contrato, sin relación con el antiguo matrimonio.
Narración：Los carritos de café abren en la calle. Los escaparates reflejan a los transeúntes.
Narración：Hoy nadie te pide que expliques su pasado.
Narración：La mujer del espejo es más que la mejor amiga o la pareja de alguien. Hoy tiene su propia agenda.
⟦FREE⟧


# SCENE｜Pasillo público de la galería independiente
⟦BG|ex_c16s02|Pasillo público de la galería independiente⟧
Narración：El pasillo de la galería conduce a la exposición de cerámica y a la salida hacia el restaurante de enfrente.
Narración：La nueva exposición de Chloe y el restaurante de Ryan funcionan de forma independiente. Sus vidas ya no necesitan un guion compartido.
Narración：Carteles separados anuncian sus eventos públicos.
Narración：Puedes entrar por cualquiera de las puertas o seguir caminando por la calle.
Narración：El cristal de la galería refleja el letrero del restaurante de enfrente. Dos relaciones que antes se superponían por fin tienen su propio lugar.
⟦FREE⟧


# SCENE｜Calle de noche
⟦BG|ex_c16s03|Calle de noche⟧
Narración：Las farolas iluminan aceras que llevan en dos direcciones distintas.
Narración：Quien quiera volver a contactar contigo debe respetar la relación que realmente deseas.
Narración：Tu teléfono muestra notificaciones que puedes responder o descartar.
Narración：El semáforo se pone verde. Nadie puede elegir tu rumbo por ti.
Narración：Los caminos de delante no llevan rótulos de esposa, mejor amiga o traidora de nadie.
⟦SET|ex_c16_seen⟧


# CHOICE｜¿Qué clase de vida quieres ahora?
#### A｜Ryan y tú acordáis salir juntos y Chloe acepta expresamente reconstruir la amistad
Narración：En la inauguración, Chloe te entrega una tarjeta de su propia obra. Ryan espera en la entrada a la hora acordada. Cada quien tiene su vida. La amistad y el amor no necesitan el sacrificio de otra persona.
⟦OPT|A|set:ex_c16_A⟧
#### B｜Ryan y tú acordáis salir juntos mientras Chloe decide mantener la distancia
Narración：Después de cerrar el restaurante, Ryan deja libre un fin de semana para que ambos decidan. La exposición de Chloe continúa al otro lado de la ciudad y se respeta la distancia que necesita.
⟦OPT|B|set:ex_c16_B⟧
#### C｜Rechazar el romance con Ryan mientras Chloe y tú acordáis reconstruir la amistad
Narración：En una clase del taller de Chloe, dos tazas de distintos colores están juntas. Las invitaciones personales de Ryan terminaron. No tienen que volver a la antigua amistad; pueden conocerse de nuevo.
⟦OPT|C|set:ex_c16_C⟧
#### D｜Terminar o poner en pausa ambas relaciones, o no recibir el acuerdo de la otra persona
Narración：Comienza una nueva feria de marca y tu gafete lleva tu propio nombre. Puedes silenciar el antiguo chat grupal y aceptar solo los contactos que elijas. Ya no tienes que ser testigo de nadie.
⟦OPT|D|set:ex_c16_D⟧
#·
Narración：El verdadero final es que ella ya no tiene que dar explicaciones por nadie más.
