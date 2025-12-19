gdjs.fase_324Code = {};
gdjs.fase_324Code.GDplayerObjects1= [];
gdjs.fase_324Code.GDplayerObjects2= [];
gdjs.fase_324Code.GDplayerObjects3= [];
gdjs.fase_324Code.GDchao_952Objects1= [];
gdjs.fase_324Code.GDchao_952Objects2= [];
gdjs.fase_324Code.GDchao_952Objects3= [];
gdjs.fase_324Code.GDchao_951Objects1= [];
gdjs.fase_324Code.GDchao_951Objects2= [];
gdjs.fase_324Code.GDchao_951Objects3= [];
gdjs.fase_324Code.GDportaObjects1= [];
gdjs.fase_324Code.GDportaObjects2= [];
gdjs.fase_324Code.GDportaObjects3= [];
gdjs.fase_324Code.GDmenteObjects1= [];
gdjs.fase_324Code.GDmenteObjects2= [];
gdjs.fase_324Code.GDmenteObjects3= [];
gdjs.fase_324Code.GDtexto_9518Objects1= [];
gdjs.fase_324Code.GDtexto_9518Objects2= [];
gdjs.fase_324Code.GDtexto_9518Objects3= [];
gdjs.fase_324Code.GDtexto_9519Objects1= [];
gdjs.fase_324Code.GDtexto_9519Objects2= [];
gdjs.fase_324Code.GDtexto_9519Objects3= [];
gdjs.fase_324Code.GDtexto_9520Objects1= [];
gdjs.fase_324Code.GDtexto_9520Objects2= [];
gdjs.fase_324Code.GDtexto_9520Objects3= [];
gdjs.fase_324Code.GDtexto_9521Objects1= [];
gdjs.fase_324Code.GDtexto_9521Objects2= [];
gdjs.fase_324Code.GDtexto_9521Objects3= [];
gdjs.fase_324Code.GDtexto_9522Objects1= [];
gdjs.fase_324Code.GDtexto_9522Objects2= [];
gdjs.fase_324Code.GDtexto_9522Objects3= [];

gdjs.fase_324Code.conditionTrue_0 = {val:false};
gdjs.fase_324Code.condition0IsTrue_0 = {val:false};
gdjs.fase_324Code.condition1IsTrue_0 = {val:false};
gdjs.fase_324Code.condition2IsTrue_0 = {val:false};
gdjs.fase_324Code.conditionTrue_1 = {val:false};
gdjs.fase_324Code.condition0IsTrue_1 = {val:false};
gdjs.fase_324Code.condition1IsTrue_1 = {val:false};
gdjs.fase_324Code.condition2IsTrue_1 = {val:false};


gdjs.fase_324Code.eventsList0x7b054c = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_324Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].flipX(false);
}
}}

}


}; //End of gdjs.fase_324Code.eventsList0x7b054c
gdjs.fase_324Code.eventsList0x7b6c14 = function(runtimeScene) {

{


{
/* Reuse gdjs.fase_324Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].flipX(true);
}
}}

}


}; //End of gdjs.fase_324Code.eventsList0x7b6c14
gdjs.fase_324Code.eventsList0x7b068c = function(runtimeScene) {

{


gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
gdjs.fase_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "d");
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
gdjs.fase_324Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}
{ //Subevents
gdjs.fase_324Code.eventsList0x7b054c(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
gdjs.fase_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "a");
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
gdjs.fase_324Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}
{ //Subevents
gdjs.fase_324Code.eventsList0x7b6c14(runtimeScene);} //End of subevents
}

}


{


gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
gdjs.fase_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.isKeyPressed(runtimeScene, "w");
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
gdjs.fase_324Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].getBehavior("PlatformerObject").simulateJumpKey();
}
}}

}


{

gdjs.fase_324Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_324Code.conditionTrue_1 = gdjs.fase_324Code.condition0IsTrue_0;
gdjs.fase_324Code.condition0IsTrue_1.val = false;
gdjs.fase_324Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_324Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_324Code.condition0IsTrue_1.val = true;
        gdjs.fase_324Code.GDplayerObjects1[k] = gdjs.fase_324Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDplayerObjects1.length = k;}if ( gdjs.fase_324Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_324Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_324Code.condition1IsTrue_1.val = true;
        gdjs.fase_324Code.GDplayerObjects1[k] = gdjs.fase_324Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDplayerObjects1.length = k;}}
gdjs.fase_324Code.conditionTrue_1.val = true && gdjs.fase_324Code.condition0IsTrue_1.val && gdjs.fase_324Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
{gdjs.evtsExt__efeito__passos.func(runtimeScene, (typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined));
}}

}


}; //End of gdjs.fase_324Code.eventsList0x7b068c
gdjs.fase_324Code.eventsList0x6dbad4 = function(runtimeScene) {

{


{
}

}


{

gdjs.fase_324Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_324Code.GDplayerObjects2.length;i<l;++i) {
    if ( !(gdjs.fase_324Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving()) ) {
        gdjs.fase_324Code.condition0IsTrue_0.val = true;
        gdjs.fase_324Code.GDplayerObjects2[k] = gdjs.fase_324Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_324Code.GDplayerObjects2.length = k;}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_324Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].setAnimation(0);
}
}}

}


{

gdjs.fase_324Code.GDplayerObjects2.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
{gdjs.fase_324Code.conditionTrue_1 = gdjs.fase_324Code.condition0IsTrue_0;
gdjs.fase_324Code.condition0IsTrue_1.val = false;
gdjs.fase_324Code.condition1IsTrue_1.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_324Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isMoving() ) {
        gdjs.fase_324Code.condition0IsTrue_1.val = true;
        gdjs.fase_324Code.GDplayerObjects2[k] = gdjs.fase_324Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_324Code.GDplayerObjects2.length = k;}if ( gdjs.fase_324Code.condition0IsTrue_1.val ) {
{
for(var i = 0, k = 0, l = gdjs.fase_324Code.GDplayerObjects2.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDplayerObjects2[i].getBehavior("PlatformerObject").isOnFloor() ) {
        gdjs.fase_324Code.condition1IsTrue_1.val = true;
        gdjs.fase_324Code.GDplayerObjects2[k] = gdjs.fase_324Code.GDplayerObjects2[i];
        ++k;
    }
}
gdjs.fase_324Code.GDplayerObjects2.length = k;}}
gdjs.fase_324Code.conditionTrue_1.val = true && gdjs.fase_324Code.condition0IsTrue_1.val && gdjs.fase_324Code.condition1IsTrue_1.val;
}
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_324Code.GDplayerObjects2 */
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects2[i].setAnimation(1);
}
}}

}


