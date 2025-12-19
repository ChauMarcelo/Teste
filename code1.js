gdjs.fase_321Code = {};
gdjs.fase_321Code.GDplayerObjects1= [];
gdjs.fase_321Code.GDplayerObjects2= [];
gdjs.fase_321Code.GDplayerObjects3= [];
gdjs.fase_321Code.GDchao_952Objects1= [];
gdjs.fase_321Code.GDchao_952Objects2= [];
gdjs.fase_321Code.GDchao_952Objects3= [];
gdjs.fase_321Code.GDchao_951Objects1= [];
gdjs.fase_321Code.GDchao_951Objects2= [];
gdjs.fase_321Code.GDchao_951Objects3= [];
gdjs.fase_321Code.GDportaObjects1= [];
gdjs.fase_321Code.GDportaObjects2= [];
gdjs.fase_321Code.GDportaObjects3= [];
gdjs.fase_321Code.GDescuridaoObjects1= [];
gdjs.fase_321Code.GDescuridaoObjects2= [];
gdjs.fase_321Code.GDescuridaoObjects3= [];
gdjs.fase_321Code.GDtexto_951Objects1= [];
gdjs.fase_321Code.GDtexto_951Objects2= [];
gdjs.fase_321Code.GDtexto_951Objects3= [];
gdjs.fase_321Code.GDtexto_952Objects1= [];
gdjs.fase_321Code.GDtexto_952Objects2= [];
gdjs.fase_321Code.GDtexto_952Objects3= [];
gdjs.fase_321Code.GDtexto_953Objects1= [];
gdjs.fase_321Code.GDtexto_953Objects2= [];
gdjs.fase_321Code.GDtexto_953Objects3= [];
gdjs.fase_321Code.GDtexto_954Objects1= [];
gdjs.fase_321Code.GDtexto_954Objects2= [];
gdjs.fase_321Code.GDtexto_954Objects3= [];
gdjs.fase_321Code.GDtexto_955Objects1= [];
gdjs.fase_321Code.GDtexto_955Objects2= [];
gdjs.fase_321Code.GDtexto_955Objects3= [];

gdjs.fase_321Code.conditionTrue_0 = {val:false};
gdjs.fase_321Code.condition0IsTrue_0 = {val:false};
gdjs.fase_321Code.condition1IsTrue_0 = {val:false};
gdjs.fase_321Code.condition2IsTrue_0 = {val:false};
gdjs.fase_321Code.conditionTrue_1 = {val:false};
gdjs.fase_321Code.condition0IsTrue_1 = {val:false};
gdjs.fase_321Code.condition1IsTrue_1 = {val:false};
gdjs.fase_321Code.condition2IsTrue_1 = {val:false};


gdjs.fase_321Code.eventsList0x71c78c = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_321Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].flipX(false);
}
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71c78c
gdjs.fase_321Code.eventsList0x71ca94 = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_321Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].flipX(true);
}
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71ca94
gdjs.fase_321Code.eventsList0x71c6bc = function(runtimeScene) {

{


gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
gdjs.fase_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
gdjs.fase_321Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{ //Subevents
gdjs.fase_321Code.eventsList0x71c78c(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
gdjs.fase_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
gdjs.fase_321Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{ //Subevents
gdjs.fase_321Code.eventsList0x71ca94(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
gdjs.fase_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
gdjs.fase_321Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}}

}


{

gdjs.fase_321Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_321Code.conditionTrue_1 = gdjs.fase_321Code.condition0IsTrue_0;
gdjs.fase_321Code.condition0IsTrue_1.val = false;
gdjs.fase_321Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_321Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_321Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_321Code.condition0IsTrue_1.val = true;
        gdjs.fase_321Code.GDplayerObjects1[k] = gdjs.fase_321Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_321Code.GDplayerObjects1.length = k;}if ( gdjs.fase_321Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_321Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_321Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_321Code.condition1IsTrue_1.val = true;
        gdjs.fase_321Code.GDplayerObjects1[k] = gdjs.fase_321Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_321Code.GDplayerObjects1.length = k;}}
gdjs.fase_321Code.conditionTrue_1.val = true && gdjs.fase_321Code.condition0IsTrue_1.val && gdjs.fase_321Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
{gdjs.evtsExt__efeito__passos.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71c6bc
gdjs.fase_321Code.eventsList0x71d2cc = function(runtimeScene) {

{


{
}

}


{

gdjs.fase_321Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_321Code.GDplayerObjects2.length;i<l;++i) {
    if ( !(gdjs.fase_321Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving()) ) {
        gdjs.fase_321Code.condition0IsTrue_0.val = true;
        gdjs.fase_321Code.GDplayerObjects2[k] = gdjs.fase_321Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_321Code.GDplayerObjects2.length = k;}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_321Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].setAnimation(0);
}
}}

}


