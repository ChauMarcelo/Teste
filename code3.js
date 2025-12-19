gdjs.fase_322Code = {};
gdjs.fase_322Code.GDplayerObjects1= [];
gdjs.fase_322Code.GDplayerObjects2= [];
gdjs.fase_322Code.GDplayerObjects3= [];
gdjs.fase_322Code.GDchao_952Objects1= [];
gdjs.fase_322Code.GDchao_952Objects2= [];
gdjs.fase_322Code.GDchao_952Objects3= [];
gdjs.fase_322Code.GDchao_951Objects1= [];
gdjs.fase_322Code.GDchao_951Objects2= [];
gdjs.fase_322Code.GDchao_951Objects3= [];
gdjs.fase_322Code.GDportaObjects1= [];
gdjs.fase_322Code.GDportaObjects2= [];
gdjs.fase_322Code.GDportaObjects3= [];
gdjs.fase_322Code.GDgreciaObjects1= [];
gdjs.fase_322Code.GDgreciaObjects2= [];
gdjs.fase_322Code.GDgreciaObjects3= [];
gdjs.fase_322Code.GDtexto_956Objects1= [];
gdjs.fase_322Code.GDtexto_956Objects2= [];
gdjs.fase_322Code.GDtexto_956Objects3= [];
gdjs.fase_322Code.GDtexto_957Objects1= [];
gdjs.fase_322Code.GDtexto_957Objects2= [];
gdjs.fase_322Code.GDtexto_957Objects3= [];
gdjs.fase_322Code.GDtexto_958Objects1= [];
gdjs.fase_322Code.GDtexto_958Objects2= [];
gdjs.fase_322Code.GDtexto_958Objects3= [];
gdjs.fase_322Code.GDtexto_959Objects1= [];
gdjs.fase_322Code.GDtexto_959Objects2= [];
gdjs.fase_322Code.GDtexto_959Objects3= [];
gdjs.fase_322Code.GDtexto_9510Objects1= [];
gdjs.fase_322Code.GDtexto_9510Objects2= [];
gdjs.fase_322Code.GDtexto_9510Objects3= [];
gdjs.fase_322Code.GDtexto_9511Objects1= [];
gdjs.fase_322Code.GDtexto_9511Objects2= [];
gdjs.fase_322Code.GDtexto_9511Objects3= [];

gdjs.fase_322Code.conditionTrue_0 = {val:false};
gdjs.fase_322Code.condition0IsTrue_0 = {val:false};
gdjs.fase_322Code.condition1IsTrue_0 = {val:false};
gdjs.fase_322Code.condition2IsTrue_0 = {val:false};
gdjs.fase_322Code.conditionTrue_1 = {val:false};
gdjs.fase_322Code.condition0IsTrue_1 = {val:false};
gdjs.fase_322Code.condition1IsTrue_1 = {val:false};
gdjs.fase_322Code.condition2IsTrue_1 = {val:false};


gdjs.fase_322Code.eventsList0x72972c = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_322Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].flipX(false);
}
}}

}


}; //End of gdjs.fase_322Code.eventsList0x72972c
gdjs.fase_322Code.eventsList0x729a34 = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_322Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].flipX(true);
}
}}

}


}; //End of gdjs.fase_322Code.eventsList0x729a34
gdjs.fase_322Code.eventsList0x72965c = function(runtimeScene) {

{


gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
gdjs.fase_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
gdjs.fase_322Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{ //Subevents
gdjs.fase_322Code.eventsList0x72972c(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
gdjs.fase_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
gdjs.fase_322Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{ //Subevents
gdjs.fase_322Code.eventsList0x729a34(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
gdjs.fase_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
gdjs.fase_322Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}}

}


{

gdjs.fase_322Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_322Code.conditionTrue_1 = gdjs.fase_322Code.condition0IsTrue_0;
gdjs.fase_322Code.condition0IsTrue_1.val = false;
gdjs.fase_322Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_322Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_322Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_322Code.condition0IsTrue_1.val = true;
        gdjs.fase_322Code.GDplayerObjects1[k] = gdjs.fase_322Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_322Code.GDplayerObjects1.length = k;}if ( gdjs.fase_322Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_322Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_322Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_322Code.condition1IsTrue_1.val = true;
        gdjs.fase_322Code.GDplayerObjects1[k] = gdjs.fase_322Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_322Code.GDplayerObjects1.length = k;}}
gdjs.fase_322Code.conditionTrue_1.val = true && gdjs.fase_322Code.condition0IsTrue_1.val && gdjs.fase_322Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
{gdjs.evtsExt__efeito__passos.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


}; //End of gdjs.fase_322Code.eventsList0x72965c
gdjs.fase_322Code.eventsList0x72a26c = function(runtimeScene) {

{


{
}

}


{

gdjs.fase_322Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_322Code.GDplayerObjects2.length;i<l;++i) {
    if ( !(gdjs.fase_322Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving()) ) {
        gdjs.fase_322Code.condition0IsTrue_0.val = true;
        gdjs.fase_322Code.GDplayerObjects2[k] = gdjs.fase_322Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_322Code.GDplayerObjects2.length = k;}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_322Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].setAnimation(0);
}
}}

}


