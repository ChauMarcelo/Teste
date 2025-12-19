gdjs.escolha_324Code = {};
gdjs.escolha_324Code.GDplayerObjects1= [];
gdjs.escolha_324Code.GDplayerObjects2= [];
gdjs.escolha_324Code.GDchao_952Objects1= [];
gdjs.escolha_324Code.GDchao_952Objects2= [];
gdjs.escolha_324Code.GDchao_951Objects1= [];
gdjs.escolha_324Code.GDchao_951Objects2= [];
gdjs.escolha_324Code.GDportaObjects1= [];
gdjs.escolha_324Code.GDportaObjects2= [];
gdjs.escolha_324Code.GDescolha_951Objects1= [];
gdjs.escolha_324Code.GDescolha_951Objects2= [];
gdjs.escolha_324Code.GDescolha_952Objects1= [];
gdjs.escolha_324Code.GDescolha_952Objects2= [];
gdjs.escolha_324Code.GDescolha_953Objects1= [];
gdjs.escolha_324Code.GDescolha_953Objects2= [];

gdjs.escolha_324Code.conditionTrue_0 = {val:false};
gdjs.escolha_324Code.condition0IsTrue_0 = {val:false};
gdjs.escolha_324Code.condition1IsTrue_0 = {val:false};


gdjs.escolha_324Code.mapOfGDgdjs_46escolha_95324Code_46GDescolha_95951Objects1Objects = Hashtable.newFrom({"escolha_1": gdjs.escolha_324Code.GDescolha_951Objects1});gdjs.escolha_324Code.eventsList0x7b054c = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase final", false);
}}

}


}; //End of gdjs.escolha_324Code.eventsList0x7b054c
gdjs.escolha_324Code.eventsList0x6c8f7c = function(runtimeScene) {

{


gdjs.escolha_324Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_324Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(1);
}
{ //Subevents
gdjs.escolha_324Code.eventsList0x7b054c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_324Code.eventsList0x6c8f7c
gdjs.escolha_324Code.mapOfGDgdjs_46escolha_95324Code_46GDescolha_95952Objects1Objects = Hashtable.newFrom({"escolha_2": gdjs.escolha_324Code.GDescolha_952Objects1});gdjs.escolha_324Code.eventsList0x71b004 = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase final", false);
}}

}


}; //End of gdjs.escolha_324Code.eventsList0x71b004
gdjs.escolha_324Code.eventsList0x7c2b6c = function(runtimeScene) {

{


gdjs.escolha_324Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_324Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(2);
}
{ //Subevents
gdjs.escolha_324Code.eventsList0x71b004(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_324Code.eventsList0x7c2b6c
gdjs.escolha_324Code.mapOfGDgdjs_46escolha_95324Code_46GDescolha_95953Objects1Objects = Hashtable.newFrom({"escolha_3": gdjs.escolha_324Code.GDescolha_953Objects1});gdjs.escolha_324Code.eventsList0x69654c = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase final", false);
}}

}


}; //End of gdjs.escolha_324Code.eventsList0x69654c
gdjs.escolha_324Code.eventsList0x7c8d3c = function(runtimeScene) {

{


gdjs.escolha_324Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_324Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(3);
}
{ //Subevents
gdjs.escolha_324Code.eventsList0x69654c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_324Code.eventsList0x7c8d3c
gdjs.escolha_324Code.eventsList0x5b7a18 = function(runtimeScene) {

{


{
gdjs.escolha_324Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));
gdjs.escolha_324Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));
gdjs.escolha_324Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));
{for(var i = 0, len = gdjs.escolha_324Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_324Code.GDescolha_951Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_324Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_324Code.GDescolha_952Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_324Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_324Code.GDescolha_953Objects1[i].setColor("0;255;198");
}
}}

}


{

gdjs.escolha_324Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));

gdjs.escolha_324Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_324Code.mapOfGDgdjs_46escolha_95324Code_46GDescolha_95951Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_324Code.GDescolha_951Objects1 */
{for(var i = 0, len = gdjs.escolha_324Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_324Code.GDescolha_951Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_324Code.eventsList0x6c8f7c(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_324Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));

gdjs.escolha_324Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_324Code.mapOfGDgdjs_46escolha_95324Code_46GDescolha_95952Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_324Code.GDescolha_952Objects1 */
{for(var i = 0, len = gdjs.escolha_324Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_324Code.GDescolha_952Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_324Code.eventsList0x7c2b6c(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_324Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));

gdjs.escolha_324Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_324Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_324Code.mapOfGDgdjs_46escolha_95324Code_46GDescolha_95953Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_324Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_324Code.GDescolha_953Objects1 */
{for(var i = 0, len = gdjs.escolha_324Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_324Code.GDescolha_953Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_324Code.eventsList0x7c8d3c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_324Code.eventsList0x5b7a18


gdjs.escolha_324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.escolha_324Code.GDplayerObjects1.length = 0;
gdjs.escolha_324Code.GDplayerObjects2.length = 0;
gdjs.escolha_324Code.GDchao_952Objects1.length = 0;
gdjs.escolha_324Code.GDchao_952Objects2.length = 0;
gdjs.escolha_324Code.GDchao_951Objects1.length = 0;
gdjs.escolha_324Code.GDchao_951Objects2.length = 0;
gdjs.escolha_324Code.GDportaObjects1.length = 0;
gdjs.escolha_324Code.GDportaObjects2.length = 0;
gdjs.escolha_324Code.GDescolha_951Objects1.length = 0;
gdjs.escolha_324Code.GDescolha_951Objects2.length = 0;
gdjs.escolha_324Code.GDescolha_952Objects1.length = 0;
gdjs.escolha_324Code.GDescolha_952Objects2.length = 0;
gdjs.escolha_324Code.GDescolha_953Objects1.length = 0;
gdjs.escolha_324Code.GDescolha_953Objects2.length = 0;

gdjs.escolha_324Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['escolha_324Code'] = gdjs.escolha_324Code;