{

gdjs.fase_321Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_321Code.conditionTrue_1 = gdjs.fase_321Code.condition0IsTrue_0;
gdjs.fase_321Code.condition0IsTrue_1.val = false;
gdjs.fase_321Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_321Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_321Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_321Code.condition0IsTrue_1.val = true;
        gdjs.fase_321Code.GDplayerObjects2[k] = gdjs.fase_321Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_321Code.GDplayerObjects2.length = k;}if ( gdjs.fase_321Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_321Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_321Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_321Code.condition1IsTrue_1.val = true;
        gdjs.fase_321Code.GDplayerObjects2[k] = gdjs.fase_321Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_321Code.GDplayerObjects2.length = k;}}
gdjs.fase_321Code.conditionTrue_1.val = true && gdjs.fase_321Code.condition0IsTrue_1.val && gdjs.fase_321Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_321Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects2[i].setAnimation(1);
}
}}

}


{

gdjs.fase_321Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_321Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_321Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        gdjs.fase_321Code.condition0IsTrue_0.val = true;
        gdjs.fase_321Code.GDplayerObjects1[k] = gdjs.fase_321Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_321Code.GDplayerObjects1.length = k;}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_321Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.fase_321Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.fase_321Code.GDplayerObjects1[i].setAnimation(2);
}
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71d2cc
gdjs.fase_321Code.eventsList0x71dbb4 = function(runtimeScene) {

{


{
gdjs.fase_321Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
{gdjs.evtTools.camera.centerCameraWithinLimits(runtimeScene, (gdjs.fase_321Code.GDplayerObjects1.length !== 0 ? gdjs.fase_321Code.GDplayerObjects1[0] : null), 0, 0, 2560, 720, true, "", 1);
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71dbb4
gdjs.fase_321Code.eventsList0x71dd74 = function(runtimeScene) {

{


gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
gdjs.fase_321Code.condition0IsTrue_0.val = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "sons\\vento_2.wav", true, 10, 1);
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71dd74
gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_321Code.GDplayerObjects1});gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDtexto_95951Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95952Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95953Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95954Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95955Objects1Objects = Hashtable.newFrom({"texto_1": gdjs.fase_321Code.GDtexto_951Objects1, "texto_2": gdjs.fase_321Code.GDtexto_952Objects1, "texto_3": gdjs.fase_321Code.GDtexto_953Objects1, "texto_4": gdjs.fase_321Code.GDtexto_954Objects1, "texto_5": gdjs.fase_321Code.GDtexto_955Objects1});gdjs.fase_321Code.eventsList0x71dfec = function(runtimeScene) {

{


{
gdjs.fase_321Code.GDtexto_951Objects2.createFrom(runtimeScene.getObjects("texto_1"));
gdjs.fase_321Code.GDtexto_952Objects2.createFrom(runtimeScene.getObjects("texto_2"));
gdjs.fase_321Code.GDtexto_953Objects2.createFrom(runtimeScene.getObjects("texto_3"));
gdjs.fase_321Code.GDtexto_954Objects2.createFrom(runtimeScene.getObjects("texto_4"));
gdjs.fase_321Code.GDtexto_955Objects2.createFrom(runtimeScene.getObjects("texto_5"));
{for(var i = 0, len = gdjs.fase_321Code.GDtexto_951Objects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_951Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_952Objects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_952Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_953Objects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_953Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_954Objects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_954Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_955Objects2.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_955Objects2[i].hide();
}
}}

}


{

gdjs.fase_321Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_321Code.GDtexto_951Objects1.createFrom(runtimeScene.getObjects("texto_1"));
gdjs.fase_321Code.GDtexto_952Objects1.createFrom(runtimeScene.getObjects("texto_2"));
gdjs.fase_321Code.GDtexto_953Objects1.createFrom(runtimeScene.getObjects("texto_3"));
gdjs.fase_321Code.GDtexto_954Objects1.createFrom(runtimeScene.getObjects("texto_4"));
gdjs.fase_321Code.GDtexto_955Objects1.createFrom(runtimeScene.getObjects("texto_5"));

gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
gdjs.fase_321Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDplayerObjects1Objects, gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDtexto_95951Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95952Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95953Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95954Objects1ObjectsGDgdjs_46fase_95321Code_46GDtexto_95955Objects1Objects, false, runtimeScene, false);
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_321Code.GDtexto_951Objects1 */
/* Reuse gdjs.fase_321Code.GDtexto_952Objects1 */
/* Reuse gdjs.fase_321Code.GDtexto_953Objects1 */
/* Reuse gdjs.fase_321Code.GDtexto_954Objects1 */
/* Reuse gdjs.fase_321Code.GDtexto_955Objects1 */
{for(var i = 0, len = gdjs.fase_321Code.GDtexto_951Objects1.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_951Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_952Objects1.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_952Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_953Objects1.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_953Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_954Objects1.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_954Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_321Code.GDtexto_955Objects1.length ;i < len;++i) {
    gdjs.fase_321Code.GDtexto_955Objects1[i].hide(false);
}
}}

}


}; //End of gdjs.fase_321Code.eventsList0x71dfec
gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_321Code.GDplayerObjects1});gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDportaObjects1Objects = Hashtable.newFrom({"porta": gdjs.fase_321Code.GDportaObjects1});gdjs.fase_321Code.eventsList0x5b7a18 = function(runtimeScene) {

{



}


{


gdjs.fase_321Code.eventsList0x71c6bc(runtimeScene);
}


{


gdjs.fase_321Code.eventsList0x71d2cc(runtimeScene);
}


{



}


{


gdjs.fase_321Code.eventsList0x71dbb4(runtimeScene);
}


{


gdjs.fase_321Code.eventsList0x71dd74(runtimeScene);
}


{


gdjs.fase_321Code.eventsList0x71dfec(runtimeScene);
}


{

gdjs.fase_321Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_321Code.GDportaObjects1.createFrom(runtimeScene.getObjects("porta"));

gdjs.fase_321Code.condition0IsTrue_0.val = false;
{
gdjs.fase_321Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDplayerObjects1Objects, gdjs.fase_321Code.mapOfGDgdjs_46fase_95321Code_46GDportaObjects1Objects, false, runtimeScene, false);
}if (gdjs.fase_321Code.condition0IsTrue_0.val) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "escolha 1", false);
}}

}


}; //End of gdjs.fase_321Code.eventsList0x5b7a18