{

gdjs.fase_322Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_322Code.conditionTrue_1 = gdjs.fase_322Code.condition0IsTrue_0;
gdjs.fase_322Code.condition0IsTrue_1.val = false;
gdjs.fase_322Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_322Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_322Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_322Code.condition0IsTrue_1.val = true;
        gdjs.fase_322Code.GDplayerObjects2[k] = gdjs.fase_322Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_322Code.GDplayerObjects2.length = k;}if ( gdjs.fase_322Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_322Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_322Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_322Code.condition1IsTrue_1.val = true;
        gdjs.fase_322Code.GDplayerObjects2[k] = gdjs.fase_322Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_322Code.GDplayerObjects2.length = k;}}
gdjs.fase_322Code.conditionTrue_1.val = true && gdjs.fase_322Code.condition0IsTrue_1.val && gdjs.fase_322Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_322Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects2[i].setAnimation(1);
}
}}

}


{

gdjs.fase_322Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_322Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_322Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        gdjs.fase_322Code.condition0IsTrue_0.val = true;
        gdjs.fase_322Code.GDplayerObjects1[k] = gdjs.fase_322Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_322Code.GDplayerObjects1.length = k;}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_322Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.fase_322Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDplayerObjects1[i].setAnimation(2);
}
}}

}


}; //End of gdjs.fase_322Code.eventsList0x72a26c
gdjs.fase_322Code.eventsList0x72ab54 = function(runtimeScene) {

{


{
gdjs.fase_322Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
{gdjs.evtTools.camera.centerCameraWithinLimits(runtimeScene, (gdjs.fase_322Code.GDplayerObjects1.length !== 0 ? gdjs.fase_322Code.GDplayerObjects1[0] : null), 0, 0, 2560, 720, true, "", 1);
}}

}


}; //End of gdjs.fase_322Code.eventsList0x72ab54
gdjs.fase_322Code.eventsList0x72ad14 = function(runtimeScene) {

{


gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
gdjs.fase_322Code.condition0IsTrue_0.val = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "sons\\vento_2.wav", true, 10, 1);
}}

}


}; //End of gdjs.fase_322Code.eventsList0x72ad14
gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_322Code.GDplayerObjects1});gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDtexto_95956Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_95957Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_95958Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_95959Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_959510Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_959511Objects1Objects = Hashtable.newFrom({"texto_6": gdjs.fase_322Code.GDtexto_956Objects1, "texto_7": gdjs.fase_322Code.GDtexto_957Objects1, "texto_8": gdjs.fase_322Code.GDtexto_958Objects1, "texto_9": gdjs.fase_322Code.GDtexto_959Objects1, "texto_10": gdjs.fase_322Code.GDtexto_9510Objects1, "texto_11": gdjs.fase_322Code.GDtexto_9511Objects1});gdjs.fase_322Code.eventsList0x72af8c = function(runtimeScene) {

{


{
gdjs.fase_322Code.GDtexto_9510Objects2.createFrom(runtimeScene.getObjects("texto_10"));
gdjs.fase_322Code.GDtexto_9511Objects2.createFrom(runtimeScene.getObjects("texto_11"));
gdjs.fase_322Code.GDtexto_956Objects2.createFrom(runtimeScene.getObjects("texto_6"));
gdjs.fase_322Code.GDtexto_957Objects2.createFrom(runtimeScene.getObjects("texto_7"));
gdjs.fase_322Code.GDtexto_958Objects2.createFrom(runtimeScene.getObjects("texto_8"));
gdjs.fase_322Code.GDtexto_959Objects2.createFrom(runtimeScene.getObjects("texto_9"));
{for(var i = 0, len = gdjs.fase_322Code.GDtexto_956Objects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_956Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_957Objects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_957Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_958Objects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_958Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_959Objects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_959Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_9510Objects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_9510Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_9511Objects2.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_9511Objects2[i].hide();
}
}}

}


{

gdjs.fase_322Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_322Code.GDtexto_9510Objects1.createFrom(runtimeScene.getObjects("texto_10"));
gdjs.fase_322Code.GDtexto_9511Objects1.createFrom(runtimeScene.getObjects("texto_11"));
gdjs.fase_322Code.GDtexto_956Objects1.createFrom(runtimeScene.getObjects("texto_6"));
gdjs.fase_322Code.GDtexto_957Objects1.createFrom(runtimeScene.getObjects("texto_7"));
gdjs.fase_322Code.GDtexto_958Objects1.createFrom(runtimeScene.getObjects("texto_8"));
gdjs.fase_322Code.GDtexto_959Objects1.createFrom(runtimeScene.getObjects("texto_9"));

gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
gdjs.fase_322Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDplayerObjects1Objects, gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDtexto_95956Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_95957Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_95958Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_95959Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_959510Objects1ObjectsGDgdjs_46fase_95322Code_46GDtexto_959511Objects1Objects, false, runtimeScene, false);
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_322Code.GDtexto_9510Objects1 */
/* Reuse gdjs.fase_322Code.GDtexto_9511Objects1 */
/* Reuse gdjs.fase_322Code.GDtexto_956Objects1 */
/* Reuse gdjs.fase_322Code.GDtexto_957Objects1 */
/* Reuse gdjs.fase_322Code.GDtexto_958Objects1 */
/* Reuse gdjs.fase_322Code.GDtexto_959Objects1 */
{for(var i = 0, len = gdjs.fase_322Code.GDtexto_956Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_956Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_957Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_957Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_958Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_958Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_959Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_959Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_9510Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_9510Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_322Code.GDtexto_9511Objects1.length ;i < len;++i) {
    gdjs.fase_322Code.GDtexto_9511Objects1[i].hide(false);
}
}}

}


}; //End of gdjs.fase_322Code.eventsList0x72af8c
gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_322Code.GDplayerObjects1});gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDportaObjects1Objects = Hashtable.newFrom({"porta": gdjs.fase_322Code.GDportaObjects1});gdjs.fase_322Code.eventsList0x5b7a18 = function(runtimeScene) {

{



}


{


gdjs.fase_322Code.eventsList0x72965c(runtimeScene);
}


{


gdjs.fase_322Code.eventsList0x72a26c(runtimeScene);
}


{



}


{


gdjs.fase_322Code.eventsList0x72ab54(runtimeScene);
}


{


gdjs.fase_322Code.eventsList0x72ad14(runtimeScene);
}


{


gdjs.fase_322Code.eventsList0x72af8c(runtimeScene);
}


{

gdjs.fase_322Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_322Code.GDportaObjects1.createFrom(runtimeScene.getObjects("porta"));

gdjs.fase_322Code.condition0IsTrue_0.val = false;
{
gdjs.fase_322Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDplayerObjects1Objects, gdjs.fase_322Code.mapOfGDgdjs_46fase_95322Code_46GDportaObjects1Objects, false, runtimeScene, false);
}if (gdjs.fase_322Code.condition0IsTrue_0.val) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "escolha 2", false);
}}

}


}; //End of gdjs.fase_322Code.eventsList0x5b7a18


