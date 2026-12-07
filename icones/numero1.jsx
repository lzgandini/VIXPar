
(function () {

    app.beginUndoGroup("Celina - Numero 01");

    try {

        if (!app.project) app.newProject();

        var AZ = [31/255,43/255,94/255];
        var VD = [205/255,215/255,42/255];

        var K = 1.25;

        // ======================================
        // CONFIGURACOES TEMPORAIS
        // DUR: duracao da composicao.
        // DUR_ANIM: tempo para concluir o icone.
        // ======================================
        var DUR = 30;
        var DUR_ANIM = 3;
        var FPS = 59.94;
        var CIRCULO_INICIO = 0;
        var CIRCULO_DURACAO = 0.4;
        var CORPO_INICIO = 0.4;
        var CORPO_DURACAO = 0.4;
        var BASE_INICIO = 0.8;
        var BASE_DURACAO = 0.2;
        var FIM_BASE = Math.max(CIRCULO_INICIO+CIRCULO_DURACAO,
            CORPO_INICIO+CORPO_DURACAO, BASE_INICIO+BASE_DURACAO);
        if (DUR <= 1/FPS || DUR_ANIM <= 0 || DUR_ANIM > DUR || FIM_BASE <= 0) throw new Error("Duracao invalida.");
        var FIM_VISIVEL = (Math.ceil(DUR*FPS)-1)/FPS;
        var FIM_ANIM = Math.min(DUR_ANIM,FIM_VISIVEL);
        var TEMPO = FIM_ANIM/FIM_BASE;

        var comp = app.project.items.addComp(
            "CELINA_ICO_Numero_01_Anim" + DUR_ANIM + "s_Comp" + DUR + "s_V4",
            1920,1080,1,DUR,FPS
        );

        // ======================================
        // FUNCOES AUXILIARES
        // ======================================

        function tr(l,p) {

            return l.property(
                "ADBE Transform Group"
            ).property(p);

        }

        function anim(p,t1,v1,t2,v2) {

            p.setValueAtTime(t1*TEMPO,v1);
            p.setValueAtTime(t2*TEMPO,v2);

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

            tr(l,"ADBE Position").setValue([960,540]);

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

        function estilo(l,fill,width){

            if(fill!==null){

                var f=contents(l).addProperty(
                    "ADBE Vector Graphic - Fill"
                );

                f.property(
                    "ADBE Vector Fill Color"
                ).setValue(fill);

            }

            var s=contents(l).addProperty(
                "ADBE Vector Graphic - Stroke"
            );

            s.property(
                "ADBE Vector Stroke Color"
            ).setValue(AZ);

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

        function path(nome,pts){

            var l=base(nome);

            var s=new Shape();

            var vertices=[];
            var tan=[];

            for(var i=0;i<pts.length;i++){

                vertices.push([
                    (pts[i][0]-256)*K,
                    (pts[i][1]-256)*K
                ]);

                tan.push([0,0]);

            }

            s.vertices=vertices;
            s.inTangents=tan;
            s.outTangents=tan;
            s.closed=false;

            var p=contents(l).addProperty(
                "ADBE Vector Shape - Group"
            );

            p.property(
                "ADBE Vector Shape"
            ).setValue(s);

            estilo(l,null,25*K);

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

            l.inPoint=t*TEMPO;

        }

        // ======================================
        // 01. CIRCULO VERDE
        // ======================================

        var circulo=base("01_Circulo_Verde");

        var elipse=contents(circulo).addProperty(
            "ADBE Vector Shape - Ellipse"
        );

        elipse.property(
            "ADBE Vector Ellipse Size"
        ).setValue([456*K,456*K]);

        estilo(circulo,VD,8*K);

        anim(
            tr(circulo,"ADBE Scale"),
            CIRCULO_INICIO,[0,0],
            CIRCULO_INICIO+CIRCULO_DURACAO,[100,100]
        );

        // ======================================
        // 02. CORPO DO NUMERO 1
        // ======================================

        var corpo=path(
            "02_Numero_01_Corpo",

            [
                [209,190],
                [256,149],
                [256,359]
            ]

        );

        desenho(corpo,CORPO_INICIO,CORPO_DURACAO);

        // ======================================
        // 03. BASE DO NUMERO 1
        // ======================================

        var barra=path(
            "03_Numero_01_Base",

            [
                [207,359],
                [305,359]
            ]

        );

        desenho(barra,BASE_INICIO,BASE_DURACAO);

        // ======================================
        // 04. MARCADORES
        // ======================================

        comp.markerProperty.setValueAtTime(
            CIRCULO_INICIO*TEMPO,new MarkerValue("Entrada do circulo")
        );

        comp.markerProperty.setValueAtTime(
            CORPO_INICIO*TEMPO,new MarkerValue("Desenho do numero")
        );

        comp.markerProperty.setValueAtTime(
            FIM_ANIM,new MarkerValue("Icone completo")
        );

        comp.markerProperty.setValueAtTime(BASE_INICIO*TEMPO,new MarkerValue("Desenho da base"));

        comp.openInViewer();

        comp.time=FIM_ANIM;

        alert(
            "CELINA MOTION DESIGN\n\n"+
            "Marcador 01 criado com sucesso!\n"+
            "Duracao da composicao: "+DUR+" segundos\n"+
            "Animacao completa em: "+DUR_ANIM+" segundos\n"+
            "Fundo transparente"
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
