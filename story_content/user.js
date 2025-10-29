window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZStart",numString);
}

window.Script2 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZEnd",numString);
}

window.Script3 = function()
{
  var player = GetPlayer();
 var A = player.GetVar("Z_Random");

 var B = player.GetVar("Time_Intro");
 var C = player.GetVar("Z_Job");
 var D = player.GetVar("Z_Specialty");
 var E = player.GetVar("Z_Country");
 var F = player.GetVar("Z_FirstComfort");

 var String = "[RANDOM],"+A+",[TIME INTRO],"+B+",[JOB],"+C+",[SPECIALTY],"+D+",[COUNTRY],"+E+",[COMFORT],"+F;

 player.SetVar("String_00",String);

}

window.Script4 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.1127736697":player.GetVar("String_00")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

window.Script5 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script6 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script7 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script8 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script9 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script10 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script11 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script12 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script13 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script14 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script15 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script16 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script17 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script18 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script19 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script20 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script21 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script22 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script23 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script24 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script25 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script26 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script27 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script28 = function()
{
  var currentTime = new Date()
 var hours = currentTime.getHours()
 var minutes = currentTime.getMinutes()
 var seconds = currentTime.getSeconds()
 var numString=hours*60*60 + minutes*60 + seconds
var player = GetPlayer();
 player.SetVar("Time_ZCorrect",numString);
}

window.Script29 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.299149548":player.GetVar("TextEntry")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

window.Script30 = function()
{
  var player = GetPlayer();
 var A = player.GetVar("Z_Random");

 var B = player.GetVar("Z_FinalComfort");
 var C = player.GetVar("Z_Gamify");
 var D = player.GetVar("Z_Difficulty");

 var String = "[RANDOM],"+A+",[FINAL TX COMFORT],"+B+",[GAMIFY],"+C+",[COURSE DIFFICULTY],"+D;

 player.SetVar("String_21",String);

}

window.Script31 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.258570830":player.GetVar("String_21")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

window.Script32 = function()
{
  var player = GetPlayer();
 var A = player.GetVar("Z_Random");

 var B = player.GetVar("Z_FinalComfort");
 var C = player.GetVar("Z_Gamify");
 var D = player.GetVar("Z_Difficulty");

 var String = "[RANDOM],"+A+",[FINAL TX COMFORT],"+B+",[GAMIFY],"+C+",[COURSE DIFFICULTY],"+D;

 player.SetVar("String_21",String);

}

window.Script33 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.258570830":player.GetVar("String_21")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

window.Script34 = function()
{
  var player = GetPlayer();
 var A = player.GetVar("Z_Random");

 var B = player.GetVar("Z_FinalComfort");
 var C = player.GetVar("Z_Gamify");
 var D = player.GetVar("Z_Difficulty");

 var String = "[RANDOM],"+A+",[FINAL TX COMFORT],"+B+",[GAMIFY],"+C+",[COURSE DIFFICULTY],"+D;

 player.SetVar("String_21",String);

}

window.Script35 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.258570830":player.GetVar("String_21")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

window.Script36 = function()
{
  var player = GetPlayer();
 var A = player.GetVar("Z_Random");

 var B = player.GetVar("Z_FinalComfort");
 var C = player.GetVar("Z_Gamify");
 var D = player.GetVar("Z_Difficulty");

 var String = "[RANDOM],"+A+",[FINAL TX COMFORT],"+B+",[GAMIFY],"+C+",[COURSE DIFFICULTY],"+D;

 player.SetVar("String_21",String);

}

window.Script37 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.258570830":player.GetVar("String_21")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

window.Script38 = function()
{
  var player = GetPlayer();
 var A = player.GetVar("Z_Random");

 var B = player.GetVar("Z_FinalComfort");
 var C = player.GetVar("Z_Gamify");
 var D = player.GetVar("Z_Difficulty");

 var String = "[RANDOM],"+A+",[FINAL TX COMFORT],"+B+",[GAMIFY],"+C+",[COURSE DIFFICULTY],"+D;

 player.SetVar("String_21",String);

}

window.Script39 = function()
{
  var player = GetPlayer();    
    $.ajax({
	url: "https://docs.google.com/forms/d/1MG2Q9YM2Q-Y_oyu_S7s6DtphOT0BcCubitdhu6V4Tao/formResponse",
           type: "POST",
dataType: "jsonp",
           data: {
"entry.1334094819":player.GetVar("Z_Random"), 
"entry.258570830":player.GetVar("String_21")
},
           success: function(data)
           {
               alert(data); 
           }
         });

    return false;



}

};
