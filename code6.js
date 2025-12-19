gdjs.escolha_323Code = {};
gdjs.escolha_323Code.GDplayerObjects1= [];
gdjs.escolha_323Code.GDplayerObjects2= [];
gdjs.escolha_323Code.GDchao_952Objects1= [];
gdjs.escolha_323Code.GDchao_952Objects2= [];
gdjs.escolha_323Code.GDchao_951Objects1= [];
gdjs.escolha_323Code.GDchao_951Objects2= [];
gdjs.escolha_323Code.GDportaObjects1= [];
gdjs.escolha_323Code.GDportaObjects2= [];
gdjs.escolha_323Code.GDescolha_951Objects1= [];
gdjs.escolha_323Code.GDescolha_951Objects2= [];
gdjs.escolha_323Code.GDescolha_952Objects1= [];
gdjs.escolha_323Code.GDescolha_952Objects2= [];
gdjs.escolha_323Code.GDescolha_953Objects1= [];
gdjs.escolha_323Code.GDescolha_953Objects2= [];

gdjs.escolha_323Code.conditionTrue_0 = {val:false};
gdjs.escolha_323Code.condition0IsTrue_0 = {val:false};
gdjs.escolha_323Code.condition1IsTrue_0 = {val:false};


gdjs.escolha_323Code.mapOfGDgdjs_46escolha_95323Code_46GDescolha_95951Objects1Objects = Hashtable.newFrom({"escolha_1": gdjs.escolha_323Code.GDescolha_951Objects1});gdjs.escolha_323Code.eventsList0x7b92dc = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 4", false);
}}

}


}; //End of gdjs.escolha_323Code.eventsList0x7b92dc
gdjs.escolha_323Code.eventsList0x7b913c = function(runtimeScene) {

{


gdjs.escolha_323Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_323Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}
{ //Subevents
gdjs.escolha_323Code.eventsList0x7b92dc(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_323Code.eventsList0x7b913c
gdjs.escolha_323Code.mapOfGDgdjs_46escolha_95323Code_46GDescolha_95952Objects1Objects = Hashtable.newFrom({"escolha_2": gdjs.escolha_323Code.GDescolha_952Objects1});gdjs.escolha_323Code.eventsList0x7b054c = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 4", false);
}}

}


}; //End of gdjs.escolha_323Code.eventsList0x7b054c
gdjs.escolha_323Code.eventsList0x7b06ac = function(runtimeScene) {

{


gdjs.escolha_323Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_323Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(2);
}
{ //Subevents
gdjs.escolha_323Code.eventsList0x7b054c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_323Code.eventsList0x7b06ac
gdjs.escolha_323Code.mapOfGDgdjs_46escolha_95323Code_46GDescolha_95953Objects1Objects = Hashtable.newFrom({"escolha_3": gdjs.escolha_323Code.GDescolha_953Objects1});gdjs.escolha_323Code.eventsList0x71afdc = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 4", false);
}}

}


}; //End of gdjs.escolha_323Code.eventsList0x71afdc
gdjs.escolha_323Code.eventsList0x6c96dc = function(runtimeScene) {

{


gdjs.escolha_323Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_323Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(3);
}
{ //Subevents
gdjs.escolha_323Code.eventsList0x71afdc(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_323Code.eventsList0x6c96dc
gdjs.escolha_323Code.eventsList0x5b7a18 = function(runtimeScene) {

{


{
gdjs.escolha_323Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));
gdjs.escolha_323Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));
gdjs.escolha_323Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));
{for(var i = 0, len = gdjs.escolha_323Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_323Code.GDescolha_951Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_323Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_323Code.GDescolha_952Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_323Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_323Code.GDescolha_953Objects1[i].setColor("0;255;198");
}
}}

}


{

gdjs.escolha_323Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));

gdjs.escolha_323Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_323Code.mapOfGDgdjs_46escolha_95323Code_46GDescolha_95951Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_323Code.GDescolha_951Objects1 */
{for(var i = 0, len = gdjs.escolha_323Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_323Code.GDescolha_951Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_323Code.eventsList0x7b913c(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_323Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));

gdjs.escolha_323Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_323Code.mapOfGDgdjs_46escolha_95323Code_46GDescolha_95952Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_323Code.GDescolha_952Objects1 */
{for(var i = 0, len = gdjs.escolha_323Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_323Code.GDescolha_952Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_323Code.eventsList0x7b06ac(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_323Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));

gdjs.escolha_323Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_323Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_323Code.mapOfGDgdjs_46escolha_95323Code_46GDescolha_95953Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_323Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_323Code.GDescolha_953Objects1 */
{for(var i = 0, len = gdjs.escolha_323Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_323Code.GDescolha_953Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_323Code.eventsList0x6c96dc(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_323Code.eventsList0x5b7a18


gdjs.escolha_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.escolha_323Code.GDplayerObjects1.length = 0;
gdjs.escolha_323Code.GDplayerObjects2.length = 0;
gdjs.escolha_323Code.GDchao_952Objects1.length = 0;
gdjs.escolha_323Code.GDchao_952Objects2.length = 0;
gdjs.escolha_323Code.GDchao_951Objects1.length = 0;
gdjs.escolha_323Code.GDchao_951Objects2.length = 0;
gdjs.escolha_323Code.GDportaObjects1.length = 0;
gdjs.escolha_323Code.GDportaObjects2.length = 0;
gdjs.escolha_323Code.GDescolha_951Objects1.length = 0;
gdjs.escolha_323Code.GDescolha_951Objects2.length = 0;
gdjs.escolha_323Code.GDescolha_952Objects1.length = 0;
gdjs.escolha_323Code.GDescolha_952Objects2.length = 0;
gdjs.escolha_323Code.GDescolha_953Objects1.length = 0;
gdjs.escolha_323Code.GDescolha_953Objects2.length = 0;

gdjs.escolha_323Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['escolha_323Code'] = gdjs.escolha_323Code;
