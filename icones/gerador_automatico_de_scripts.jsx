/*INSTRUÇÃO:
Para facilitar nosso fluxo de trabalho, desenvolvi um script gerador de scripts.
Em vez de copiar seis códigos diferentes, você precisará salvar apenas o código abaixo. Ao executá-lo no After Effects, ele solicitará uma pasta de destino e criará os seis arquivos JSX independentes.*/

(function () {

    function CelinaIcon(tipo) {

        app.beginUndoGroup("Celina Icon Pack");

        try {

            if (!app.project) app.newProject();

            var AZ = [31/255,43/255,94/255];
            var VD = [205/255,215/255,42/255];
            var LR = [232/255,78/255,15/255];
            var BR = [1,1,1];
            var NT = [213/255,219/255,232/255];

            var nomes = [
                "Documento_Fiscal",
                "Campo_Em_Branco",
                "Dado_Incorreto",
                "Documento_Conferido",
                "Lupa",
                "Formulario_Eletronico"
            ];

            var comp = app.project.items.addComp(
                "CELINA_" + nomes[tipo-1],
                1920,1080,1,3,59.94
            );

            var centro = [960,540];

            function tr(l,p) {
                return l.property(
                    "ADBE Transform Group"
                ).property(p);
            }

            function anim(p,t1,v1,t2,v2) {

                p.setValueAtTime(t1,v1);
                p.setValueAtTime(t2,v2);

                for(var k=1;k<=p.numKeys;k++) {
                    p.setInterpolationTypeAtKey(
                        k,
                        KeyframeInterpolationType.BEZIER,
                        KeyframeInterpolationType.BEZIER
                    );
                }
            }

            function base(nome,pos) {

                var l=comp.layers.addShape();
                l.name=nome;

                tr(l,"ADBE Anchor Point").setValue([0,0]);
                tr(l,"ADBE Position").setValue(
                    pos || centro
                );

                var g=l.property(
                    "ADBE Root Vectors Group"
                ).addProperty("ADBE Vector Group");

                g.name=nome;

                return l;
            }

            function contents(l) {

                return l.property(
                    "ADBE Root Vectors Group"
                ).property(1).property(
                    "ADBE Vectors Group"
                );
            }

            function estilo(l,fill,stroke,w) {

                var c=contents(l);

                if(fill!==null) {
                    var f=c.addProperty(
                        "ADBE Vector Graphic - Fill"
                    );

                    f.property(
                        "ADBE Vector Fill Color"
                    ).setValue(fill);
                }

                if(stroke!==null) {

                    c=contents(l);

                    var s=c.addProperty(
                        "ADBE Vector Graphic - Stroke"
                    );

                    s.property(
                        "ADBE Vector Stroke Color"
                    ).setValue(stroke);

                    s.property(
                        "ADBE Vector Stroke Width"
                    ).setValue(w || 10);

                    s.property(
                        "ADBE Vector Stroke Line Cap"
                    ).setValue(2);

                    s.property(
                        "ADBE Vector Stroke Line Join"
                    ).setValue(2);
                }
            }

            function path(nome,pts,closed,fill,stroke,w,pos){

                var l=base(nome,pos);
                var c=contents(l);

                var p=c.addProperty(
                    "ADBE Vector Shape - Group"
                );

                var s=new Shape();
                s.vertices=pts;
                s.closed=closed;

                var tan=[];

                for(var i=0;i<pts.length;i++){
                    tan.push([0,0]);
                }

                s.inTangents=tan;
                s.outTangents=tan;

                p.property(
                    "ADBE Vector Shape"
                ).setValue(s);

                estilo(l,fill,stroke,w);

                return l;
            }

            function rect(nome,w,h,r,pos,fill,stroke,sw){

                var l=base(nome,pos);

                var p=contents(l).addProperty(
                    "ADBE Vector Shape - Rect"
                );

                p.property(
                    "ADBE Vector Rect Size"
                ).setValue([w,h]);

                p.property(
                    "ADBE Vector Rect Roundness"
                ).setValue(r);

                estilo(l,fill,stroke,sw);

                return l;
            }

            function ellipse(nome,d,pos,fill,stroke,sw){

                var l=base(nome,pos);

                var p=contents(l).addProperty(
                    "ADBE Vector Shape - Ellipse"
                );

                p.property(
                    "ADBE Vector Ellipse Size"
                ).setValue([d,d]);

                estilo(l,fill,stroke,sw);

                return l;
            }

            function fade(l,t,d){

                anim(
                    tr(l,"ADBE Opacity"),
                    t,0,t+d,100
                );
            }

            function entrada(l,t,d){

                var p=tr(l,"ADBE Position");
                var v=p.value;

                anim(
                    p,t,[v[0],v[1]+100],
                    t+d,v
                );

                fade(l,t,d);
            }

            function pop(l,t,d){

                anim(
                    tr(l,"ADBE Scale"),
                    t,[0,0],t+d,[100,100]
                );
            }

            function desenho(l,t,d){

                var trim=contents(l).addProperty(
                    "ADBE Vector Filter - Trim"
                );

                anim(
                    trim.property("ADBE Vector Trim End"),
                    t,0,t+d,100
                );

                l.inPoint=t;
            }

            // ICONES 01 A 04: DOCUMENTOS

            if(tipo<=4){

                var documento=path(
                    "01_Documento",
                    [
                        [-260,-400],
                        [110,-400],
                        [260,-250],
                        [260,400],
                        [-260,400]
                    ],
                    true,BR,AZ,10
                );

                entrada(documento,0,0.5);

                var dobra=path(
                    "02_Dobra",
                    [
                        [110,-400],
                        [110,-250],
                        [260,-250]
                    ],
                    true,NT,AZ,10
                );

                entrada(dobra,0,0.5);

                var titulo=path(
                    "03_Destaque_Laranja",
                    [[-190,-300],[10,-300]],
                    false,null,LR,36
                );

                entrada(titulo,0,0.5);

                for(var i=0;i<5;i++){

                    var y=-180+i*85;
                    var w=i===2?250:380;

                    var linha=path(
                        "04_Informacao_"+(i+1),
                        [[-190,y],[-190+w,y]],
                        false,null,AZ,10
                    );

                    desenho(
                        linha,
                        0.4+i*0.1,
                        0.3
                    );
                }

                // 01 DOCUMENTO FISCAL

                if(tipo===1){

                    var campo=rect(
                        "05_Campo_Preenchido",
                        380,90,12,
                        [960,850],
                        VD,AZ,10
                    );

                    pop(campo,1.0,0.4);
                }

                // 02 CAMPO EM BRANCO

                if(tipo===2){

                    var vazio=rect(
                        "05_Campo_Vazio",
                        380,90,12,
                        [960,850],
                        BR,LR,10
                    );

                    fade(vazio,1.0,0.3);

                    var borda=rect(
                        "06_Contorno_Animado",
                        400,110,16,
                        [960,850],
                        null,LR,12
                    );

                    desenho(borda,1.3,0.5);

                    anim(
                        tr(borda,"ADBE Opacity"),
                        1.8,100,2.0,40
                    );

                    anim(
                        tr(borda,"ADBE Opacity"),
                        2.0,40,2.2,100
                    );
                }

                // 03 DADO INCORRETO

                if(tipo===3){

                    var alerta=ellipse(
                        "05_Indicador_Laranja",
                        290,[1220,820],
                        LR,AZ,10
                    );

                    pop(alerta,1.0,0.4);

                    var x1=path(
                        "06_Erro_Traco_01",
                        [[-60,-60],[60,60]],
                        false,null,BR,20,
                        [1220,820]
                    );

                    var x2=path(
                        "07_Erro_Traco_02",
                        [[60,-60],[-60,60]],
                        false,null,BR,20,
                        [1220,820]
                    );

                    desenho(x1,1.4,0.25);
                    desenho(x2,1.65,0.25);
                }

                // 04 DOCUMENTO CONFERIDO

                if(tipo===4){

                    var selo=ellipse(
                        "05_Circulo_Confirmacao",
                        290,[1220,820],
                        VD,AZ,10
                    );

                    pop(selo,1.0,0.4);

                    var check=path(
                        "06_Checkmark",
                        [[-75,0],[-22,53],[78,-65]],
                        false,null,AZ,20,
                        [1220,820]
                    );

                    desenho(check,1.4,0.5);
                }
            }

            // 05 LUPA DE CONFERENCIA

            if(tipo===5){

                var cabo1=path(
                    "01_Contorno_Cabo",
                    [[100,100],[300,300]],
                    false,null,AZ,92
                );

                var cabo2=path(
                    "02_Preenchimento_Cabo",
                    [[100,100],[300,300]],
                    false,null,VD,72
                );

                var lente1=ellipse(
                    "03_Lente_Externa",
                    470,[860,440],
                    BR,AZ,10
                );

                var lente2=ellipse(
                    "04_Lente_Interna",
                    380,[860,440],
                    NT,AZ,10
                );

                var reflexo=path(
                    "05_Reflexo",
                    [
                        [-130,-10],
                        [-120,-65],
                        [-90,-105],
                        [-45,-125]
                    ],
                    false,null,BR,18,
                    [860,440]
                );

                var ctrl=comp.layers.addNull();
                ctrl.name="CTRL_Lupa";

                tr(ctrl,"ADBE Position").setValue(
                    [960,540]
                );

                var partes=[
                    cabo1,cabo2,lente1,lente2,reflexo
                ];

                for(var n=0;n<partes.length;n++){
                    partes[n].parent=ctrl;
                    fade(partes[n],0,0.5);
                }

                anim(
                    tr(ctrl,"ADBE Position"),
                    0,[750,690],
                    0.6,[960,540]
                );

                anim(
                    tr(ctrl,"ADBE Rotation"),
                    0,-30,0.6,0
                );

                anim(
                    tr(ctrl,"ADBE Scale"),
                    0,[70,70],
                    0.6,[100,100]
                );

                desenho(reflexo,0.6,0.5);

                anim(
                    tr(ctrl,"ADBE Rotation"),
                    1.2,0,1.7,8
                );

                anim(
                    tr(ctrl,"ADBE Rotation"),
                    1.7,8,2.2,0
                );
            }

            // 06 FORMULARIO ELETRONICO

            if(tipo===6){

                var janela=rect(
                    "01_Base_Janela",
                    900,740,35,
                    [960,540],
                    BR,AZ,10
                );

                entrada(janela,0,0.5);

                var header=rect(
                    "02_Cabecalho",
                    880,100,22,
                    [960,230],
                    AZ,null,0
                );

                entrada(header,0,0.5);

                for(var k=0;k<3;k++){

                    var ponto=ellipse(
                        "03_Ponto_"+(k+1),
                        23,
                        [570+k*40,230],
                        VD,null,0
                    );

                    fade(ponto,0.3,0.2);
                }

                for(var j=0;j<3;j++){

                    var cy=385+j*160;

                    var campo=rect(
                        "04_Campo_"+(j+1),
                        760,100,14,
                        [960,cy],
                        j===2?BR:NT,
                        AZ,8
                    );

                    fade(campo,0.4+j*0.2,0.3);

                    if(j<2){

                        var info=path(
                            "05_Texto_"+(j+1),
                            [[-310,0],[80,0]],
                            false,null,AZ,14,
                            [960,cy]
                        );

                        desenho(
                            info,
                            0.8+j*0.4,
                            0.35
                        );
                    }
                }

                var botao=rect(
                    "06_Botao_Enviar",
                    240,60,12,
                    [1220,850],
                    VD,AZ,8
                );

                pop(botao,1.6,0.3);

                anim(
                    tr(botao,"ADBE Scale"),
                    2.0,[100,100],
                    2.1,[92,92]
                );

                anim(
                    tr(botao,"ADBE Scale"),
                    2.1,[92,92],
                    2.25,[100,100]
                );
            }

            comp.openInViewer();

            alert(
                "Celina: " +
                nomes[tipo-1] +
                " criado com sucesso!"
            );

        } catch(e){

            alert(
                "Erro: " + e.toString() +
                "\nLinha: " + e.line
            );

        } finally {

            app.endUndoGroup();
        }
    }

    // GERADOR DOS SEIS ARQUIVOS JSX

    var destino=Folder.selectDialog(
        "Selecione a pasta do Celina Icon Pack"
    );

    if(!destino) return;

    var arquivos=[
        "01_Documento_Fiscal.jsx",
        "02_Campo_Em_Branco.jsx",
        "03_Dado_Incorreto.jsx",
        "04_Documento_Conferido.jsx",
        "05_Lupa.jsx",
        "06_Formulario_Eletronico.jsx"
    ];

    var total=0;

    for(var i=0;i<arquivos.length;i++){

        var f=new File(
            destino.fsName+"/"+arquivos[i]
        );

        f.encoding="UTF-8";

        if(f.exists){

            if(!confirm(
                "Substituir "+arquivos[i]+"?"
            )) continue;
        }

        if(f.open("w")){

            f.writeln(
                "// CELINA MOTION & ICON PACK 001"
            );

            f.writeln(
                "("+
                CelinaIcon.toString()+
                ")("+(i+1)+");"
            );

            f.close();
            total++;
        }
    }

    alert(
        total+" arquivos JSX gerados.\n\n"+
        "Pasta: "+destino.fsName
    );

})();
