gdjs.fase_323Code = {};
gdjs.fase_323Code.GDplayerObjects1= [];
gdjs.fase_323Code.GDplayerObjects2= [];
gdjs.fase_323Code.GDplayerObjects3= [];
gdjs.fase_323Code.GDchao_952Objects1= [];
gdjs.fase_323Code.GDchao_952Objects2= [];
gdjs.fase_323Code.GDchao_952Objects3= [];
gdjs.fase_323Code.GDchao_951Objects1= [];
gdjs.fase_323Code.GDchao_951Objects2= [];
gdjs.fase_323Code.GDchao_951Objects3= [];
gdjs.fase_323Code.GDportaObjects1= [];
gdjs.fase_323Code.GDportaObjects2= [];
gdjs.fase_323Code.GDportaObjects3= [];
gdjs.fase_323Code.GDbrilhoObjects1= [];
gdjs.fase_323Code.GDbrilhoObjects2= [];
gdjs.fase_323Code.GDbrilhoObjects3= [];
gdjs.fase_323Code.GDtexto_9512Objects1= [];
gdjs.fase_323Code.GDtexto_9512Objects2= [];
gdjs.fase_323Code.GDtexto_9512Objects3= [];
gdjs.fase_323Code.GDtexto_9513Objects1= [];
gdjs.fase_323Code.GDtexto_9513Objects2= [];
gdjs.fase_323Code.GDtexto_9513Objects3= [];
gdjs.fase_323Code.GDtexto_9514Objects1= [];
gdjs.fase_323Code.GDtexto_9514Objects2= [];
gdjs.fase_323Code.GDtexto_9514Objects3= [];
gdjs.fase_323Code.GDtexto_9515Objects1= [];
gdjs.fase_323Code.GDtexto_9515Objects2= [];
gdjs.fase_323Code.GDtexto_9515Objects3= [];
gdjs.fase_323Code.GDtexto_9516Objects1= [];
gdjs.fase_323Code.GDtexto_9516Objects2= [];
gdjs.fase_323Code.GDtexto_9516Objects3= [];
gdjs.fase_323Code.GDtexto_9517Objects1= [];
gdjs.fase_323Code.GDtexto_9517Objects2= [];
gdjs.fase_323Code.GDtexto_9517Objects3= [];

gdjs.fase_323Code.conditionTrue_0 = {val:false};
gdjs.fase_323Code.condition0IsTrue_0 = {val:false};
gdjs.fase_323Code.condition1IsTrue_0 = {val:false};
gdjs.fase_323Code.condition2IsTrue_0 = {val:false};
gdjs.fase_323Code.conditionTrue_1 = {val:false};
gdjs.fase_323Code.condition0IsTrue_1 = {val:false};
gdjs.fase_323Code.condition1IsTrue_1 = {val:false};
gdjs.fase_323Code.condition2IsTrue_1 = {val:false};


gdjs.fase_323Code.eventsList0x7391d4 = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_323Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].flipX(false);
}
}}

}


}; //End of gdjs.fase_323Code.eventsList0x7391d4
gdjs.fase_323Code.eventsList0x7394dc = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_323Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].flipX(true);
}
}}

}


}; //End of gdjs.fase_323Code.eventsList0x7394dc
gdjs.fase_323Code.eventsList0x739104 = function(runtimeScene) {

{


gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
gdjs.fase_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
gdjs.fase_323Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{ //Subevents
gdjs.fase_323Code.eventsList0x7391d4(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
gdjs.fase_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
gdjs.fase_323Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{ //Subevents
gdjs.fase_323Code.eventsList0x7394dc(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
gdjs.fase_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
gdjs.fase_323Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}}

}


{

gdjs.fase_323Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_323Code.conditionTrue_1 = gdjs.fase_323Code.condition0IsTrue_0;
gdjs.fase_323Code.condition0IsTrue_1.val = false;
gdjs.fase_323Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_323Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_323Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_323Code.condition0IsTrue_1.val = true;
        gdjs.fase_323Code.GDplayerObjects1[k] = gdjs.fase_323Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_323Code.GDplayerObjects1.length = k;}if ( gdjs.fase_323Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_323Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_323Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_323Code.condition1IsTrue_1.val = true;
        gdjs.fase_323Code.GDplayerObjects1[k] = gdjs.fase_323Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_323Code.GDplayerObjects1.length = k;}}
gdjs.fase_323Code.conditionTrue_1.val = true && gdjs.fase_323Code.condition0IsTrue_1.val && gdjs.fase_323Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
{gdjs.evtsExt__efeito__passos.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


}; //End of gdjs.fase_323Code.eventsList0x739104
gdjs.fase_323Code.eventsList0x739d14 = function(runtimeScene) {

{


{
}

}


{

gdjs.fase_323Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_323Code.GDplayerObjects2.length;i<l;++i) {
    if ( !(gdjs.fase_323Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving()) ) {
        gdjs.fase_323Code.condition0IsTrue_0.val = true;
        gdjs.fase_323Code.GDplayerObjects2[k] = gdjs.fase_323Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_323Code.GDplayerObjects2.length = k;}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_323Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].setAnimation(0);
}
}}

}