{

gdjs.fase_324Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));

gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
for(var i = 0, k = 0, l = gdjs.fase_324Code.GDplayerObjects1.length;i<l;++i) {
    if ( gdjs.fase_324Code.GDplayerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        gdjs.fase_324Code.condition0IsTrue_0.val = true;
        gdjs.fase_324Code.GDplayerObjects1[k] = gdjs.fase_324Code.GDplayerObjects1[i];
        ++k;
    }
}
gdjs.fase_324Code.GDplayerObjects1.length = k;}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_324Code.GDplayerObjects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDplayerObjects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDplayerObjects1[i].setAnimation(2);
}
}}

}


}; //End of gdjs.fase_324Code.eventsList0x6dbad4
gdjs.fase_324Code.eventsList0x7cbe64 = function(runtimeScene) {

{


{
gdjs.fase_324Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
{gdjs.evtTools.camera.centerCameraWithinLimits(runtimeScene, (gdjs.fase_324Code.GDplayerObjects1.length !== 0 ? gdjs.fase_324Code.GDplayerObjects1[0] : null), 0, 0, 2560, 720, true, "", 1);
}}

}


}; //End of gdjs.fase_324Code.eventsList0x7cbe64
gdjs.fase_324Code.eventsList0x68d544 = function(runtimeScene) {

{


gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
gdjs.fase_324Code.condition0IsTrue_0.val = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "sons\\vento_2.wav", true, 10, 1);
}}

}


}; //End of gdjs.fase_324Code.eventsList0x68d544
gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_324Code.GDplayerObjects1});gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDtexto_959518Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959519Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959520Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959521Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959522Objects1Objects = Hashtable.newFrom({"texto_18": gdjs.fase_324Code.GDtexto_9518Objects1, "texto_19": gdjs.fase_324Code.GDtexto_9519Objects1, "texto_20": gdjs.fase_324Code.GDtexto_9520Objects1, "texto_21": gdjs.fase_324Code.GDtexto_9521Objects1, "texto_22": gdjs.fase_324Code.GDtexto_9522Objects1});gdjs.fase_324Code.eventsList0x6dc52c = function(runtimeScene) {

{


{
gdjs.fase_324Code.GDtexto_9518Objects2.createFrom(runtimeScene.getObjects("texto_18"));
gdjs.fase_324Code.GDtexto_9519Objects2.createFrom(runtimeScene.getObjects("texto_19"));
gdjs.fase_324Code.GDtexto_9520Objects2.createFrom(runtimeScene.getObjects("texto_20"));
gdjs.fase_324Code.GDtexto_9521Objects2.createFrom(runtimeScene.getObjects("texto_21"));
gdjs.fase_324Code.GDtexto_9522Objects2.createFrom(runtimeScene.getObjects("texto_22"));
{for(var i = 0, len = gdjs.fase_324Code.GDtexto_9518Objects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9518Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9519Objects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9519Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9520Objects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9520Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9521Objects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9521Objects2[i].hide();
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9522Objects2.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9522Objects2[i].hide();
}
}}

}


{

gdjs.fase_324Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_324Code.GDtexto_9518Objects1.createFrom(runtimeScene.getObjects("texto_18"));
gdjs.fase_324Code.GDtexto_9519Objects1.createFrom(runtimeScene.getObjects("texto_19"));
gdjs.fase_324Code.GDtexto_9520Objects1.createFrom(runtimeScene.getObjects("texto_20"));
gdjs.fase_324Code.GDtexto_9521Objects1.createFrom(runtimeScene.getObjects("texto_21"));
gdjs.fase_324Code.GDtexto_9522Objects1.createFrom(runtimeScene.getObjects("texto_22"));

gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
gdjs.fase_324Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDplayerObjects1Objects, gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDtexto_959518Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959519Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959520Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959521Objects1ObjectsGDgdjs_46fase_95324Code_46GDtexto_959522Objects1Objects, false, runtimeScene, false);
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.fase_324Code.GDtexto_9518Objects1 */
/* Reuse gdjs.fase_324Code.GDtexto_9519Objects1 */
/* Reuse gdjs.fase_324Code.GDtexto_9520Objects1 */
/* Reuse gdjs.fase_324Code.GDtexto_9521Objects1 */
/* Reuse gdjs.fase_324Code.GDtexto_9522Objects1 */
{for(var i = 0, len = gdjs.fase_324Code.GDtexto_9518Objects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9518Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9519Objects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9519Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9520Objects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9520Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9521Objects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9521Objects1[i].hide(false);
}
for(var i = 0, len = gdjs.fase_324Code.GDtexto_9522Objects1.length ;i < len;++i) {
    gdjs.fase_324Code.GDtexto_9522Objects1[i].hide(false);
}
}}

}


}; //End of gdjs.fase_324Code.eventsList0x6dc52c
gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDplayerObjects1Objects = Hashtable.newFrom({"player": gdjs.fase_324Code.GDplayerObjects1});gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDportaObjects1Objects = Hashtable.newFrom({"porta": gdjs.fase_324Code.GDportaObjects1});gdjs.fase_324Code.eventsList0x5b7a18 = function(runtimeScene) {

{



}


{


gdjs.fase_324Code.eventsList0x7b068c(runtimeScene);
}


{


gdjs.fase_324Code.eventsList0x6dbad4(runtimeScene);
}


{



}


{


gdjs.fase_324Code.eventsList0x7cbe64(runtimeScene);
}


{


gdjs.fase_324Code.eventsList0x68d544(runtimeScene);
}


{


gdjs.fase_324Code.eventsList0x6dc52c(runtimeScene);
}


{

gdjs.fase_324Code.GDplayerObjects1.createFrom(runtimeScene.getObjects("player"));
gdjs.fase_324Code.GDportaObjects1.createFrom(runtimeScene.getObjects("porta"));

gdjs.fase_324Code.condition0IsTrue_0.val = false;
{
gdjs.fase_324Code.condition0IsTrue_0.val = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDplayerObjects1Objects, gdjs.fase_324Code.mapOfGDgdjs_46fase_95324Code_46GDportaObjects1Objects, false, runtimeScene, false);
}if (gdjs.fase_324Code.condition0IsTrue_0.val) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "escolha 4", false);
}}

}


}; //End of gdjs.fase_324Code.eventsList0x5b7a18


