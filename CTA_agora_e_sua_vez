
(function () {

    app.beginUndoGroup("Celina - CTA Agora e Sua Vez");

    try {

        if (!app.project) app.newProject();

        // ==========================================
        // 01. CONFIGURACOES GERAIS
        // ==========================================

        var W = 1920;
        var H = 1080;
        var DUR = 4;
        var FPS = 59.94;
        var K = 2;

        var FONT_REG = "NeoSansPro-Regular";
        var FONT_BOLD = "NeoSansPro-Bold";

        // PALETA CELINA

        var AZ = [31/255,43/255,94/255];
        var VD = [205/255,215/255,42/255];
        var LR = [230/255,83/255,26/255];
        var BR = [1,1,1];
        var BG = [238/255,240/255,250/255];

        // ==========================================
        // 02. COMPOSICAO
        // ==========================================

        var pasta = app.project.items.addFolder(
            "CELINA_CTA_Agora_E_Sua_Vez"
        );

        var comp = app.project.items.addComp(
            "CELINA_CTA_Convite_Acao_02",
            W,H,1,DUR,FPS
        );

        comp.parentFolder = pasta;
        comp.bgColor = BG;

        // ==========================================
        // 03. FUNCOES AUXILIARES
        // ==========================================

        function tr(l,p){

            return l.property(
                "ADBE Transform Group"
            ).property(p);

        }

        function xy(x,y){

            return [x*K,y*K];

        }

        function marker(t,txt){

            comp.markerProperty.setValueAtTime(
                t,new MarkerValue(txt)
            );

        }

        function expressao(p,txt){

            if(p && p.canSetExpression){

                p.expression = txt;

            }

        }

        // ==========================================
        // 04. CONTROLADOR GLOBAL
        // ==========================================

        var ctrl = comp.layers.addNull();

        ctrl.name = "CTRL_Celina";
        ctrl.guideLayer = true;
        ctrl.label = 9;

        function efeito(nome,tipo,valor){

            var f = ctrl.property(
                "ADBE Effect Parade"
            ).addProperty(tipo);

            f.name = nome;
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

        function checkbox(nome,v){

            efeito(
                nome,
                "ADBE Checkbox Control",
                v
            );

        }

        // CORES GLOBAIS

        controleCor("Azul",AZ);
        controleCor("Verde",VD);
        controleCor("Laranja",LR);
        controleCor("Branco",BR);
        controleCor("Background",BG);

        // GEOMETRIA

        slider("Largura Card",1600);
        slider("Altura Card",700);
        slider("Arredondamento Card",48);
        slider("Largura Destaque",18);
        slider("Altura Destaque",260);
        slider("Diametro Circulo",332);
        slider("Espessura Seta",18);

        // TIPOGRAFIA

        slider("Tamanho Agora e",132);
        slider("Tamanho Sua Vez",198);
        slider("Deslocamento Texto",60);

        // SINCRONIZACAO

        slider("Inicio Card",0);
        slider("Duracao Card",0.5);

        slider("Inicio Destaque",0.4);
        slider("Duracao Destaque",0.5);

        slider("Inicio Agora e",0.4);
        slider("Duracao Agora e",0.5);

        slider("Inicio Sua Vez",0.8);
        slider("Duracao Sua Vez",0.5);

        slider("Inicio Circulo",1.1);
        slider("Duracao Circulo",0.4);

        slider("Inicio Seta",1.5);
        slider("Duracao Seta",0.5);

        slider("Inicio Impulso",2);
        slider("Duracao Impulso",0.3);
        slider("Intensidade Impulso",20);

        // VISIBILIDADE

        checkbox("Exibir Background",1);
        checkbox("Exibir Destaque",1);
        checkbox("Animar Impulso",1);

        // ==========================================
        // 05. EXPRESSOES GLOBAIS
        // ==========================================

        function ce(nome){

            return 'thisComp.layer("CTRL_Celina")'+
                   '.effect("'+nome+'")(1)';

        }

        function getCor(nome){

            if(nome==="Azul") return AZ;
            if(nome==="Verde") return VD;
            if(nome==="Laranja") return LR;
            if(nome==="Branco") return BR;

            return BG;

        }

        function cor(p,nome){

            var c = getCor(nome);

            p.setValue(
                [c[0],c[1],c[2],1]
            );

            expressao(p,ce(nome));

        }

        function progresso(inicio,duracao){

            return (

                'var t='+ce(inicio)+';\n'+

                'var d=Math.max(0.01,'+
                ce(duracao)+');\n'+

                'var p=ease(time,t,t+d,0,1);\n'

            );

        }

        // ==========================================
        // 06. CONSTRUCAO VETORIAL
        // ==========================================

        function base(nome,x,y){

            var l = comp.layers.addShape();

            l.name = nome;

            tr(l,"ADBE Anchor Point").setValue(
                [0,0]
            );

            tr(l,"ADBE Position").setValue(
                xy(x,y)
            );

            var g = l.property(
                "ADBE Root Vectors Group"
            ).addProperty(
                "ADBE Vector Group"
            );

            g.name = nome;

            return l;

        }

        function contents(l){

            return l.property(
                "ADBE Root Vectors Group"
            ).property(1).property(
                "ADBE Vectors Group"
            );

        }

        function estilo(l,fill,stroke,sw){

            if(fill!==null){

                var f = contents(l).addProperty(
                    "ADBE Vector Graphic - Fill"
                );

                cor(

                    f.property(
                        "ADBE Vector Fill Color"
                    ),

                    fill

                );

            }

            if(stroke!==null){

                var s = contents(l).addProperty(
                    "ADBE Vector Graphic - Stroke"
                );

                cor(

                    s.property(
                        "ADBE Vector Stroke Color"
                    ),

                    stroke

                );

                s.property(
                    "ADBE Vector Stroke Width"
                ).setValue(sw);

                s.property(
                    "ADBE Vector Stroke Line Cap"
                ).setValue(2);

                s.property(
                    "ADBE Vector Stroke Line Join"
                ).setValue(2);

            }

        }

        function rect(nome,x,y,w,h,r,fill){

            var l = base(

                nome,

                x+w/2,
                y+h/2

            );

            var p = contents(l).addProperty(
                "ADBE Vector Shape - Rect"
            );

            p.property(
                "ADBE Vector Rect Size"
            ).setValue([w*K,h*K]);

            p.property(
                "ADBE Vector Rect Roundness"
            ).setValue(r*K);

            estilo(l,fill,null,0);

            return l;

        }

        function circle(nome,x,y,r,fill){

            var l = base(nome,x,y);

            var p = contents(l).addProperty(
                "ADBE Vector Shape - Ellipse"
            );

            p.property(
                "ADBE Vector Ellipse Size"
            ).setValue([r*2*K,r*2*K]);

            estilo(l,fill,null,0);

            return l;

        }

        function path(nome,pts,stroke,sw){

            var l = base(nome,745,270);

            var s = new Shape();

            var vertices = [];
            var tan = [];

            for(var i=0;i<pts.length;i++){

                vertices.push([
                    pts[i][0]*K,
                    pts[i][1]*K
                ]);

                tan.push([0,0]);

            }

            s.vertices = vertices;
            s.inTangents = tan;
            s.outTangents = tan;
            s.closed = false;

            var p = contents(l).addProperty(
                "ADBE Vector Shape - Group"
            );

            p.property(
                "ADBE Vector Shape"
            ).setValue(s);

            estilo(l,null,stroke,sw);

            return l;

        }

        // ==========================================
        // 07. TIPOGRAFIA
        // ==========================================

        function texto(nome,txt,x,y,size,bold,c){

            var l = comp.layers.addText(txt);

            l.name = nome;

            var p = l.property(
                "ADBE Text Properties"
            ).property(
                "ADBE Text Document"
            );

            var td = p.value;

            td.font = bold ?
                FONT_BOLD :
                FONT_REG;

            td.fontSize = size*K;

            td.applyFill = true;
            td.fillColor = getCor(c);
            td.applyStroke = false;

            td.justification =
                ParagraphJustification.LEFT_JUSTIFY;

            p.setValue(td);

            tr(l,"ADBE Anchor Point").setValue(
                [0,0]
            );

            tr(l,"ADBE Position").setValue(
                xy(x,y)
            );

            var fx = l.property(
                "ADBE Effect Parade"
            ).addProperty("ADBE Fill");

            fx.name = "Cor Global";

            var fc = fx.property(
                "ADBE Fill-0002"
            );

            expressao(fc,ce(c));

            return l;

        }

        function entradaTexto(l,inicio,duracao){

            expressao(

                tr(l,"ADBE Position"),

                progresso(inicio,duracao)+

                'var y=(1-p)*'+
                ce("Deslocamento Texto")+';\n'+

                '[value[0],value[1]+y];'

            );

            expressao(

                tr(l,"ADBE Opacity"),

                progresso(inicio,duracao)+

                'p*100;'

            );

        }

        function tamanhoTexto(l,controle){

            var p = l.property(
                "ADBE Text Properties"
            ).property(
                "ADBE Text Document"
            );

            expressao(

                p,

                'text.sourceText.style'+

                '.setFontSize(Math.max(1,'+
                ce(controle)+'))'+

                '.setText(value.toString());'

            );

        }

        // ==========================================
        // 08. BACKGROUND NEUTRO
        // ==========================================

        var fundo = rect(

            "01_BG_Neutro",

            0,0,960,540,0,

            "Background"

        );

        expressao(

            tr(fundo,"ADBE Opacity"),

            ce("Exibir Background")+
            "==1?100:0;"

        );

        fundo.locked = true;

        // ==========================================
        // 09. CARD AZUL
        // ==========================================

        var card = rect(

            "02_Card_Azul",

            80,95,800,350,24,

            "Azul"

        );

        var cardRect = contents(card).property(
            "ADBE Vector Shape - Rect"
        );

        expressao(

            cardRect.property(
                "ADBE Vector Rect Size"
            ),

            progresso("Inicio Card","Duracao Card")+

            'var w=Math.max(1,'+
            ce("Largura Card")+');\n'+

            'var h=Math.max(1,'+
            ce("Altura Card")+');\n'+

            '[w*p,h];'

        );

        expressao(

            cardRect.property(
                "ADBE Vector Rect Roundness"
            ),

            'Math.max(0,'+
            ce("Arredondamento Card")+');'

        );

        expressao(

            tr(card,"ADBE Opacity"),

            'time<='+ce("Inicio Card")+
            '?0:100;'

        );

        // ==========================================
        // 10. DESTAQUE LARANJA
        // ==========================================

        var destaque = rect(

            "03_Destaque_Laranja",

            80,205,9,130,4,

            "Laranja"

        );

        var destaqueRect =
            contents(destaque).property(
                "ADBE Vector Shape - Rect"
            );

        expressao(

            destaqueRect.property(
                "ADBE Vector Rect Size"
            ),

            progresso(
                "Inicio Destaque",
                "Duracao Destaque"
            )+

            'var w=Math.max(1,'+
            ce("Largura Destaque")+');\n'+

            'var h=Math.max(0,'+
            ce("Altura Destaque")+');\n'+

            '[w,h*p];'

        );

        expressao(

            tr(destaque,"ADBE Position"),

            'var c=thisComp.layer("02_Card_Azul");\n'+

            'var w=c.content(1)'+
            '.content("ADBE Vector Shape - Rect")'+
            '.size[0];\n'+

            'var dw='+ce("Largura Destaque")+';\n'+

            '[c.transform.position[0]-w/2+dw/2,'+
            'value[1]];'

        );

        expressao(

            tr(destaque,"ADBE Opacity"),

            progresso(
                "Inicio Destaque",
                "Duracao Destaque"
            )+

            ce("Exibir Destaque")+
            '==1 && p>0?100:0;'

        );

        // ==========================================
        // 11. TEXTO AGORA E
        // ==========================================

        var texto1 = texto(

            "04_TXT_Agora_e",

            "Agora \u00E9",

            150,235,

            66,false,"Branco"

        );

        entradaTexto(

            texto1,

            "Inicio Agora e",

            "Duracao Agora e"

        );

        tamanhoTexto(

            texto1,

            "Tamanho Agora e"

        );

        // ==========================================
        // 12. TEXTO SUA VEZ
        // ==========================================

        var texto2 = texto(

            "05_TXT_Sua_Vez",

            "sua vez!",

            150,335,

            99,true,"Verde"

        );

        entradaTexto(

            texto2,

            "Inicio Sua Vez",

            "Duracao Sua Vez"

        );

        tamanhoTexto(

            texto2,

            "Tamanho Sua Vez"

        );

        // ==========================================
        // 13. CIRCULO VERDE
        // ==========================================

        var circulo = circle(

            "06_Circulo_Verde",

            745,270,83,

            "Verde"

        );

        var elipse = contents(circulo).property(
            "ADBE Vector Shape - Ellipse"
        );

        expressao(

            elipse.property(
                "ADBE Vector Ellipse Size"
            ),

            'var d=Math.max(1,'+
            ce("Diametro Circulo")+');\n'+

            '[d,d];'

        );

        expressao(

            tr(circulo,"ADBE Scale"),

            progresso(
                "Inicio Circulo",
                "Duracao Circulo"
            )+

            '[p*100,p*100];'

        );

        // ==========================================
        // 14. CONTROLADOR DA SETA
        // ==========================================

        var ctrlSeta = comp.layers.addNull();

        ctrlSeta.name = "CTRL_Seta";
        ctrlSeta.guideLayer = true;
        ctrlSeta.label = 9;

        tr(ctrlSeta,"ADBE Anchor Point").setValue(
            [0,0]
        );

        tr(ctrlSeta,"ADBE Position").setValue(
            xy(745,270)
        );

        expressao(

            tr(ctrlSeta,"ADBE Position"),

            'var t='+ce("Inicio Impulso")+';\n'+

            'var d=Math.max(0.01,'+
            ce("Duracao Impulso")+');\n'+

            'var a='+ce("Intensidade Impulso")+';\n'+

            'var ligado='+ce("Animar Impulso")+';\n'+

            'var x=0;\n'+

            'if(ligado==1){\n'+

            'if(time<=t+d/2){\n'+

            'x=ease(time,t,t+d/2,0,a);\n'+

            '}else{\n'+

            'x=ease(time,t+d/2,t+d,a,0);\n'+

            '}\n'+

            '}\n'+

            '[value[0]+x,value[1]];'

        );

        // ==========================================
        // 15. SETA VETORIAL
        // ==========================================

        var haste = path(

            "07_Seta_Haste",

            [
                [-43,0],
                [39,0]
            ],

            "Azul",18

        );

        var ponta = path(

            "08_Seta_Ponta",

            [
                [5,-35],
                [40,0],
                [5,35]
            ],

            "Azul",18

        );

        function prepararSeta(l){

            l.setParentWithJump(ctrlSeta);

            tr(l,"ADBE Position").setValue(
                [0,0]
            );

            var s = contents(l).property(
                "ADBE Vector Graphic - Stroke"
            );

            expressao(

                s.property(
                    "ADBE Vector Stroke Width"
                ),

                'Math.max(0,'+
                ce("Espessura Seta")+');'

            );

        }

        prepararSeta(haste);
        prepararSeta(ponta);

        // ==========================================
        // 16. TRIM PATHS
        // ==========================================

        function desenhoSeta(l,inicio,fim){

            var trim = contents(l).addProperty(
                "ADBE Vector Filter - Trim"
            );

            // Posiciona Trim Paths antes do Stroke.

            trim.moveTo(2);

            trim = contents(l).property(
                "ADBE Vector Filter - Trim"
            );

            expressao(

                trim.property(
                    "ADBE Vector Trim End"
                ),

                'var t='+ce("Inicio Seta")+';\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Seta")+');\n'+

                'ease(time,t+d*'+inicio+
                ',t+d*'+fim+',0,100);'

            );

            expressao(

                tr(l,"ADBE Opacity"),

                'var t='+ce("Inicio Seta")+';\n'+

                'var d=Math.max(0.01,'+
                ce("Duracao Seta")+');\n'+

                'time<=t+d*'+inicio+'?0:100;'

            );

        }

        // A haste representa aproximadamente 45%
        // do comprimento total da seta.

        desenhoSeta(haste,0,0.45);
        desenhoSeta(ponta,0.45,1);

        // ==========================================
        // 17. ORGANIZACAO VISUAL
        // ==========================================

        ctrl.moveToBeginning();

        texto1.label = 8;
        texto2.label = 8;

        card.label = 1;
        destaque.label = 1;
        circulo.label = 1;
        haste.label = 1;
        ponta.label = 1;

        // ==========================================
        // 18. MARCADORES DA TIMELINE
        // ==========================================

        marker(0,"Entrada Card");

        marker(0.4,"Agora e / Destaque");

        marker(0.8,"Sua vez");

        marker(1.1,"Circulo verde");

        marker(1.5,"Desenho da seta");

        marker(2,"Impulso direcional");

        marker(2.3,"CTA completo");

        // ==========================================
        // 19. FINALIZACAO
        // ==========================================

        comp.openInViewer();

        comp.time = 2.5;

        alert(

            "CELINA MOTION DESIGN\n\n"+

            "CTA - Agora e sua vez!\n"+

            "Opcao 02 criada com sucesso.\n\n"+

            "Resolucao: 1920 x 1080\n"+

            "Taxa: 59.94 fps\n"+

            "Duracao: 10 segundos\n\n"+

            "Camadas vetoriais editaveis\n"+

            "Textos editaveis\n"+

            "Controles globais incluidos\n\n"+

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