{

gdjs.fase_323Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_323Code.conditionTrue_1 = gdjs.fase_323Code.condition0IsTrue_0;
gdjs.fase_323Code.condition0IsTrue_1.val = false;
gdjs.fase_323Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_323Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_323Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_323Code.condition0IsTrue_1.val = true;
        gdjs.fase_323Code.GDplayerObjects2[k] = gdjs.fase_323Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_323Code.GDplayerObjects2.length = k;}if ( gdjs.fase_323Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_323Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_323Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_323Code.condition1IsTrue_1.val = true;
        gdjs.fase_323Code.GDplayerObjects2[k] = gdjs.fase_323Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_323Code.GDplayerObjects2.length = k;}}
gdjs.fase_323Code.conditionTrue_1.val = true && gdjs.fase_323Code.condition0IsTrue_1.val && gdjs.fase_323Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_323Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects2[i].setAnimation(1);
}
}}

}


{

gdjs.fase_323Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_323Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_323Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        gdjs.fase_323Code.condition0IsTrue_0.val = true;
        gdjs.fase_323Code.GDplayerObjects1[k] = gdjs.fase_323Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_323Code.GDplayerObjects1.length = k;}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_323Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.fase_323Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDplayerObjects1[i].setAnimation(2);
}
}}

}


}; //End of gdjs.fase_323Code.eventsList0x739d14
gdjs.fase_323Code.eventsList0x73a5fc = function(runtimeScene) {

{


{
gdjs.fase_323Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
{gdjs.evtTools.camera.centerCameraWithinLimits(runtimeScene, (gdjs.fase_323Code.GDplayerObjects1.length !== 0 ? gdjs.fase_323Code.GDplayerObjects1[0] : null), 0, 0, 2560, 720, true, "", 1);
}}

}


}; //End of gdjs.fase_323Code.eventsList0x73a5fc
gdjs.fase_323Code.eventsList0x7b052c = function(runtimeScene) {

{


gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
gdjs.fase_323Code.condition0IsTrue_0.val = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "sons\\vento_2.wav", true, 10, 1);
}}

}


}; //End of gdjs.fase_323Code.eventsList0x7b052c
gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_323Code.GDplayerObjects1});gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDtexto_959512Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959513Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959514Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959515Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959516Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959517Objects1Objects = Hashtable.newFrom({"texto_12": gdjs.fase_323Code.GDtexto_9512Objects1, "texto_13": gdjs.fase_323Code.GDtexto_9513Objects1, "texto_14": gdjs.fase_323Code.GDtexto_9514Objects1, "texto_15": gdjs.fase_323Code.GDtexto_9515Objects1, "texto_16": gdjs.fase_323Code.GDtexto_9516Objects1, "texto_17": gdjs.fase_323Code.GDtexto_9517Objects1});gdjs.fase_323Code.eventsList0x7b6bcc = function(runtimeScene) {

{


{
gdjs.fase_323Code.GDtexto_9512Objects2.createFrom(runtimeScene.getObjects("texto_12"));
gdjs.fase_323Code.GDtexto_9513Objects2.createFrom(runtimeScene.getObjects("texto_13"));
gdjs.fase_323Code.GDtexto_9514Objects2.createFrom(runtimeScene.getObjects("texto_14"));
gdjs.fase_323Code.GDtexto_9515Objects2.createFrom(runtimeScene.getObjects("texto_15"));
gdjs.fase_323Code.GDtexto_9516Objects2.createFrom(runtimeScene.getObjects("texto_16"));
gdjs.fase_323Code.GDtexto_9517Objects2.createFrom(runtimeScene.getObjects("texto_17"));
{for(var i = 0, len = gdjs.fase_323Code.GDtexto_9512Objects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9512Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9513Objects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9513Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9514Objects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9514Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9515Objects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9515Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9516Objects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9516Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9517Objects2.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9517Objects2[i].hide();
}
}}

}


{

gdjs.fase_323Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_323Code.GDtexto_9512Objects1.createFrom(runtimeScene.getObjects("texto_12"));
gdjs.fase_323Code.GDtexto_9513Objects1.createFrom(runtimeScene.getObjects("texto_13"));
gdjs.fase_323Code.GDtexto_9514Objects1.createFrom(runtimeScene.getObjects("texto_14"));
gdjs.fase_323Code.GDtexto_9515Objects1.createFrom(runtimeScene.getObjects("texto_15"));
gdjs.fase_323Code.GDtexto_9516Objects1.createFrom(runtimeScene.getObjects("texto_16"));
gdjs.fase_323Code.GDtexto_9517Objects1.createFrom(runtimeScene.getObjects("texto_17"));

gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
gdjs.fase_323Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDplayerObjects1Objects, gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDtexto_959512Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959513Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959514Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959515Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959516Objects1ObjectsGDgdjs_46fase_95323Code_46GDtexto_959517Objects1Objects, false, runtimeScene, false);
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_323Code.GDtexto_9512Objects1 */
/* Reuse gdjs.fase_323Code.GDtexto_9513Objects1 */
/* Reuse gdjs.fase_323Code.GDtexto_9514Objects1 */
/* Reuse gdjs.fase_323Code.GDtexto_9515Objects1 */
/* Reuse gdjs.fase_323Code.GDtexto_9516Objects1 */
/* Reuse gdjs.fase_323Code.GDtexto_9517Objects1 */
{for(var i = 0, len = gdjs.fase_323Code.GDtexto_9512Objects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9512Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9513Objects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9513Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9514Objects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9514Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9515Objects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9515Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9516Objects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9516Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_323Code.GDtexto_9517Objects1.length ;i < len;++i) {
    gdjs.fase_323Code.GDtexto_9517Objects1[i].hide(false);
}
}}

}


}; //End of gdjs.fase_323Code.eventsList0x7b6bcc
gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_323Code.GDplayerObjects1});gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDportaObjects1Objects = Hashtable.newFrom({"porta": gdjs.fase_323Code.GDportaObjects1});gdjs.fase_323Code.eventsList0x5b7a18 = function(runtimeScene) {

{



}


{


gdjs.fase_323Code.eventsList0x739104(runtimeScene);
}


{


gdjs.fase_323Code.eventsList0x739d14(runtimeScene);
}


{



}


{


gdjs.fase_323Code.eventsList0x73a5fc(runtimeScene);
}


{


gdjs.fase_323Code.eventsList0x7b052c(runtimeScene);
}


{


gdjs.fase_323Code.eventsList0x7b6bcc(runtimeScene);
}


{

gdjs.fase_323Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_323Code.GDportaObjects1.createFrom(runtimeScene.getObjects("porta"));

gdjs.fase_323Code.condition0IsTrue_0.val = false;
{
gdjs.fase_323Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDplayerObjects1Objects, gdjs.fase_323Code.mapOfGDgdjs_46fase_95323Code_46GDportaObjects1Objects, false, runtimeScene, false);
}if (gdjs.fase_323Code.condition0IsTrue_0.val) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "escolha 3", false);
}}

}


}; //End of gdjs.fase_323Code.eventsList0x5b7a18


