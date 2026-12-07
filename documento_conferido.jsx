
(function () {

    app.beginUndoGroup("Celina - Documento Conferido");

    try {

        if (!app.project) {
            app.newProject();
        }

        var azul = [31/255, 43/255, 94/255];
        var verde = [205/255, 215/255, 42/255];
        var laranja = [232/255, 78/255, 15/255];
        var branco = [1, 1, 1];
        var neutro = [213/255, 219/255, 232/255];

        var comp = app.project.items.addComp(
            "CELINA_Documento_Conferido",
            1920, 1080, 1, 3, 59.94
        );

        function criarForma(nome, pontos, fechado,
                            preenchimento, contorno, espessura) {

            var camada = comp.layers.addShape();
            camada.name = nome;

            var raiz = camada.property(
                "ADBE Root Vectors Group"
            );

            var grupo = raiz.addProperty(
                "ADBE Vector Group"
            );

            var conteudo = grupo.property(
                "ADBE Vectors Group"
            );

            var caminho = conteudo.addProperty(
                "ADBE Vector Shape - Group"
            );

            var forma = new Shape();
            forma.vertices = pontos;
            forma.closed = fechado;

            var tangentes = [];

            for (var i = 0; i < pontos.length; i++) {
                tangentes.push([0, 0]);
            }

            forma.inTangents = tangentes;
            forma.outTangents = tangentes;

            caminho.property(
                "ADBE Vector Shape"
            ).setValue(forma);

            if (preenchimento !== null) {

                var fill = conteudo.addProperty(
                    "ADBE Vector Graphic - Fill"
                );

                fill.property(
                    "ADBE Vector Fill Color"
                ).setValue(preenchimento);

            }

            if (contorno !== null) {

                var stroke = conteudo.addProperty(
                    "ADBE Vector Graphic - Stroke"
                );

                stroke.property(
                    "ADBE Vector Stroke Color"
                ).setValue(contorno);

                stroke.property(
                    "ADBE Vector Stroke Width"
                ).setValue(espessura);

                stroke.property(
                    "ADBE Vector Stroke Line Cap"
                ).setValue(2);

                stroke.property(
                    "ADBE Vector Stroke Line Join"
                ).setValue(2);

            }

            return camada;

        }

        function animar(prop, t1, v1, t2, v2) {

            prop.setValueAtTime(t1, v1);
            prop.setValueAtTime(t2, v2);

            for (var k = 1; k <= prop.numKeys; k++) {

                prop.setInterpolationTypeAtKey(
                    k,
                    KeyframeInterpolationType.BEZIER,
                    KeyframeInterpolationType.BEZIER
                );

            }

        }

        // 01. Base do documento

        var documento = criarForma(
            "01_Documento",
            [
                [-190,-400],
                [210,-400],
                [370,-240],
                [370,400],
                [-190,400]
            ],
            true, branco, azul, 12
        );

        var controle = comp.layers.addNull();
        controle.name = "CTRL_Documento";

        documento.parent = controle;

        // 02. Dobra superior

        var dobra = criarForma(
            "02_Dobra",
            [
                [210,-400],
                [210,-240],
                [370,-240]
            ],
            true, neutro, azul, 12
        );

        dobra.parent = controle;

        // 03. Destaque laranja

        var titulo = criarForma(
            "03_Destaque",
            [[-118,-280],[102,-280]],
            false, null, laranja, 42
        );

        titulo.parent = controle;

        // 04. Linhas de informacao

        for (var j = 0; j < 6; j++) {

            var y = -164 + j * 80;
            var largura = j % 3 === 2 ? 280 : 408;

            var linha = criarForma(
                "04_Informacao_" + (j+1),
                [[-118,y],[-118+largura,y]],
                false, null, azul, 12
            );

            linha.parent = controle;

            var opacidade = linha.property(
                "ADBE Transform Group"
            ).property("ADBE Opacity");

            animar(
                opacidade,
                0.4+j*0.08, 0,
                0.6+j*0.08, 100
            );

        }

        // 05. Entrada do documento

        var ctrlTransform = controle.property(
            "ADBE Transform Group"
        );

        animar(
            ctrlTransform.property("ADBE Position"),
            0, [960,740],
            0.5, [960,540]
        );

        // Opacidade das camadas do documento

        var elementos = [documento, dobra, titulo];

        for (var n = 0; n < elementos.length; n++) {

            animar(
                elementos[n].property(
                    "ADBE Transform Group"
                ).property("ADBE Opacity"),
                0, 0,
                0.5, 100
            );

        }

        // 06. Circulo de confirmacao

        var circulo = comp.layers.addShape();
        circulo.name = "05_Circulo_Confirmacao";

        var raizCirculo = circulo.property(
            "ADBE Root Vectors Group"
        );

        var grupoCirculo = raizCirculo.addProperty(
            "ADBE Vector Group"
        );

        var conteudoCirculo = grupoCirculo.property(
            "ADBE Vectors Group"
        );

        var elipse = conteudoCirculo.addProperty(
            "ADBE Vector Shape - Ellipse"
        );

        elipse.property(
            "ADBE Vector Ellipse Size"
        ).setValue([320,320]);

        var fillCirculo = conteudoCirculo.addProperty(
            "ADBE Vector Graphic - Fill"
        );

        fillCirculo.property(
            "ADBE Vector Fill Color"
        ).setValue(verde);

        var strokeCirculo = conteudoCirculo.addProperty(
            "ADBE Vector Graphic - Stroke"
        );

        strokeCirculo.property(
            "ADBE Vector Stroke Color"
        ).setValue(azul);

        strokeCirculo.property(
            "ADBE Vector Stroke Width"
        ).setValue(12);

        var transformCirculo = circulo.property(
            "ADBE Transform Group"
        );

        transformCirculo.property(
            "ADBE Position"
        ).setValue([1330,820]);

        animar(
            transformCirculo.property("ADBE Scale"),
            0.9,[0,0],
            1.3,[100,100]
        );

        // 07. Checkmark

        var check = criarForma(
            "06_Checkmark",
            [[-80,0],[-24,56],[84,-68]],
            false, null, azul, 22
        );

        check.property(
            "ADBE Transform Group"
        ).property(
            "ADBE Position"
        ).setValue([1330,820]);

        var conteudoCheck = check.property(
            "ADBE Root Vectors Group"
        ).property(1).property(
            "ADBE Vectors Group"
        );

        var trim = conteudoCheck.addProperty(
            "ADBE Vector Filter - Trim"
        );

        animar(
            trim.property("ADBE Vector Trim End"),
            1.3,0,
            1.8,100
        );

        check.inPoint = 1.3;

        comp.openInViewer();

        alert("Animacao Celina criada com sucesso!");

    } catch (erro) {

        alert("Erro: " + erro.toString());

    } finally {

        app.endUndoGroup();

    }

})();