gdjs.fase_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase_322Code.GDplayerObjects1.length = 0;
gdjs.fase_322Code.GDplayerObjects2.length = 0;
gdjs.fase_322Code.GDplayerObjects3.length = 0;
gdjs.fase_322Code.GDchao_952Objects1.length = 0;
gdjs.fase_322Code.GDchao_952Objects2.length = 0;
gdjs.fase_322Code.GDchao_952Objects3.length = 0;
gdjs.fase_322Code.GDchao_951Objects1.length = 0;
gdjs.fase_322Code.GDchao_951Objects2.length = 0;
gdjs.fase_322Code.GDchao_951Objects3.length = 0;
gdjs.fase_322Code.GDportaObjects1.length = 0;
gdjs.fase_322Code.GDportaObjects2.length = 0;
gdjs.fase_322Code.GDportaObjects3.length = 0;
gdjs.fase_322Code.GDgreciaObjects1.length = 0;
gdjs.fase_322Code.GDgreciaObjects2.length = 0;
gdjs.fase_322Code.GDgreciaObjects3.length = 0;
gdjs.fase_322Code.GDtexto_956Objects1.length = 0;
gdjs.fase_322Code.GDtexto_956Objects2.length = 0;
gdjs.fase_322Code.GDtexto_956Objects3.length = 0;
gdjs.fase_322Code.GDtexto_957Objects1.length = 0;
gdjs.fase_322Code.GDtexto_957Objects2.length = 0;
gdjs.fase_322Code.GDtexto_957Objects3.length = 0;
gdjs.fase_322Code.GDtexto_958Objects1.length = 0;
gdjs.fase_322Code.GDtexto_958Objects2.length = 0;
gdjs.fase_322Code.GDtexto_958Objects3.length = 0;
gdjs.fase_322Code.GDtexto_959Objects1.length = 0;
gdjs.fase_322Code.GDtexto_959Objects2.length = 0;
gdjs.fase_322Code.GDtexto_959Objects3.length = 0;
gdjs.fase_322Code.GDtexto_9510Objects1.length = 0;
gdjs.fase_322Code.GDtexto_9510Objects2.length = 0;
gdjs.fase_322Code.GDtexto_9510Objects3.length = 0;
gdjs.fase_322Code.GDtexto_9511Objects1.length = 0;
gdjs.fase_322Code.GDtexto_9511Objects2.length = 0;
gdjs.fase_322Code.GDtexto_9511Objects3.length = 0;

gdjs.fase_322Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['fase_322Code'] = gdjs.fase_322Code;
