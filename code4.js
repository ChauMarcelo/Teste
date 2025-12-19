gdjs.escolha_322Code = {};
gdjs.escolha_322Code.GDplayerObjects1= [];
gdjs.escolha_322Code.GDplayerObjects2= [];
gdjs.escolha_322Code.GDchao_952Objects1= [];
gdjs.escolha_322Code.GDchao_952Objects2= [];
gdjs.escolha_322Code.GDchao_951Objects1= [];
gdjs.escolha_322Code.GDchao_951Objects2= [];
gdjs.escolha_322Code.GDportaObjects1= [];
gdjs.escolha_322Code.GDportaObjects2= [];
gdjs.escolha_322Code.GDescolha_951Objects1= [];
gdjs.escolha_322Code.GDescolha_951Objects2= [];
gdjs.escolha_322Code.GDescolha_952Objects1= [];
gdjs.escolha_322Code.GDescolha_952Objects2= [];
gdjs.escolha_322Code.GDescolha_953Objects1= [];
gdjs.escolha_322Code.GDescolha_953Objects2= [];

gdjs.escolha_322Code.conditionTrue_0 = {val:false};
gdjs.escolha_322Code.condition0IsTrue_0 = {val:false};
gdjs.escolha_322Code.condition1IsTrue_0 = {val:false};


gdjs.escolha_322Code.mapOfGDgdjs_46escolha_95322Code_46GDescolha_95951Objects1Objects = Hashtable.newFrom({"escolha_1": gdjs.escolha_322Code.GDescolha_951Objects1});gdjs.escolha_322Code.eventsList0x7346a4 = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 3", false);
}}

}


}; //End of gdjs.escolha_322Code.eventsList0x7346a4
gdjs.escolha_322Code.eventsList0x734504 = function(runtimeScene) {

{


gdjs.escolha_322Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_322Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(1);
}
{ //Subevents
gdjs.escolha_322Code.eventsList0x7346a4(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_322Code.eventsList0x734504
gdjs.escolha_322Code.mapOfGDgdjs_46escolha_95322Code_46GDescolha_95952Objects1Objects = Hashtable.newFrom({"escolha_2": gdjs.escolha_322Code.GDescolha_952Objects1});gdjs.escolha_322Code.eventsList0x734b6c = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 3", false);
}}

}


}; //End of gdjs.escolha_322Code.eventsList0x734b6c
gdjs.escolha_322Code.eventsList0x7349cc = function(runtimeScene) {

{


gdjs.escolha_322Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_322Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(2);
}
{ //Subevents
gdjs.escolha_322Code.eventsList0x734b6c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_322Code.eventsList0x7349cc
gdjs.escolha_322Code.mapOfGDgdjs_46escolha_95322Code_46GDescolha_95953Objects1Objects = Hashtable.newFrom({"escolha_3": gdjs.escolha_322Code.GDescolha_953Objects1});gdjs.escolha_322Code.eventsList0x73502c = function(runtimeScene) {

{


{
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 3", false);
}}

}


}; //End of gdjs.escolha_322Code.eventsList0x73502c
gdjs.escolha_322Code.eventsList0x734ea4 = function(runtimeScene) {

{


gdjs.escolha_322Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}if (gdjs.escolha_322Code.condition0IsTrue_0.val) {
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(3);
}
{ //Subevents
gdjs.escolha_322Code.eventsList0x73502c(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_322Code.eventsList0x734ea4
gdjs.escolha_322Code.eventsList0x5b7a18 = function(runtimeScene) {

{


{
gdjs.escolha_322Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));
gdjs.escolha_322Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));
gdjs.escolha_322Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));
{for(var i = 0, len = gdjs.escolha_322Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_322Code.GDescolha_951Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_322Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_322Code.GDescolha_952Objects1[i].setColor("0;255;198");
}
}{for(var i = 0, len = gdjs.escolha_322Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_322Code.GDescolha_953Objects1[i].setColor("0;255;198");
}
}}

}


{

gdjs.escolha_322Code.GDescolha_951Objects1.createFrom(runtimeScene.getObjects("escolha_1"));

gdjs.escolha_322Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_322Code.mapOfGDgdjs_46escolha_95322Code_46GDescolha_95951Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_322Code.GDescolha_951Objects1 */
{for(var i = 0, len = gdjs.escolha_322Code.GDescolha_951Objects1.length ;i < len;++i) {
    gdjs.escolha_322Code.GDescolha_951Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_322Code.eventsList0x734504(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_322Code.GDescolha_952Objects1.createFrom(runtimeScene.getObjects("escolha_2"));

gdjs.escolha_322Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_322Code.mapOfGDgdjs_46escolha_95322Code_46GDescolha_95952Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_322Code.GDescolha_952Objects1 */
{for(var i = 0, len = gdjs.escolha_322Code.GDescolha_952Objects1.length ;i < len;++i) {
    gdjs.escolha_322Code.GDescolha_952Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_322Code.eventsList0x7349cc(runtimeScene);} //End of subevents
}

}


{

gdjs.escolha_322Code.GDescolha_953Objects1.createFrom(runtimeScene.getObjects("escolha_3"));

gdjs.escolha_322Code.condition0IsTrue_0.val = false;
{
gdjs.escolha_322Code.condition0IsTrue_0.val = gdjs.evtTools.input.cursorOnObject(gdjs.escolha_322Code.mapOfGDgdjs_46escolha_95322Code_46GDescolha_95953Objects1Objects, runtimeScene, true, false);
}if (gdjs.escolha_322Code.condition0IsTrue_0.val) {
/* Reuse gdjs.escolha_322Code.GDescolha_953Objects1 */
{for(var i = 0, len = gdjs.escolha_322Code.GDescolha_953Objects1.length ;i < len;++i) {
    gdjs.escolha_322Code.GDescolha_953Objects1[i].setColor("255;255;255");
}
}
{ //Subevents
gdjs.escolha_322Code.eventsList0x734ea4(runtimeScene);} //End of subevents
}

}


}; //End of gdjs.escolha_322Code.eventsList0x5b7a18


gdjs.escolha_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.escolha_322Code.GDplayerObjects1.length = 0;
gdjs.escolha_322Code.GDplayerObjects2.length = 0;
gdjs.escolha_322Code.GDchao_952Objects1.length = 0;
gdjs.escolha_322Code.GDchao_952Objects2.length = 0;
gdjs.escolha_322Code.GDchao_951Objects1.length = 0;
gdjs.escolha_322Code.GDchao_951Objects2.length = 0;
gdjs.escolha_322Code.GDportaObjects1.length = 0;
gdjs.escolha_322Code.GDportaObjects2.length = 0;
gdjs.escolha_322Code.GDescolha_951Objects1.length = 0;
gdjs.escolha_322Code.GDescolha_951Objects2.length = 0;
gdjs.escolha_322Code.GDescolha_952Objects1.length = 0;
gdjs.escolha_322Code.GDescolha_952Objects2.length = 0;
gdjs.escolha_322Code.GDescolha_953Objects1.length = 0;
gdjs.escolha_322Code.GDescolha_953Objects2.length = 0;

gdjs.escolha_322Code.eventsList0x5b7a18(runtimeScene);
return;

}

gdjs['escolha_322Code'] = gdjs.escolha_322Code;
