
(function () {

    app.beginUndoGroup("Celina - Marcadores Numericos");

    try {

        if (!app.project) app.newProject();

        var AZ = [31/255,43/255,94/255];
        var VD = [205/255,215/255,42/255];

        var W = 1920;
        var H = 1080;
        var FPS = 59.94;
        var DUR = 3;
        var K = 1.25;

        function criarIcone(numero) {

            var comp = app.project.items.addComp(
                "CELINA_ICO_Numero_0" + numero,
                W,H,1,DUR,FPS
            );

            function tr(l,p) {

                return l.property(
                    "ADBE Transform Group"
                ).property(p);

            }

            function anim(p,t1,v1,t2,v2) {

                p.setValueAtTime(t1,v1);
                p.setValueAtTime(t2,v2);

                for(var i=1;i<=p.numKeys;i++){

                    p.setInterpolationTypeAtKey(
                        i,
                        KeyframeInterpolationType.BEZIER,
                        KeyframeInterpolationType.BEZIER
                    );

                    try {

                        var a=[];
                        var b=[];
                        var n=p.keyInTemporalEase(i).length;

                        for(var j=0;j<n;j++){

                            a.push(new KeyframeEase(0,55));
                            b.push(new KeyframeEase(0,55));

                        }

                        p.setTemporalEaseAtKey(i,a,b);

                    } catch(easeError){}

                }

            }

            function base(nome){

                var l=comp.layers.addShape();

                l.name=nome;

                tr(l,"ADBE Anchor Point").setValue([0,0]);

                tr(l,"ADBE Position").setValue(
                    [W/2,H/2]
                );

                var g=l.property(
                    "ADBE Root Vectors Group"
                ).addProperty("ADBE Vector Group");

                g.name=nome;

                return l;

            }

            function contents(l){

                return l.property(
                    "ADBE Root Vectors Group"
                ).property(1).property(
                    "ADBE Vectors Group"
                );

            }

            function estilo(l,fill,stroke,width){

                if(fill!==null){

                    var f=contents(l).addProperty(
                        "ADBE Vector Graphic - Fill"
                    );

                    f.property(
                        "ADBE Vector Fill Color"
                    ).setValue(fill);

                }

                if(stroke!==null){

                    var s=contents(l).addProperty(
                        "ADBE Vector Graphic - Stroke"
                    );

                    s.property(
                        "ADBE Vector Stroke Color"
                    ).setValue(stroke);

                    s.property(
                        "ADBE Vector Stroke Width"
                    ).setValue(width);

                    s.property(
                        "ADBE Vector Stroke Line Cap"
                    ).setValue(2);

                    s.property(
                        "ADBE Vector Stroke Line Join"
                    ).setValue(2);

                }

            }

            function path(nome,pts,inTan,outTan){

                var l=base(nome);

                var s=new Shape();

                var vertices=[];
                var ins=[];
                var outs=[];

                for(var i=0;i<pts.length;i++){

                    vertices.push([
                        (pts[i][0]-256)*K,
                        (pts[i][1]-256)*K
                    ]);

                    ins.push([
                        inTan[i][0]*K,
                        inTan[i][1]*K
                    ]);

                    outs.push([
                        outTan[i][0]*K,
                        outTan[i][1]*K
                    ]);

                }

                s.vertices=vertices;
                s.inTangents=ins;
                s.outTangents=outs;
                s.closed=false;

                var p=contents(l).addProperty(
                    "ADBE Vector Shape - Group"
                );

                p.property(
                    "ADBE Vector Shape"
                ).setValue(s);

                estilo(l,null,AZ,25*K);

                return l;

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

            // ==============================
            // CIRCULO VERDE
            // ==============================

            var circulo=base("01_Circulo_Verde");

            var elipse=contents(circulo).addProperty(
                "ADBE Vector Shape - Ellipse"
            );

            elipse.property(
                "ADBE Vector Ellipse Size"
            ).setValue([456*K,456*K]);

            estilo(circulo,VD,AZ,8*K);

            anim(
                tr(circulo,"ADBE Scale"),
                0,[0,0],
                0.4,[100,100]
            );

            // ==============================
            // NUMERO 01
            // ==============================

            if(numero===1){

                var corpo=path(
                    "02_Numero_01_Corpo",

                    [
                        [209,190],
                        [256,149],
                        [256,359]
                    ],

                    [[0,0],[0,0],[0,0]],

                    [[0,0],[0,0],[0,0]]
                );

                var barra=path(
                    "03_Numero_01_Base",

                    [
                        [207,359],
                        [305,359]
                    ],

                    [[0,0],[0,0]],

                    [[0,0],[0,0]]
                );

                desenho(corpo,0.4,0.4);

                desenho(barra,0.8,0.2);

            }

            // ==============================
            // NUMERO 02
            // ==============================

            if(numero===2){

                var dois=path(
                    "02_Numero_02",

                    [
                        [190,199],
                        [322,199],
                        [190,359],
                        [322,359]
                    ],

                    [
                        [0,0],
                        [0,-70],
                        [0,-60],
                        [0,0]
                    ],

                    [
                        [0,-70],
                        [0,50],
                        [0,0],
                        [0,0]
                    ]
                );

                desenho(dois,0.4,0.6);

            }

            // ==============================
            // MARCADORES
            // ==============================

            comp.markerProperty.setValueAtTime(
                0,new MarkerValue("Entrada do circulo")
            );

            comp.markerProperty.setValueAtTime(
                0.4,new MarkerValue("Desenho do numero")
            );

            comp.markerProperty.setValueAtTime(
                1,new MarkerValue("Icone completo")
            );

            comp.time=1.5;

            return comp;

        }

        var numero1=criarIcone(1);
        var numero2=criarIcone(2);

        numero1.openInViewer();

        alert(
            "CELINA MOTION DESIGN\n\n"+
            "Marcadores 01 e 02 criados!\n\n"+
            "Duas composicoes independentes\n"+
            "Fundo transparente\n"+
            "Camadas vetoriais editaveis"
        );

    } catch(e){

        alert(
            "Erro: "+e.toString()+
            "\nLinha: "+e.line
        );

    } finally {

        app.endUndoGroup();

    }

})();
