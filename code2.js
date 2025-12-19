gdjs.escolha_321Code = {};
gdjs.escolha_321Code.GDplayerObjects1= [];
gdjs.escolha_321Code.GDplayerObjects2= [];
gdjs.escolha_321Code.GDchao_952Objects1= [];
gdjs.escolha_321Code.GDchao_952Objects2= [];
gdjs.escolha_321Code.GDchao_951Objects1= [];
gdjs.escolha_321Code.GDchao_951Objects2= [];
gdjs.escolha_321Code.GDportaObjects1= [];
gdjs.escolha_321Code.GDportaObjects2= [];
gdjs.escolha_321Code.GDescolha_953Objects1= [];
gdjs.escolha_321Code.GDescolha_953Objects2= [];
gdjs.escolha_321Code.GDescolha_952Objects1= [];
gdjs.escolha_321Code.GDescolha_952Objects2= [];
gdjs.escolha_321Code.GDescolha_951Objects1= [];
gdjs.escolha_321Code.GDescolha_951Objects2= [];

gdjs.escolha_321Code.conditionTrue_0 = {val:false};
gdjs.escolha_321Code.condition0IsTrue_0 = {val:false};
gdjs.escolha_321Code.condition1IsTrue_0 = {val:false};


gdjs.escolha_321Code.mapOfGDgdjs_46escolha_95321Code_46GDescolha_95951Objects1Objects = Hashtable.newFrom({"escolha_1": gdjs.escolha_321Code.GDescolha_951Objects1});gdjs.escolha_321Code.eventsList0x727f24 = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 2", false);
}}

}


}; //End of gdjs.escolha_321Code.eventsList0x727f24
gdjs.escolha_321Code.eventsList0x727d84 = function(runtimeScene) {

{


gdjs.escolha_321Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_321Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(1);
}
{ //Subevents
gdjs.escolha_321Code.eventsList0x727f24(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_321Code.eventsList0x727d84
gdjs.escolha_321Code.mapOfGDgdjs_46escolha_95321Code_46GDescolha_95952Objects1Objects = Hashtable.newFrom({"escolha_2": gdjs.escolha_321Code.GDescolha_952Objects1});gdjs.escolha_321Code.eventsList0x7283ec = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 2", false);
}}

}


}; //End of gdjs.escolha_321Code.eventsList0x7283ec
gdjs.escolha_321Code.eventsList0x72824c = function(runtimeScene) {

{


gdjs.escolha_321Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_321Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(2);
}
{ //Subevents
gdjs.escolha_321Code.eventsList0x7283ec(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_321Code.eventsList0x72824c
gdjs.escolha_321Code.mapOfGDgdjs_46escolha_95321Code_46GDescolha_95953Objects1Objects = Hashtable.newFrom({"escolha_3": gdjs.escolha_321Code.GDescolha_953Objects1});gdjs.escolha_321Code.eventsList0x7288ac = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 2", false);
}}

}


}; //End of gdjs.escolha_321Code.eventsList0x7288ac
gdjs.escolha_321Code.eventsList0x728724 = function(runtimeScene) {

{


gdjs.escolha_321Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_321Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(3);
}
{ //Subevents
gdjs.escolha_321Code.eventsList0x7288ac(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_321Code.eventsList0x728724
gdjs.escolha_321Code.eventsList0x5b7a18 = function(runtimeScene) {

{


{
gdjs.escolha_321Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));
gdjs.escolha_321Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));
gdjs.escolha_321Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));
{for(var i = 0, len = gdjs.escolha_321Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_321Code.GDescolha_951Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_321Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_321Code.GDescolha_952Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_321Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_321Code.GDescolha_953Objects1[i].setColor("0;255;198");
}
}}

}


{

gdjs.escolha_321Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));

gdjs.escolha_321Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_321Code.mapOfGDgdjs_46escolha_95321Code_46GDescolha_95951Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_321Code.GDescolha_951Objects1 */
{for(var i = 0, len = gdjs.escolha_321Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_321Code.GDescolha_951Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_321Code.eventsList0x727d84(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_321Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));

gdjs.escolha_321Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_321Code.mapOfGDgdjs_46escolha_95321Code_46GDescolha_95952Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_321Code.GDescolha_952Objects1 */
{for(var i = 0, len = gdjs.escolha_321Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_321Code.GDescolha_952Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_321Code.eventsList0x72824c(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_321Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));

gdjs.escolha_321Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_321Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_321Code.mapOfGDgdjs_46escolha_95321Code_46GDescolha_95953Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_321Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_321Code.GDescolha_953Objects1 */
{for(var i = 0, len = gdjs.escolha_321Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_321Code.GDescolha_953Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_321Code.eventsList0x728724(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_321Code.eventsList0x5b7a18


gdjs.escolha_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.escolha_321Code.GDplayerObjects1.length = 0;
gdjs.escolha_321Code.GDplayerObjects2.length = 0;
gdjs.escolha_321Code.GDchao_952Objects1.length = 0;
gdjs.escolha_321Code.GDchao_952Objects2.length = 0;
gdjs.escolha_321Code.GDchao_951Objects1.length = 0;
gdjs.escolha_321Code.GDchao_951Objects2.length = 0;
gdjs.escolha_321Code.GDportaObjects1.length = 0;
gdjs.escolha_321Code.GDportaObjects2.length = 0;
gdjs.escolha_321Code.GDescolha_953Objects1.length = 0;
gdjs.escolha_321Code.GDescolha_953Objects2.length = 0;
gdjs.escolha_321Code.GDescolha_952Objects1.length = 0;
gdjs.escolha_321Code.GDescolha_952Objects2.length = 0;
gdjs.escolha_321Code.GDescolha_951Objects1.length = 0;
gdjs.escolha_321Code.GDescolha_951Objects2.length = 0;

gdjs.escolha_321Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['escolha_321Code'] = gdjs.escolha_321Code;
