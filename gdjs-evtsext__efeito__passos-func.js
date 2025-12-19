gdjs.evtsExt__efeito__passos = {};

gdjs.evtsExt__efeito__passos.conditionTrue_0 = {val:false};
gdjs.evtsExt__efeito__passos.condition0IsTrue_0 = {val:false};
gdjs.evtsExt__efeito__passos.condition1IsTrue_0 = {val:false};


gdjs.evtsExt__efeito__passos.eventsList0x7f30fc = function(runtimeScene, eventsFunctionContext) {

{


{
{runtimeScene.getGame().getVariables().get("passos").add(1);
}}

}


}; //End of gdjs.evtsExt__efeito__passos.eventsList0x7f30fc
gdjs.evtsExt__efeito__passos.eventsList0x7f1474 = function(runtimeScene, eventsFunctionContext) {

{


{
{runtimeScene.getGame().getVariables().get("passos").add(1);
}}

}


}; //End of gdjs.evtsExt__efeito__passos.eventsList0x7f1474
gdjs.evtsExt__efeito__passos.eventsList0x7ef83c = function(runtimeScene, eventsFunctionContext) {

{


{
{runtimeScene.getGame().getVariables().get("passos").add(1);
}}

}


}; //End of gdjs.evtsExt__efeito__passos.eventsList0x7ef83c
gdjs.evtsExt__efeito__passos.eventsList0x7f054c = function(runtimeScene, eventsFunctionContext) {

{


{
{runtimeScene.getGame().getVariables().get("passos").sub(3);
}}

}


}; //End of gdjs.evtsExt__efeito__passos.eventsList0x7f054c
gdjs.evtsExt__efeito__passos.eventsList0x5b7f18 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = false;
{
gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = gdjs.evtTools.common.getVariableNumber(runtimeScene.getGame().getVariables().get("passos")) == 1;
}if (gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playSound(runtimeScene, "sons\\passos (1).ogg", false, 100, 1);
}
{ //Subevents
gdjs.evtsExt__efeito__passos.eventsList0x7f30fc(runtimeScene, eventsFunctionContext);} //End of subevents
}

}


{


gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = false;
{
gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = gdjs.evtTools.common.getVariableNumber(runtimeScene.getGame().getVariables().get("passos")) == 2;
}if (gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playSound(runtimeScene, "sons\\passos (2).ogg", false, 100, 1);
}
{ //Subevents
gdjs.evtsExt__efeito__passos.eventsList0x7f1474(runtimeScene, eventsFunctionContext);} //End of subevents
}

}


{


gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = false;
{
gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = gdjs.evtTools.common.getVariableNumber(runtimeScene.getGame().getVariables().get("passos")) == 3;
}if (gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playSound(runtimeScene, "sons\\passos (3).ogg", false, 100, 1);
}
{ //Subevents
gdjs.evtsExt__efeito__passos.eventsList0x7ef83c(runtimeScene, eventsFunctionContext);} //End of subevents
}

}


{


gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = false;
{
gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val = gdjs.evtTools.common.getVariableNumber(runtimeScene.getGame().getVariables().get("passos")) == 4;
}if (gdjs.evtsExt__efeito__passos.condition0IsTrue_0.val) {
{gdjs.evtTools.sound.playSound(runtimeScene, "sons\\passos (4).ogg", false, 100, 1);
}
{ //Subevents
gdjs.evtsExt__efeito__passos.eventsList0x7f054c(runtimeScene, eventsFunctionContext);} //End of subevents
}

}


{


{
}

}


}; //End of gdjs.evtsExt__efeito__passos.eventsList0x5b7f18


gdjs.evtsExt__efeito__passos.func = function(runtimeScene, parentEventsFunctionContext) {
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName];
  },
  createObject: function(objectName) {
    var objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      return parentEventsFunctionContext ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
    }
    return null;
  },
  getArgument: function(argName) {
    return "";
  }
};


gdjs.evtsExt__efeito__passos.eventsList0x5b7f18(runtimeScene, eventsFunctionContext);
return;
}

