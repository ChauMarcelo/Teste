gdjs.inicioCode = {};
gdjs.inicioCode.GDplayerObjects1= [];
gdjs.inicioCode.GDplayerObjects2= [];
gdjs.inicioCode.GDchao_952Objects1= [];
gdjs.inicioCode.GDchao_952Objects2= [];
gdjs.inicioCode.GDchao_951Objects1= [];
gdjs.inicioCode.GDchao_951Objects2= [];
gdjs.inicioCode.GDportaObjects1= [];
gdjs.inicioCode.GDportaObjects2= [];
gdjs.inicioCode.GDtextoObjects1= [];
gdjs.inicioCode.GDtextoObjects2= [];

gdjs.inicioCode.conditionTrue_0 = {val:false};
gdjs.inicioCode.condition0IsTrue_0 = {val:false};
gdjs.inicioCode.condition1IsTrue_0 = {val:false};


gdjs.inicioCode.mapOfGDgdjs_46inicioCode_46GDtextoObjects1Objects = Hashtable.newFrom({"texto": gdjs.inicioCode.GDtextoObjects1});gdjs.inicioCode.eventsList0x71b68c = function(runtimeScene) {

{


gdjs.inicioCode.condition0IsTrue_0.val = false;
{
gdjs.inicioCode.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.inicioCode.condition0IsTrue_0.val) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 1", false);
}}

}


}; //End of gdjs.inicioCode.eventsList0x71b68c
gdjs.inicioCode.eventsList0x5b7a18 = function(runtimeScene) {

{


{
gdjs.inicioCode.GDtextoObjects1.createFrom(runtimeScene.getObjects("texto"));
{for(var i = 0, len = gdjs.inicioCode.GDtextoObjects1.length ;i < len;++i) {
    gdjs.inicioCode.GDtextoObjects1[i].setColor("0;255;198");
}
}}

}


{

gdjs.inicioCode.GDtextoObjects1.createFrom(runtimeScene.getObjects("texto"));

gdjs.inicioCode.condition0IsTrue_0.val = false;
{
gdjs.inicioCode.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.inicioCode.mapOfGDgdjs_46inicioCode_46GDtextoObjects1Objects, runtimeScene, true, false);
}if (gdjs.inicioCode.condition0IsTrue_0.val) {
/* Reuse gdjs.inicioCode.GDtextoObjects1 */
{for(var i = 0, len = gdjs.inicioCode.GDtextoObjects1.length ;i < len;++i) {
    gdjs.inicioCode.GDtextoObjects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.inicioCode.eventsList0x71b68c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.inicioCode.eventsList0x5b7a18


gdjs.inicioCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.inicioCode.GDplayerObjects1.length = 0;
gdjs.inicioCode.GDplayerObjects2.length = 0;
gdjs.inicioCode.GDchao_952Objects1.length = 0;
gdjs.inicioCode.GDchao_952Objects2.length = 0;
gdjs.inicioCode.GDchao_951Objects1.length = 0;
gdjs.inicioCode.GDchao_951Objects2.length = 0;
gdjs.inicioCode.GDportaObjects1.length = 0;
gdjs.inicioCode.GDportaObjects2.length = 0;
gdjs.inicioCode.GDtextoObjects1.length = 0;
gdjs.inicioCode.GDtextoObjects2.length = 0;

gdjs.inicioCode.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['inicioCode'] = gdjs.inicioCode;