gdjs.fase_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase_323Code.GDplayerObjects1.length = 0;
gdjs.fase_323Code.GDplayerObjects2.length = 0;
gdjs.fase_323Code.GDplayerObjects3.length = 0;
gdjs.fase_323Code.GDchao_952Objects1.length = 0;
gdjs.fase_323Code.GDchao_952Objects2.length = 0;
gdjs.fase_323Code.GDchao_952Objects3.length = 0;
gdjs.fase_323Code.GDchao_951Objects1.length = 0;
gdjs.fase_323Code.GDchao_951Objects2.length = 0;
gdjs.fase_323Code.GDchao_951Objects3.length = 0;
gdjs.fase_323Code.GDportaObjects1.length = 0;
gdjs.fase_323Code.GDportaObjects2.length = 0;
gdjs.fase_323Code.GDportaObjects3.length = 0;
gdjs.fase_323Code.GDbrilhoObjects1.length = 0;
gdjs.fase_323Code.GDbrilhoObjects2.length = 0;
gdjs.fase_323Code.GDbrilhoObjects3.length = 0;
gdjs.fase_323Code.GDtexto_9512Objects1.length = 0;
gdjs.fase_323Code.GDtexto_9512Objects2.length = 0;
gdjs.fase_323Code.GDtexto_9512Objects3.length = 0;
gdjs.fase_323Code.GDtexto_9513Objects1.length = 0;
gdjs.fase_323Code.GDtexto_9513Objects2.length = 0;
gdjs.fase_323Code.GDtexto_9513Objects3.length = 0;
gdjs.fase_323Code.GDtexto_9514Objects1.length = 0;
gdjs.fase_323Code.GDtexto_9514Objects2.length = 0;
gdjs.fase_323Code.GDtexto_9514Objects3.length = 0;
gdjs.fase_323Code.GDtexto_9515Objects1.length = 0;
gdjs.fase_323Code.GDtexto_9515Objects2.length = 0;
gdjs.fase_323Code.GDtexto_9515Objects3.length = 0;
gdjs.fase_323Code.GDtexto_9516Objects1.length = 0;
gdjs.fase_323Code.GDtexto_9516Objects2.length = 0;
gdjs.fase_323Code.GDtexto_9516Objects3.length = 0;
gdjs.fase_323Code.GDtexto_9517Objects1.length = 0;
gdjs.fase_323Code.GDtexto_9517Objects2.length = 0;
gdjs.fase_323Code.GDtexto_9517Objects3.length = 0;

gdjs.fase_323Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['fase_323Code'] = gdjs.fase_323Code;