gdjs.fase_324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.fase_324Code.GDplayerObjects1.length = 0;
gdjs.fase_324Code.GDplayerObjects2.length = 0;
gdjs.fase_324Code.GDplayerObjects3.length = 0;
gdjs.fase_324Code.GDchao_952Objects1.length = 0;
gdjs.fase_324Code.GDchao_952Objects2.length = 0;
gdjs.fase_324Code.GDchao_952Objects3.length = 0;
gdjs.fase_324Code.GDchao_951Objects1.length = 0;
gdjs.fase_324Code.GDchao_951Objects2.length = 0;
gdjs.fase_324Code.GDchao_951Objects3.length = 0;
gdjs.fase_324Code.GDportaObjects1.length = 0;
gdjs.fase_324Code.GDportaObjects2.length = 0;
gdjs.fase_324Code.GDportaObjects3.length = 0;
gdjs.fase_324Code.GDmenteObjects1.length = 0;
gdjs.fase_324Code.GDmenteObjects2.length = 0;
gdjs.fase_324Code.GDmenteObjects3.length = 0;
gdjs.fase_324Code.GDtexto_9518Objects1.length = 0;
gdjs.fase_324Code.GDtexto_9518Objects2.length = 0;
gdjs.fase_324Code.GDtexto_9518Objects3.length = 0;
gdjs.fase_324Code.GDtexto_9519Objects1.length = 0;
gdjs.fase_324Code.GDtexto_9519Objects2.length = 0;
gdjs.fase_324Code.GDtexto_9519Objects3.length = 0;
gdjs.fase_324Code.GDtexto_9520Objects1.length = 0;
gdjs.fase_324Code.GDtexto_9520Objects2.length = 0;
gdjs.fase_324Code.GDtexto_9520Objects3.length = 0;
gdjs.fase_324Code.GDtexto_9521Objects1.length = 0;
gdjs.fase_324Code.GDtexto_9521Objects2.length = 0;
gdjs.fase_324Code.GDtexto_9521Objects3.length = 0;
gdjs.fase_324Code.GDtexto_9522Objects1.length = 0;
gdjs.fase_324Code.GDtexto_9522Objects2.length = 0;
gdjs.fase_324Code.GDtexto_9522Objects3.length = 0;

gdjs.fase_324Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['fase_324Code'] = gdjs.fase_324Code;
