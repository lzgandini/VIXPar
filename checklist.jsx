
(function () {

    app.beginUndoGroup("Celina - Checklist Fiscal V02");

    try {

        if (!app.project) app.newProject();

        // ==========================================
        // 01. CONFIGURACOES GERAIS
        // ==========================================

        var W = 1920;
        var H = 1080;
        var DUR = 38;
        var FPS = 59.94;
        var K = 2;

        var FONT_REG = "NeoSansPro-Regular";
        var FONT_BOLD = "NeoSansPro-Bold";

        var AZ = [31/255,43/255,94/255];
        var VD = [205/255,215/255,42/255];
        var LR = [230/255,83/255,26/255];
        var BR = [1,1,1];
        var NT = [213/255,219/255,232/255];
        var BG = [238/255,240/255,250/255];

        // TEMPOS ATUALIZADOS

        var INICIO_01 = 1.0;
        var INICIO_02 = 8.4;
        var INICIO_03 = 16.3;

        var CHECK_01 = 7.0;
        var CHECK_02 = 15.5;
        var CHECK_03 = 28.8;

        var DUR_ENTRADA = 0.5;
        var DUR_CHECK = 0.5;

        var pasta = app.project.items.addFolder(
            "CELINA_Checklist_Fiscal_V02"
        );

        var comp = app.project.items.addComp(
            "CELINA_Checklist_Conferencia_Fiscal_V02",
            W,H,1,DUR,FPS
        );

        comp.parentFolder = pasta;

        // ==========================================
        // 02. FUNCOES AUXILIARES
        // ==========================================

        function tr(l,p){

            return l.property(
                "ADBE Transform Group"
            ).property(p);

        }

        function xy(x,y){

            return [x*K,y*K];

        }

        function anim(p,t1,v1,t2,v2){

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

                        a.push(new KeyframeEase(0,60));
                        b.push(new KeyframeEase(0,60));

                    }

                    p.setTemporalEaseAtKey(i,a,b);

                } catch(easeError){}

            }

        }

        function fade(l,t,d){

            anim(
                tr(l,"ADBE Opacity"),
                t,0,t+d,100
            );

        }

        function marker(t,txt){

            comp.markerProperty.setValueAtTime(
                t,new MarkerValue(txt)
            );

        }

        // ==========================================
        // 03. CONTROLADOR GLOBAL
        // ==========================================

        var ctrl=comp.layers.addNull();

        ctrl.name="CTRL_Celina";
        ctrl.guideLayer=true;

        function efeito(nome,tipo,valor){

            var f=ctrl.property(
                "ADBE Effect Parade"
            ).addProperty(tipo);

            f.name=nome;
            f.property(1).setValue(valor);

        }

        function controleCor(nome,c){

            efeito(
                nome,
                "ADBE Color Control",
                [c[0],c[1],c[2],1]
            );

        }

        function slider(nome,v){

            efeito(
                nome,
                "ADBE Slider Control",
                v
            );

        }

        controleCor("Azul",AZ);
        controleCor("Verde",VD);
        controleCor("Laranja",LR);
        controleCor("Branco",BR);
        controleCor("Cinza",NT);
        controleCor("Background",BG);

        // SINCRONIZACAO ATUALIZADA

        slider("Inicio Etapa 01",INICIO_01);
        slider("Inicio Etapa 02",INICIO_02);
        slider("Inicio Etapa 03",INICIO_03);

        slider("Check Etapa 01",CHECK_01);
        slider("Check Etapa 02",CHECK_02);
        slider("Check Etapa 03",CHECK_03);

        slider("Duracao Entrada",DUR_ENTRADA);
        slider("Duracao Check",DUR_CHECK);

        slider("Deslocamento px",80);
        slider("Arredondamento Cards",16);
        slider("Contorno %",100);
        slider("Escala Documento %",100);

        function ce(nome){

            return 'thisComp.layer("CTRL_Celina")'+
                   '.effect("'+nome+'")(1)';

        }

        function getCor(nome){

            if(nome==="Azul") return AZ;
            if(nome==="Verde") return VD;
            if(nome==="Laranja") return LR;
            if(nome==="Branco") return BR;
            if(nome==="Cinza") return NT;

            return BG;

        }

        function cor(prop,nome){

            var c=getCor(nome);

            prop.setValue(
                [c[0],c[1],c[2],1]
            );

            prop.expression=ce(nome);

        }

        // ==========================================
        // 04. EXPRESSOES DE ANIMACAO
        // ==========================================

        function opacidade(l,etapa,atraso){

            tr(l,"ADBE Opacity").expression=

                'var t='+ce("Inicio Etapa 0"+etapa)+
                '+'+atraso+';\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Entrada")+');\n'+

                'ease(time,t,t+d,0,100);';

        }

        function trimEtapa(l,etapa){

            var trim=contents(l).addProperty(
                "ADBE Vector Filter - Trim"
            );

            trim.property(
                "ADBE Vector Trim End"
            ).expression=

                'var t='+ce("Inicio Etapa 0"+etapa)+';\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Entrada")+');\n'+

                'ease(time,t,t+d,0,100);';

        }

        function trimCheck(l,etapa){

            var trim=contents(l).addProperty(
                "ADBE Vector Filter - Trim"
            );

            trim.property(
                "ADBE Vector Trim End"
            ).expression=

                'var t='+ce("Check Etapa 0"+etapa)+';\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Check")+');\n'+

                'ease(time,t,t+d,0,100);';

            tr(l,"ADBE Opacity").expression=

                'time<'+ce("Check Etapa 0"+etapa)+
                '?0:100;';

        }

        // ==========================================
        // 05. CONSTRUCAO VETORIAL
        // ==========================================

        function base(nome,x,y){

            var l=comp.layers.addShape();

            l.name=nome;

            tr(l,"ADBE Anchor Point").setValue([0,0]);

            tr(l,"ADBE Position").setValue(
                xy(x,y)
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

        function estilo(l,fill,stroke,w){

            if(fill!==null){

                var f=contents(l).addProperty(
                    "ADBE Vector Graphic - Fill"
                );

                cor(
                    f.property("ADBE Vector Fill Color"),
                    fill
                );

            }

            if(stroke!==null){

                var s=contents(l).addProperty(
                    "ADBE Vector Graphic - Stroke"
                );

                cor(
                    s.property("ADBE Vector Stroke Color"),
                    stroke
                );

                var sw=s.property(
                    "ADBE Vector Stroke Width"
                );

                sw.setValue(w*K);

                sw.expression=

                    'value*Math.max(0,'+
                    ce("Contorno %")+
                    ')/100;';

                s.property(
                    "ADBE Vector Stroke Line Cap"
                ).setValue(2);

                s.property(
                    "ADBE Vector Stroke Line Join"
                ).setValue(2);

            }

        }

        function rect(nome,x,y,w,h,r,fill,stroke,sw){

            var l=base(
                nome,
                x+w/2,
                y+h/2
            );

            var p=contents(l).addProperty(
                "ADBE Vector Shape - Rect"
            );

            p.property(
                "ADBE Vector Rect Size"
            ).setValue([w*K,h*K]);

            p.property(
                "ADBE Vector Rect Roundness"
            ).setValue(r*K);

            estilo(l,fill,stroke,sw);

            return l;

        }

        function circle(nome,x,y,r,fill,stroke,sw){

            var l=base(nome,x,y);

            var p=contents(l).addProperty(
                "ADBE Vector Shape - Ellipse"
            );

            p.property(
                "ADBE Vector Ellipse Size"
            ).setValue([2*r*K,2*r*K]);

            estilo(l,fill,stroke,sw);

            return l;

        }

        function path(nome,pts,closed,fill,stroke,sw){

            var l=base(nome,0,0);

            var s=new Shape();

            var vertices=[];
            var tan=[];

            for(var i=0;i<pts.length;i++){

                vertices.push(
                    xy(pts[i][0],pts[i][1])
                );

                tan.push([0,0]);

            }

            s.vertices=vertices;
            s.inTangents=tan;
            s.outTangents=tan;
            s.closed=closed;

            var p=contents(l).addProperty(
                "ADBE Vector Shape - Group"
            );

            p.property(
                "ADBE Vector Shape"
            ).setValue(s);

            estilo(l,fill,stroke,sw);

            return l;

        }

        // ==========================================
        // 06. TIPOGRAFIA
        // ==========================================

        function texto(nome,txt,x,y,size,bold,c,center){

            var l=comp.layers.addText(txt);

            l.name=nome;

            var p=l.property(
                "ADBE Text Properties"
            ).property(
                "ADBE Text Document"
            );

            var td=p.value;

            td.font=bold?FONT_BOLD:FONT_REG;
            td.fontSize=size*K;

            td.applyFill=true;
            td.fillColor=getCor(c);
            td.applyStroke=false;

            td.justification=center?

                ParagraphJustification.CENTER_JUSTIFY:

                ParagraphJustification.LEFT_JUSTIFY;

            p.setValue(td);

            tr(l,"ADBE Anchor Point").setValue([0,0]);

            tr(l,"ADBE Position").setValue(
                xy(x,y)
            );

            var fx=l.property(
                "ADBE Effect Parade"
            ).addProperty("ADBE Fill");

            fx.name="Cor Global";

            var fc=fx.property("ADBE Fill-0002");

            if(fc && fc.canSetExpression){

                fc.expression=ce(c);

            }

            return l;

        }

        // ==========================================
        // 07. BACKGROUND
        // ==========================================

        var fundo=rect(

            "BG_Neutro",

            0,0,960,540,0,

            "Background",null,0

        );

        fundo.locked=true;

        // ==========================================
        // 08. TITULO
        // ==========================================

        var titulo=texto(

            "TXT_Titulo",

            "Confer\u00EAncia do documento fiscal",

            480,56,30,true,"Azul",true

        );

        fade(titulo,0,0.5);

        anim(

            tr(titulo,"ADBE Position"),

            0,xy(480,76),

            0.5,xy(480,56)

        );

        // ==========================================
        // 09. CONTROLADOR DO DOCUMENTO
        // ==========================================

        var ctrlDoc=comp.layers.addNull();

        ctrlDoc.name="CTRL_Documento";
        ctrlDoc.guideLayer=true;

        tr(ctrlDoc,"ADBE Anchor Point").setValue([0,0]);

        tr(ctrlDoc,"ADBE Position").setValue(
            xy(236,294)
        );

        tr(ctrlDoc,"ADBE Scale").expression=

            'var s=Math.max(0,'+
            ce("Escala Documento %")+');\n'+

            '[s,s];';

        var partesDoc=[];

        function registrarDoc(l){

            partesDoc.push(l);

            return l;

        }

        // ==========================================
        // 10. DOCUMENTO FISCAL
        // ==========================================

        registrarDoc(path(

            "DOC_01_Base",

            [
                [100,102],
                [302,102],
                [372,172],
                [372,486],
                [100,486]
            ],

            true,"Branco","Azul",2.5

        ));

        registrarDoc(path(

            "DOC_02_Dobra",

            [
                [302,102],
                [302,172],
                [372,172]
            ],

            true,"Cinza","Azul",2.5

        ));

        registrarDoc(rect(

            "DOC_03_Destaque_Laranja",

            126,129,107,12,5,

            "Laranja",null,0

        ));

        // ==========================================
        // 11. CAMPOS DE CONFERENCIA
        // ==========================================

        function campo(etapa,y,h){

            var l=rect(

                "DOC_Campo_0"+etapa,

                124,y,224,h,5,

                "Background","Azul",2

            );

            var fc=contents(l).property(
                "ADBE Vector Graphic - Fill"
            ).property(
                "ADBE Vector Fill Color"
            );

            fc.expression=

                'var t='+ce("Inicio Etapa 0"+etapa)+';\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Entrada")+');\n'+

                'ease(time,t,t+d,'+
                ce("Background")+','+
                ce("Verde")+');';

            registrarDoc(l);

        }

        campo(1,185,55);
        campo(2,260,88);
        campo(3,368,86);

        function linhaDoc(nome,x1,y,x2){

            return registrarDoc(path(

                nome,

                [[x1,y],[x2,y]],

                false,null,"Azul",2

            ));

        }

        linhaDoc("DOC_Operacao_01",137,202,289);
        linhaDoc("DOC_Operacao_02",137,218,252);

        linhaDoc("DOC_Dados_01",137,279,326);
        linhaDoc("DOC_Dados_02",137,296,290);
        linhaDoc("DOC_Dados_03",137,313,326);
        linhaDoc("DOC_Dados_04",137,330,245);

        linhaDoc("DOC_Tributos_01",139,421,328);
        linhaDoc("DOC_Tributos_02",139,435,280);

        registrarDoc(texto(

            "DOC_TXT_CBS",

            "CBS",180,405,22,

            true,"Azul",true

        ));

        registrarDoc(texto(

            "DOC_TXT_IBS",

            "IBS",290,405,22,

            true,"Azul",true

        ));

        for(var i=0;i<partesDoc.length;i++){

            partesDoc[i].parent=ctrlDoc;

            fade(partesDoc[i],0.3,0.5);

        }

        // Entrada do documento

        anim(

            tr(ctrlDoc,"ADBE Position"),

            0.3,xy(236,344),

            0.8,xy(236,294)

        );

        // ==========================================
        // 12. CONEXOES ANIMADAS
        // ==========================================

        function conexao(etapa,y,pts){

            var l=path(

                "CONEXAO_0"+etapa,

                pts,

                false,null,"Azul",1.7

            );

            trimEtapa(l,etapa);

            tr(l,"ADBE Opacity").expression=

                'time<'+
                ce("Inicio Etapa 0"+etapa)+
                '?0:100;';

            var ponto=circle(

                "PONTO_0"+etapa,

                348,y,5,

                "Laranja",null,0

            );

            ponto.parent=ctrlDoc;

            // Preserva a posicao local correta
            // mesmo apos a entrada do documento.

            tr(ponto,"ADBE Position").setValue(
                xy(348-236,y-294)
            );

            tr(ponto,"ADBE Scale").expression=

                'var t='+ce("Inicio Etapa 0"+etapa)+';\n'+

                'var s=ease(time,t,t+0.25,0,100);\n'+

                '[s,s];';

            var p=contents(l).property(
                "ADBE Vector Shape - Group"
            ).property(
                "ADBE Vector Shape"
            );

            var exp=

                'var d=thisComp.layer("CTRL_Documento");\n'+

                'var a=d.toComp([(348-236)*2,'+
                (y-294)*2+']);\n'+

                'createPath([a';

            for(var j=1;j<pts.length;j++){

                exp+=',['+
                     pts[j][0]*K+','+
                     pts[j][1]*K+']';

            }

            exp+='],[],[],false);';

            p.expression=exp;

        }

        conexao(

            1,212,

            [
                [348,212],
                [415,212],
                [445,165],
                [480,165]
            ]

        );

        conexao(

            2,303,

            [
                [348,303],
                [480,303]
            ]

        );

        conexao(

            3,410,

            [
                [348,410],
                [415,410],
                [445,430],
                [480,430]
            ]

        );

        // ==========================================
        // 13. CONSTRUCAO DOS CALLOUTS
        // ==========================================

        function callout(etapa,y,tit,linhas){

            var prefixo="ETAPA_0"+etapa+"_";

            var grupo=comp.layers.addNull();

            grupo.name="CTRL_Etapa_0"+etapa;

            tr(grupo,"ADBE Anchor Point").setValue([0,0]);

            tr(grupo,"ADBE Position").setValue(
                xy(480,y)
            );

            // CARD AZUL

            var card=rect(

                prefixo+"Card",

                480,y,440,110,8,

                "Azul",null,0

            );

            var rr=contents(card).property(
                "ADBE Vector Shape - Rect"
            ).property(
                "ADBE Vector Rect Roundness"
            );

            rr.expression=

                'Math.max(0,Math.min(110,'+
                ce("Arredondamento Cards")+'));';

            // CAIXA DE CONFIRMACAO

            var checkBox=rect(

                prefixo+"Check_Box",

                495,y+13,36,36,5,

                "Azul","Verde",2

            );

            var checkFill=contents(checkBox).property(
                "ADBE Vector Graphic - Fill"
            ).property(
                "ADBE Vector Fill Color"
            );

            checkFill.expression=

                'var t='+ce("Check Etapa 0"+etapa)+';\n'+

                'ease(time,t,t+0.2,'+
                ce("Azul")+','+
                ce("Verde")+');';

            // CHECKMARK VETORIAL

            var check=path(

                prefixo+"Checkmark",

                [
                    [504,y+31],
                    [510,y+37],
                    [521,y+23]
                ],

                false,null,"Azul",3

            );

            trimCheck(check,etapa);

            // TITULO DO CARD

            var title=texto(

                prefixo+"Titulo",

                tit,

                545,y+38,

                23,true,"Verde",false

            );

            var elementos=[card,checkBox,title];

            // TEXTOS COMPLEMENTARES

            for(var j=0;j<linhas.length;j++){

                var l=texto(

                    prefixo+"Texto_0"+(j+1),

                    linhas[j],

                    503,y+70+j*21,

                    17,false,"Branco",false

                );

                l.parent=grupo;

                opacidade(l,etapa,0.9+j*0.3);

            }

            for(var k=0;k<elementos.length;k++){

                elementos[k].parent=grupo;

                opacidade(elementos[k],etapa,0.4);

            }

            check.parent=grupo;

            check.moveToBeginning();

            // ENTRADA HORIZONTAL DO CONJUNTO

            var pos=tr(grupo,"ADBE Position");

            pos.expression=

                'var t='+ce("Inicio Etapa 0"+etapa)+
                '+0.4;\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Entrada")+');\n'+

                'var x=ease(time,t,t+d,'+
                ce("Deslocamento px")+',0);\n'+

                '[value[0]+x,value[1]];';

        }

        // ==========================================
        // 14. ETAPA 01
        // ENTRADA: 1.0s
        // CHECK: 7.0s
        // ==========================================

        callout(

            1,111,

            "Identifique a opera\u00E7\u00E3o",

            [
                "Compra, manuten\u00E7\u00E3o ou transporte."
            ]

        );

        // ==========================================
        // 15. ETAPA 02
        // ENTRADA: 8.4s
        // CHECK: 15.5s
        // ==========================================

        callout(

            2,248,

            "Confira os dados",

            [
                "Empresas, descri\u00E7\u00E3o e valores."
            ]

        );

        // ==========================================
        // 16. ETAPA 03
        // ENTRADA: 16.3s
        // CHECK: 28.8s
        // ==========================================

        callout(

            3,385,

            "Verifique CBS e IBS",

            [
                "Presen\u00E7a e correspond\u00EAncia dos dados.",
                "Conforme orienta\u00E7\u00E3o do Fiscal."
            ]

        );

        // ==========================================
        // 17. MARCADORES ATUALIZADOS
        // ==========================================

        marker(0,"Abertura");

        marker(
            INICIO_01,
            "Etapa 01 - Identifique"
        );

        marker(
            CHECK_01,
            "Check 01"
        );

        marker(
            INICIO_02,
            "Etapa 02 - Confira"
        );

        marker(
            INICIO_03,
            "Etapa 03 - Verifique CBS e IBS"
        );

        marker(
            CHECK_02,
            "Check 02"
        );

        marker(
            CHECK_03,
            "Check 03"
        );

        marker(
            Math.max(CHECK_01,CHECK_02,CHECK_03)+DUR_CHECK,
            "Checklist completo"
        );

        // ==========================================
        // 18. FINALIZACAO
        // ==========================================

        ctrl.moveToBeginning();

        comp.openInViewer();

        comp.time=37;

        alert(

            "CELINA MOTION DESIGN\n\n"+

            "Checklist Fiscal V02 criado!\n\n"+

            "SINCRONIZACAO ATUALIZADA\n\n"+

            "Etapa 01: 1.0s / Check: 7.0s\n"+

            "Etapa 02: 8.4s / Check: 15.5s\n"+

            "Etapa 03: 16.3s / Check: 28.8s\n\n"+

            "Checklist completo: 29.3s\n"+

            "Duracao total: 38s\n\n"+

            "Selecione CTRL_Celina e pressione F3."

        );

    } catch(e){

        alert(

            "CELINA - Erro na execucao\n\n"+

            e.toString()+

            "\nLinha: "+e.line

        );

    } finally {

        app.endUndoGroup();

    }

})(); 