gdjs.fase_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase_321Code.GDplayerObjects1.length = 0;
gdjs.fase_321Code.GDplayerObjects2.length = 0;
gdjs.fase_321Code.GDplayerObjects3.length = 0;
gdjs.fase_321Code.GDchao_952Objects1.length = 0;
gdjs.fase_321Code.GDchao_952Objects2.length = 0;
gdjs.fase_321Code.GDchao_952Objects3.length = 0;
gdjs.fase_321Code.GDchao_951Objects1.length = 0;
gdjs.fase_321Code.GDchao_951Objects2.length = 0;
gdjs.fase_321Code.GDchao_951Objects3.length = 0;
gdjs.fase_321Code.GDportaObjects1.length = 0;
gdjs.fase_321Code.GDportaObjects2.length = 0;
gdjs.fase_321Code.GDportaObjects3.length = 0;
gdjs.fase_321Code.GDescuridaoObjects1.length = 0;
gdjs.fase_321Code.GDescuridaoObjects2.length = 0;
gdjs.fase_321Code.GDescuridaoObjects3.length = 0;
gdjs.fase_321Code.GDtexto_951Objects1.length = 0;
gdjs.fase_321Code.GDtexto_951Objects2.length = 0;
gdjs.fase_321Code.GDtexto_951Objects3.length = 0;
gdjs.fase_321Code.GDtexto_952Objects1.length = 0;
gdjs.fase_321Code.GDtexto_952Objects2.length = 0;
gdjs.fase_321Code.GDtexto_952Objects3.length = 0;
gdjs.fase_321Code.GDtexto_953Objects1.length = 0;
gdjs.fase_321Code.GDtexto_953Objects2.length = 0;
gdjs.fase_321Code.GDtexto_953Objects3.length = 0;
gdjs.fase_321Code.GDtexto_954Objects1.length = 0;
gdjs.fase_321Code.GDtexto_954Objects2.length = 0;
gdjs.fase_321Code.GDtexto_954Objects3.length = 0;
gdjs.fase_321Code.GDtexto_955Objects1.length = 0;
gdjs.fase_321Code.GDtexto_955Objects2.length = 0;
gdjs.fase_321Code.GDtexto_955Objects3.length = 0;

gdjs.fase_321Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['fase_321Code'] = gdjs.fase_321Code;
