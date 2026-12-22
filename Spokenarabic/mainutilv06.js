// bles functions

  var tatikinfover = 7;
  var mashmautinfover = 7;
  var beenheartaatikinfo = false;
  var beenhearmashmautinfo = false;
  
  var taatikfirstinput = true;
  var hebrewfirstinput = true;

  var blessingsJson;
  var proverbsJson;
  var lastindexbless = -1;
  var sameindexcountbless = 1;

  var lastindexproverbs = -1;
  var sameindexcountproverbs = 1;
  
  const infoStringPre =`<div class="container-fluid ">
  <div class="row">
    <div class="col" style="text-align:right;">משמעות:&nbsp<b>$$mashmaut</b></div>
  </div>
  <div class="row">
    <div class="col-6" style="text-align:right;">שורש:&nbsp<b>$$shoresh</b></div>
    <div class="col-6" style="text-align:right;">בנין:&nbsp<b>$$binian</b></div>
  </div> 
  <div class="row"> 
    <div class="col-6" style="text-align:right;">גזרה:&nbsp<b>$$gzera</b></div>
    <div class="col-6" style="text-align:right;">שם פעולה:&nbsp<b>$$peula</b></div>
  </div>
  <div class="row">
    <div class="col" style="text-align:right;">$$audio</div>
  </div>

 </div>`;        

const shlilaID = 
`<div class="custom-control custom-switch style="margin-left: 10px;">
 <input type="checkbox" class="custom-control-input" id="shlilaSwitches" onclick="shlilaonoff(this)" value="off">
<label class="custom-control-label mr-4" for="shlilaSwitches">שלילה</label>
</div>`;

  function setCookie(cname, cvalue) {
    document.cookie = cname + "=" + cvalue;
  }

  function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return 0;
  }

  // blessing

  function myFunctionBlessing() {
    const searchString ="[\u05B0-\u05C7]";
    let regex = new RegExp(searchString, 'g');
    
    $(document).ready(function () {
      $("#myInputBlessing").on("keyup", function () {
        var value = $(this).val();
        $("#myTableBlessing tbody tr").filter(function () {
         
          $(this).toggle($(this).text().replaceAll(regex,"").indexOf(value) > -1 )
        });
      });
    });
    }
    
    function showAccordionBless () {
     var _fontsize = "";
     if (screen.width < 700) {
      _fontsize = "";
     } else {
      _fontsize = 'class="h5"';
     }
      var str =` <div class="container search-table pt-2">
      <div class="has-search">
        <span class="fa fa-search form-control-feedback"></span> 
        <input   id="myInputBlessing"  class="form-control" type="text" placeholder="" aria-label="Search"  onkeyup="myFunctionBlessing()"  >
      </div> 
              
        <div class="search-list">
       <div class="table-responsive-sm pt-2" >
        <table id= "myTableBlessing" class="table  table-bordered text-right table-sm">
        <thead style="background-color:` + blesstblbc + `">
            <tr>
                <th>נושא</th>
                <th></th>
                <th>ברכה</th>
                <th>מענה</th>
            </tr>
          </thead>
          <tbody>` 
        
        for ( i =0; i< blessingsJson.blessings.length; i++) {
          for ( j =0; j< blessingsJson.blessings[i].val.length; j++) {
            var _tooltip ="";
            var _more =""
            var _pointer =""
            if ( blessingsJson.blessings[i].val[j].nts.length > 1) {
              str1 = blessingsJson.blessings[i].val[j].nts.replaceAll(" ", "")
              str1 = str1.replaceAll(")", "")
              str1 = str1.replaceAll("(", "") + i
              _more = " ..."
              _pointer = `style="cursor: pointer;"`
             // _tooltip = `<tr onclick = showNotes(this) href="#" data-toggle="tooltip" title= "` + val[i].nts +`">`
              _tooltip = `<tr  onclick = showNotesBless("` + str1 + `") href="#" tabindex="0"  data-boundary = "viewport" data-placement="top" data-toggle="`  + str1 + `" data-trigger="focus"  title ="`  + blessingsJson.blessings[i].val[j].nts + `">`        
           
            } else {
             // _tooltip = `<tr onclick = showNotesProverbs(this)>`;
               _more = ""
               _pointer =""
            }
          str = str + _tooltip 
          //str = str + `<tr>`
          if (j==0) {
            str = str + 
            `<td>` + blessingsJson.blessings[i].category +`</td>`
          } else {
            str = str +
            `<td> </td>` 
          } 
          str = str + 
          
          `<td ` + _pointer + `><div ` + _fontsize + `>ع</div><div>ע</div></td>
          <td ` + _pointer + `><div  ` + _fontsize + `>` + blessingsJson.blessings[i].val[j].bls + _more + `</div><div>` +  blessingsJson.blessings[i].val[j].blsH + `</div></td>` +
          `<td ` + _pointer + `><div ` + _fontsize + `>` + blessingsJson.blessings[i].val[j].rsp + `</div><div>` +  blessingsJson.blessings[i].val[j].rspH + `</div></td>` +

         `</tr>`; 
          }
        }
        str = str + `
         </tbody>
        </table>
        </div> </div>`
       document.getElementById("accordionBless").innerHTML=str + '</div></div>';
    }

//     function showAccordionBless () {
//      var str ="";
//      for ( i =0; i< blessingsJson.blessings.length; i++) {
       
//        str = str + `<div id="blessmain"> <div class="card" >
//        <div id = "blesscardh` + i + `" class="card-header">
//        <a class="btn btn-header-link collapsed" data-toggle="collapse" href="#collapseBless` + i + `" onclick="showBlessing(` + i + `)" >
//           ` + blessingsJson.blessings[i].category + `
//         </a>

//       </div>
//       <div id="collapseBless` + i + `" class="collapse" data-parent="#accordionBless">
//         <div class="card-body p-0">
//          <div class="table-responsive-sm" >
//           <table class="table table-striped table-bordered text-right table-sm">
//             <thead style="background-color:` + blesstblbc + `">
//               <tr>
//                 <th></th>
//                 <th>ברכה</th>
//                 <th>מענה</th>
//               </tr>
//             </thead>
//             <tbody id = "tablebody` + i +`"> </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//    </div></div>`
 
//   }
    
//     document.getElementById("accordionBless").innerHTML=str + '</div></div>';
// }
// function showBlessing(index) {
//     var _fontsize = "";
//     if (screen.width < 700) {
//       _fontsize = "";
//     } else {
//       _fontsize = 'class="h5"';
//     }
//     //document.getElementById("notesbless").innerHTML=`<i class ="fa fa-commenting-o fa-lg" aria-hidden="true" ></i>&nbsp&nbsp`;
//     let val = blessingsJson.blessings[index].val;
//     var _body = "";
   
//     for (var i = 0; i < val.length; i++) {

//         var _tooltip ="";
//         var _more =""
//         var _pointer =""
//         if ( val[i].nts.length > 1) {
//           str = val[i].nts.replaceAll(" ", "")
//           str = str.replaceAll(")", "")
//           str = str.replaceAll("(", "") + i
//           _more = " ..."
//           _pointer = `style="cursor: pointer;"`
//          // _tooltip = `<tr onclick = showNotes(this) href="#" data-toggle="tooltip" title= "` + val[i].nts +`">`
//           _tooltip = `<tr  onclick = showNotes("` + str + `") href="#" tabindex="0"  data-boundary = "viewport" data-placement="top" data-toggle="`  + str + `" data-trigger="focus"  title ="`  + val[i].nts + `">`        

//         } else {
//           //_tooltip = `<tr onclick = showNotes(this)>`;
//           _more = ""
//           var _pointer =""
//         }
//       _body += _tooltip +
//                 `<td ` + _pointer + `><div ` + _fontsize + `>ع</div><div>ע</div></td>
//                 <td ` + _pointer + `><div  ` + _fontsize + `>` + val[i].bls + _more + `</div><div>` +  val[i].blsH + `</div></td>` +
//                 `<td ` + _pointer + `><div ` + _fontsize + `>` + val[i].rsp + `</div><div>` +  val[i].rspH + `</div></td>` +
//               `</tr>`; 
//     }
//     document.getElementById("tablebody" + index).innerHTML=_body;
//     document.getElementById("blesscardh" + index).style.backgroundColor=blesstblbc; 
   
//     if (lastindexbless == -1  ) {      
//       lastindexbless = index;
//     } else {
//       if (lastindexbless == index) {
//          if(sameindexcountbless % 2 != 0) {
//           // document.getElementById("blesscardh" + lastindexbless).style.backgroundColor="#f8f9fa";
           
//          }
//          sameindexcountbless++
//       } else {
//         // document.getElementById("blesscardh" + lastindexbless).style.backgroundColor="#f8f9fa";
         
//          sameindexcountbless =1;
//       }
//       lastindexbless = index;
    
//     }
    
//   }
  
 
  function showNotesBless(thisTitle) {
   
   
    if ( thisTitle.length > 1) {    
      $('[data-toggle="' + thisTitle + '"]').popover("toggle");
    }
  }
 
// //proverbs
// function cleanNikud( str) {
//   const searchString ="[\u05B0-\u05C7]";
//   let regex = new RegExp(searchString, 'g');
//   return str.replace(regex, "")
// }

// function showProverbs(index) {
//   //document.getElementById("notesproverbs").innerHTML=`<i class="fa fa-commenting-o fa-lg" aria-hidden="true" ></i>&nbsp&nbsp`;
//   let val = proverbsJson.proverbs[index].val;
//   var _body = "";
//   for (var i = 0; i < val.length; i++) {
//     var _tooltip ="";
//     var _more =""
//     var _pointer =""
//     if ( val[i].nts.length > 1) {
//       str = val[i].nts.replaceAll(" ", "")
//       str = str.replaceAll(")", "")
//       str = str.replaceAll("(", "") + i
//       _more = " ..."
//       _pointer = `style="cursor: pointer;"`
//      // _tooltip = `<tr onclick = showNotes(this) href="#" data-toggle="tooltip" title= "` + val[i].nts +`">`
//       _tooltip = `<tr  onclick = showNotesProverbs("` + str + `") href="#" tabindex="0"  data-boundary = "viewport" data-placement="top" data-toggle="`  + str + `" data-trigger="focus"  title ="`  + val[i].nts + `">`        
   
//     } else {
//      // _tooltip = `<tr onclick = showNotesProverbs(this)>`;
//        _more = ""
//        _pointer =""
//     }
   
//     _body += _tooltip +              
//              `<td ` + _pointer + `>` + val[i].proverb + _more + `</td>` +
//              `<td ` + _pointer + `>` + val[i].meaning + `</td>` +
//             `</tr>`; 
//   }
//   document.getElementById("tablebodyProverbs" + index).innerHTML=_body;
//   document.getElementById("proverbscardh" + index).style.backgroundColor=proverbstblbc;
//   if (lastindexproverbs == -1  ) {      
//     lastindexproverbs = index;
//   } else {
//     if (lastindexproverbs == index) {
//        if(sameindexcountproverbs % 2 != 0) {
//          //document.getElementById("proverbscardh" + lastindexproverbs).style.backgroundColor="#808080";
//        }
//        sameindexcountproverbs++
//     } else {
//       // document.getElementById("proverbscardh" + lastindexproverbs).style.backgroundColor="#808080";
//        sameindexcountproverbs =1;
//     }
//     lastindexproverbs = index;
  
//   }

// }


function showNotesProverbs(thisTitle) {
  
  if ( thisTitle.length > 1) {
         $('[data-toggle="' + thisTitle + '"]').popover("toggle");  
   }
} 

function myFunctionx() {
const searchString ="[\u05B0-\u05C7]";
let regex = new RegExp(searchString, 'g');

$(document).ready(function () {
  $("#myInputx").on("keyup", function () {
    var value = $(this).val();
    $("#myTable tbody tr").filter(function () {
     
      $(this).toggle($(this).text().replaceAll(regex,"").indexOf(value) > -1 )
    });
  });
});
}

function showAccordionProverbs () {
  var str =` <div class="container search-table pt-2">
  <div class="has-search">
    <span class="fa fa-search form-control-feedback"></span> 
    <input   id="myInputx"  class="form-control" type="text" placeholder="" aria-label="Search"  onkeyup="myFunctionx()"  >
  </div> 
					
		<div class="search-list">
   <div class="table-responsive-sm pt-2" >
    <table id= "myTable" class="table  table-bordered text-right table-sm">
    <thead style="background-color:` + proverbstblbc + `">
        <tr>
          <th class = "text-white">נושא</th>
          <th class = "text-white">פתגם</th>
          <th class = "text-white">משמעות</th>
        </tr>
      </thead>
      <tbody>` 
    
    for ( i =0; i< proverbsJson.proverbs.length; i++) {
      for ( j =0; j< proverbsJson.proverbs[i].val.length; j++) {
        var _tooltip ="";
        var _more =""
        var _pointer =""
        if ( proverbsJson.proverbs[i].val[j].nts.length > 1) {
          str1 = proverbsJson.proverbs[i].val[j].nts.replaceAll(" ", "")
          str1 = str1.replaceAll(")", "")
          str1 = str1.replaceAll("(", "") + i
          _more = " ..."
          _pointer = `style="cursor: pointer;"`
         // _tooltip = `<tr onclick = showNotes(this) href="#" data-toggle="tooltip" title= "` + val[i].nts +`">`
          _tooltip = `<tr  onclick = showNotesProverbs("` + str1 + `") href="#" tabindex="0"  data-boundary = "viewport" data-placement="top" data-toggle="`  + str1 + `" data-trigger="focus"  title ="`  + proverbsJson.proverbs[i].val[j].nts + `">`        
       
        } else {
         // _tooltip = `<tr onclick = showNotesProverbs(this)>`;
           _more = ""
           _pointer =""
        }
      str = str + _tooltip 
      //str = str + `<tr>`
      if (j==0) {
        str = str + 
        `<td>` + proverbsJson.proverbs[i].category +`</td>`
      } else {
        str = str +
        `<td> </td>` 
      } 
      str = str + 
      `<td><div>` +  proverbsJson.proverbs[i].val[j].proverb  + `</div><div>` +   proverbsJson.proverbs[i].val[j].proverbA + `</div></td>` +
      `<td ` + _pointer + `>` + proverbsJson.proverbs[i].val[j].meaning  + _more + `</td>` +
       
     `</tr>`; 
      }
    }
    str = str + `
     </tbody>
    </table>
    </div> </div>`
   document.getElementById("accordionProverbs").innerHTML=str + '</div></div>';
}

var playing = false;
var play_name = "";  
var audio_avar = document.createElement("AUDIO");
var audio_hoveh = document.createElement("AUDIO");
var audio_atid = document.createElement("AUDIO");
var audio_tzivui = document.createElement("AUDIO");
var audio_poal = document.createElement("AUDIO");
var audio_paul = document.createElement("AUDIO");
var audio_sentence = document.createElement("AUDIO");

function stopAudio()
{
  try {
  audio_avar.load();
  audio_hoveh.load();
  audio_atid.load();
  audio_tzivui.load();
  audio_poal.load();
  audio_paul.load();
  audio_sentence.load();
  playing = false; 
  document.getElementById("play-avar").innerHTML=  `<i class="small fa fa-play"></i>`
  document.getElementById("play-atid").innerHTML=  `<i class="small fa fa-play"></i>`
  document.getElementById("play-hoveh").innerHTML=  `<i class="small fa fa-play"></i>`
  document.getElementById("play-tzivui").innerHTML=  `<i class="small fa fa-play"></i>`
  document.getElementById("play-poal").innerHTML=  `<i class="small fa fa-play"></i>`
  document.getElementById("play-paul").innerHTML=  `<i class="small fa fa-play"></i>`
  document.getElementById("play-sentence").innerHTML=  `<i class="small fa fa-play"></i>`
  clearpopover();
  } catch (err) {}
}

audio_avar.onended = function () {
  document.getElementById("play-avar").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false; 
  clearpopover(); 
 }

 audio_atid.onended = function () {
  document.getElementById("play-atid").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false;  
  clearpopover();
 }
 
 audio_hoveh.onended = function () {
  document.getElementById("play-hoveh").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false; 
  clearpopover(); 
 }
 audio_tzivui.onended = function () {
  document.getElementById("play-tzivui").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false; 
  clearpopover(); 
 }
 audio_poal.onended = function () {
  document.getElementById("play-poal").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false; 
  clearpopover(); 
 }

 audio_paul.onended = function () {
  document.getElementById("play-paul").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false; 
  clearpopover(); 
 }

 audio_sentence.onended = function () {
  document.getElementById("play-sentence").innerHTML=  `<i class="small fa fa-play"></i>`
  playing = false; 
  clearpopover(); 
 }

 function clearpopover() {
  $('[data-toggle="popover_avar"]').popover("hide");
  $('[data-toggle="popover_hoveh"]').popover("hide");
  $('[data-toggle="popover_atid"]').popover("hide");
  $('[data-toggle="popover_tzivui"]').popover("hide");
  $('[data-toggle="popover_poal"]').popover("hide");
  $('[data-toggle="popover_paul"]').popover("hide");
 }
 
 function play(name)
 
 {
  
   clearpopover(); 
   
   if (! playing) {
     if (name == 'avar') {
      document.getElementById("play-avar").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'avar'; 
      $('[data-toggle="popover_avar"]').popover("show");
      audio_avar.play();
      
     } else if (name == 'atid') {
     document.getElementById("play-atid").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'atid'; 
      audio_atid.play();
      $('[data-toggle="popover_atid"]').popover("show");
     } else if (name == 'hoveh') {
      document.getElementById("play-hoveh").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'hoveh'; 
      audio_hoveh.play();
      $('[data-toggle="popover_hoveh"]').popover("show");
    } else if (name == 'tzivui') {
      document.getElementById("play-tzivui").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'tzivui'; 
      audio_tzivui.play();
      $('[data-toggle="popover_tzivui"]').popover("show");
    } else if (name == 'poal') {
      document.getElementById("play-poal").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'poal'; 
      audio_poal.play();
      $('[data-toggle="popover_poal"]').popover("show");
    } else if (name == 'paul') {
      document.getElementById("play-paul").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'paul'; 
      audio_paul.play();
      $('[data-toggle="popover_paul"]').popover("show");
    
    } else if (name == 'sentence') {
      document.getElementById("play-sentence").innerHTML=  `<i class="small fa fa-pause"></i>`
      playing = true;
      play_name = 'sentence'; 
      audio_sentence.play();
      $('[data-toggle="popover_sentence"]').popover("show");
    } 
   } else {
     if (name == play_name ) {
       if (name == 'avar') {
         document.getElementById("play-avar").innerHTML=  `<i class="small fa fa-play"></i>`
         playing = false;
         audio_avar.pause();
       } else if (name == 'atid') {
         document.getElementById("play-atid").innerHTML=  `<i class="small fa fa-play"></i>`
         playing = false;
         audio_atid.pause();
       } else if (name == 'hoveh') {
         document.getElementById("play-hoveh").innerHTML=  `<i class="small fa fa-play"></i>`
         playing = false;
         audio_hoveh.pause();
       } else if (name == 'tzivui') {
          document.getElementById("play-tzivui").innerHTML=  `<i class="small fa fa-play"></i>`
          playing = false;
          audio_tzivui.pause();
        } else if (name == 'poal') {
          document.getElementById("play-poal").innerHTML=  `<i class="small fa fa-play"></i>`
          playing = false;
          audio_poal.pause();
        } else if (name == 'paul') {
          document.getElementById("play-paul").innerHTML=  `<i class="small fa fa-play"></i>`
          playing = false;
          audio_paul.pause();
       } else if (name == 'sentence') {
        document.getElementById("play-sentence").innerHTML=  `<i class="small fa fa-play"></i>`
        playing = false;
        audio_sentence.pause();
     }
     } else  {
       if (play_name == 'avar') {
         document.getElementById("play-avar").innerHTML=  `<i class="small fa fa-play"></i>`
         audio_avar.load();
        
       } else if (play_name == 'atid') {
         document.getElementById("play-atid").innerHTML=  `<i class="small fa fa-play"></i>`
         audio_atid.load();
         
      } else if (play_name == 'hoveh') {
         document.getElementById("play-hoveh").innerHTML=  `<i class="small fa fa-play"></i>`
         audio_hoveh.load();
        
      } else if (play_name == 'tzivui') {
          document.getElementById("play-tzivui").innerHTML=  `<i class="small fa fa-play"></i>`
          audio_tzivui.load();
      } else if (play_name == 'poal') {
          document.getElementById("play-poal").innerHTML=  `<i class="small fa fa-play"></i>`
          audio_poal.load();
      } else if (play_name == 'paul') {
          document.getElementById("play-paul").innerHTML=  `<i class="small fa fa-play"></i>`
          audio_paul.load();
      }   else if (play_name == 'sentence') {
        document.getElementById("play-sentence").innerHTML=  `<i class="small fa fa-play"></i>`
        audio_sentence.load();
      }  
      if (name == 'avar') {
         document.getElementById("play-avar").innerHTML=  `<i class="small fa fa-pause"></i>`
         playing = true;
         play_name = 'avar'
         audio_avar.play();
         $('[data-toggle="popover_avar"]').popover("show");
      } else if (name == 'atid') {
         document.getElementById("play-atid").innerHTML=  `<i class="small fa fa-pause"></i>`
         playing = true;
         play_name = 'atid'
         audio_atid.play();
         $('[data-toggle="popover_atid"]').popover("show");
      } else if (name == 'hoveh') {
         document.getElementById("play-hoveh").innerHTML=  `<i class="small fa fa-pause"></i>`
         playing = true;
         play_name = 'hoveh'
         audio_hoveh.play();
         $('[data-toggle="popover_hoveh"]').popover("show");
      } else if (name == 'tzivui') {
          document.getElementById("play-tzivui").innerHTML=  `<i class="small fa fa-pause"></i>`
          playing = true;
          play_name = 'tzivui'
          audio_tzivui.play();
          $('[data-toggle="popover_tzivui"]').popover("show");
      } else if (name == 'poal') {
          document.getElementById("play-poal").innerHTML=  `<i class="small fa fa-pause"></i>`
          playing = true;
          play_name = 'poal'
          audio_poal.play();
          $('[data-toggle="popover_poal"]').popover("show");
      } else if (name == 'paul') {
          document.getElementById("play-paul").innerHTML=  `<i class="small fa fa-pause"></i>`
          playing = true;
          play_name = 'paul'
          audio_paul.play();
          $('[data-toggle="popover_paul"]').popover("show");
      } else if (name == 'sentence') {
        document.getElementById("play-sentence").innerHTML=  `<i class="small fa fa-pause"></i>`
        playing = true;
        play_name = 'sentence'
        audio_sentence.play();
        $('[data-toggle="popover_sentence"]').popover("show");
    }
     
   } 
   } 
}

function srcAudio( data) {

  if ( data.sentences.root != "empty" ) {
    binianSentenceName = data.sentences.binian.substring(data.sentences.binian.indexOf(" "),data.sentences.binian.length).trim();
    if ( binianSentenceName.indexOf(" ") != -1 ) {
      binianSentenceName = binianSentenceName.substring(binianSentenceName.indexOf(" "),binianSentenceName.length).trim();
    }
    audioSentenceName =  data.sentences.root + "_" + binianSentenceName;
    // for now supports only one audio per root. the last sentence marked with yes
    audio_sentence.setAttribute("src","./audio/" + audioSentenceName + "_sentence.mp3");
    
  }

  if ( data.audio.root != "empty" ) {
    binianName = data.audio.binian.substring(data.audio.binian.indexOf(" "),data.audio.binian.length).trim();
    if ( binianName.indexOf(" ") != -1 ) {
      binianName = binianName.substring(binianName.indexOf(" "),binianName.length).trim();
    }
   
    audioName =  data.audio.root + "_" + binianName;

    audio_avar.setAttribute("src","./audio/" + audioName + "_avar.mp3");
    audio_hoveh.setAttribute("src","./audio/" + audioName + "_hoveh.mp3");
    audio_atid.setAttribute("src","./audio/" + audioName + "_atid.mp3");
    if (data.audio.zivoi == "yes") {
      audio_tzivui.setAttribute("src","./audio/" + audioName + "_tzivui.mp3");
    }
    if (data.audio.poal == "yes") {
      audio_poal.setAttribute("src","./audio/" + audioName + "_poal.mp3");
    }
    if (data.audio.paul == "yes") {
      audio_paul.setAttribute("src","./audio/" + audioName + "_paul.mp3");
    }
    
  
  }

}

function buildAudioStr(data, topic, playId,topbottom, tblstr,stl, shlila) {
  var audionYesNo = false
 
  if ( data.audio.root != "empty" &&  shlila ) {
    
    audionYesNo = true
    if (topic == `ציווי` && data.audio.zivoi == "no") {
      audionYesNo = false;
    } else if (topic == `בינוני פועל` && data.audio.poal == "no") {
      audionYesNo = false;
    } else if (topic == `בינוני פעול` && data.audio.paul == "no") {
      audionYesNo = false;
    }
  }
  
 
  str = `<` + tblstr + ` ` + stl + ` >` + topic
  
  if (audionYesNo) {
    str += `<br>`
   
    combinedroot = data.audio.root + data.audio.binian;
    combinedid = data.root.id
    
    if (data.root.id.trim().indexOf(" ") == -1) {
      combinedid = data.root.id + data.root.binian
    }
    
    if (combinedroot.replaceAll(" ", "") == combinedid.replaceAll(" ", "") ) {
      str +=  `<a id ="play-` + playId + `"class="btn" role="button" onclick = "play('` + playId + `')">`        
    } else {
      str +=  `<a id ="play-` + playId + `" tabindex="0" class="btn" role="button" data-boundary = "viewport" data-placement="` + topbottom + `" data-toggle="popover_` + playId + `" data-trigger="focus"  data-content=" השמעת `  + data.audio.root + `– פועל באותו בנין ומשקל" onclick = "play('` + playId + `')">`        
    }
    
    str += `<i class="small fa fa-play"></i>`
  }
  str += `</` + tblstr + `>`
  
  return str;
}

var _sentences = null;

function displayRootAjax (rootprm, errormsg)
{
 
  $.ajax({
    
    url: serverurl + "hataiotv2/" + rootprm ,
     dataType: 'json',
     success: function(data) {
     
     srcAudio(data);
     table1 = `<div class="table-responsive  mb-1 mt-1" >
     <table class="table table-striped table-bordered text-right ">
     <tbody id = "body">`;
        
     table1s = `<div class="table-responsive  mb-1 mt-1" >
     <table class="table table-striped table-bordered text-right ">
     <tbody id = "body">`;

     table1 += '<tr>';
     table1 +=  '<td  style="background-color:rgb(185, 255, 245)"></td>';
     table1 +=  buildAudioStr(data, "עבר" , "avar" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, true )
     table1 +=  buildAudioStr(data, "הווה" , "hoveh" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, true )
     table1 +=  buildAudioStr(data, "עתיד" , "atid" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"` , true )
     table1 += '</tr>';
     
     table1s += '<tr>';
     table1s +=  '<td  style="background-color:rgb(185, 255, 245)"></td>';
     table1s +=  buildAudioStr(data, "עבר" , "avar" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"` , false )
     table1s +=  buildAudioStr(data, "הווה" , "hoveh" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, false )
     table1s +=  buildAudioStr(data, "עתיד" , "atid" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"` , false )
     table1s += '</tr>';

     for (var i = 0; i < data.root.hataiot.length; i++) {
         table1 += '<tr>';
         table1 +=  '<td class="text-secondary fst-italic">' + data.root.hataiot[i].who + '</td>';
         table1 +=  '<td>' + data.root.hataiot[i].avar + '</td>';
         table1 +=  '<td>' + data.root.hataiot[i].hoveh + '</td>';
         table1 +=  '<td>' + data.root.hataiot[i].atid + '</td>';
         table1 += '</tr>';

      }
      
      for (var i = 0; i < data.root.hataiot.length; i++) {
        table1s += '<tr>';
        table1s +=  '<td class="text-secondary fst-italic">' + data.root.hataiot[i].who + '</td>';
        table1s +=  '<td>' + data.root.hataiot[i].avarS + '</td>';
        table1s +=  '<td>' + data.root.hataiot[i].hovehS + '</td>';
        table1s +=  '<td>' + data.root.hataiot[i].atidS + '</td>';
        table1s += '</tr>';

     }
     table1 += '<tr>';
     table1 +=  '<td  style="background-color:rgb(185, 255, 245)"></td>';
     table1 +=  buildAudioStr(data, "ציווי" , "tzivui" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, true )
     table1 +=  buildAudioStr(data, "בינוני פועל" , "poal" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, true )
     table1 +=  buildAudioStr(data, "בינוני פעול" , "paul" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, true )
     table1 += '</tr>';

     table1s += '<tr>';
     table1s +=  '<td  style="background-color:rgb(185, 255, 245)"></td>';
     table1s +=  buildAudioStr(data, "ציווי" , "tzivui" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, false )
     table1s +=  buildAudioStr(data, "בינוני פועל" , "poal" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, false )
     table1s +=  buildAudioStr(data, "בינוני פעול" , "paul" , "top" ,"td" , `style="background-color:rgb(185, 255, 245)"`, false )
     table1s += '</tr>';

      for (var i = 0; i < data.root.hataiot.length; i++) {
         if (i == 1 ||  i == 2 || i == 6) {
         table1 += '<tr>';
         table1 +=  '<td class="text-secondary fst-italic">' + data.root.hataiot[i].who + '</td>';
         table1 +=  '<td>' + data.root.hataiot[i].zivoi + '</td>';
         table1 +=  '<td>' + data.root.hataiot[i].poel + '</td>';
         table1 +=  '<td>' + data.root.hataiot[i].paul + '</td>';
         table1 += '</tr>';
         }
       }
       
      for (var i = 0; i < data.root.hataiot.length; i++) {
        if (i == 1 ||  i == 2 || i == 6) {
        table1s += '<tr>';
        table1s +=  '<td class="text-secondary fst-italic">' + data.root.hataiot[i].who + '</td>';
        table1s +=  '<td>' + data.root.hataiot[i].zivoiS + '</td>';
        table1s +=  '<td>' + data.root.hataiot[i].poelS + '</td>';
        table1s +=  '<td>' + data.root.hataiot[i].paulS + '</td>';
        table1s += '</tr>';
        }
      }
      
       table1 += "</tbody>"; 
       table1s += "</tbody>"; 
       
       table = table1;
       tableS = table1s;

       document.getElementById("divTable").innerHTML= table;
       //document.getElementById("myInputTaatik").value = data.shoresh;
       
       var inf = infoStringPre;
  
       combinedroot = data.audio.root + data.audio.binian;
       combinedid = data.root.id
       
       if (data.root.id.trim().indexOf(" ") == -1) {
         combinedid = data.root.id + data.root.binian
       }
       
       if (data.sentences.root != "empty"  && data.sentences.sentences.length > 0 ) {
        _sentences = data.sentences.sentences;
        inf = inf.replace("$$audio", `<div id="sentencemain"> <div class="card mt-1" >
        <div id = "sentenceh" class="card-header">
        <a class="btn btn-header-link collapsed" data-toggle="collapse" href="#collapseSntence" onclick="showSentences(_sentences)" >
           משפטים לדוגמה
         </a>
 
       </div>
       <div id="collapseSntence" class="collapse" >
         <div class="card-body p-0">
          <div class="table-responsive-sm" >
           <table class="table table-striped table-bordered text-right table-sm">
             <thead style="background-color:rgb(185, 255, 245)">
               <tr>
                 <th></th>
                 <th class = "text-center" colspan="2">שימוש</th>
                 
                 <th class = "text-center" colspan="2">דוגמה</th>
                
               </tr>
               <tr>
                 <th></th>
                 <th>ع</th>
                 <th>ע</th>
                 <th>ع</th>
                 <th>ע</th>
               </tr>
             </thead>
             <tbody id = "sentencetablebody"> </tbody>
           </table>
         </div>
       </div>
     </div>
    </div></div>`);
       } else {
        inf = inf.replace("$$audio", "");
       }

       
       inf = inf.replace("$$shoresh", data.root.shoresh + " , " + data.root.shoreshArabic);
       inf = inf.replace("$$mashmaut", cleanMashmaut(data.root.mashmaut));
       inf = inf.replace("$$binian", data.root.binian);
       inf = inf.replace("$$gzera", data.root.gizra);
       inf = inf.replace("$$peula", data.root.peula);

       document.getElementById("infform").innerHTML= inf;
       document.getElementById("shlilaID").innerHTML= shlilaID;
       
      // document.getElementById("noteshome").innerHTML=`<i class="fa fa-commenting-o fa-lg" aria-hidden="true text-right" ></i>&nbsp&nbsp`  + data.root.heaarot;
       return;
     },
     error: function(jqXHR, textStatus, errorThrown) {
       httprtr++;
       if (jqXHR.status == 404 ) { 
        document.getElementById("divTable").innerHTML= "";
        document.getElementById("infform").innerHTML= `<h5 class = "mr-sm-3 mt=5">` + errormsg + `</h5>`;
       } else if (httprtr > 2) {
         document.getElementById("divTable").innerHTML= "";
         document.getElementById("infform").innerHTML= `<h5 class = "mr-sm-3 mt=5"> תקלה במערכת, נסו שוב מאוחר יותר</h5>`; 
       } else {
        setTimeout(() => {
        displayRootAjax(rootprm,errormsg);
      }, 200) // if there was an error, wait 200 ms and re-run the function               
    
     }
      
     } 
 });
}

//home functiones 
function displayRoots ( ) {
  document.getElementById("infform").innerHTML= '<div class="spinner-border text-primary  mr-5 "></div>';  
  let hval = document.getElementById("myInputHebrew").value;
  let tval = document.getElementById("myInputTaatik").value;
  
  taatikfirstinput = true;
  hebrewfirstinput = true;
  
  let errormsg = (tval.length >=  hval.length?  "שורש לא נמצא" : "משמעות לא נמצאה או שיש מספר אפשריות עבור אותה משמעות ויש לבחור מתוך הרשימה");
  let rootprm = (hval.length >= tval.length ?   hval : tval);
  httprtr = 0;
  displayRootAjax(rootprm,errormsg);
 
 }


function cleanMashmaut( str) {
  var msmt =  "";
  for ( i = 0; i < str.length; i++ ) {
    indx = str[i].indexOf("-");
    var tmpstr ="";
    if (indx > -1) {
      tmpstr = str[i].substring(0, indx).trim();
    } else {
      tmpstr = str[i];
    }
    indx = tmpstr.indexOf("-");
    
    if (indx > -1) {
      tmpstr = tmpstr.substring(0, indx).trim();
    }
    msmt += tmpstr;
    if ( i < str.length - 1) {
      msmt += ", ";
    }
  }
  return msmt;
}

function focusHebSearch(x) {
  taatikfirstinput = true;
  hebrewfirstinput = true;
  
}

function clearHebSearch(x) {

  document.getElementById("myInputHebrew").value = "";
  document.getElementById("divTable").innerHTML= "";
  document.getElementById("infform").innerHTML= "";
  document.getElementById("shlilaID").innerHTML= "";
 // document.getElementById("noteshome").innerHTML= `<i class="fa fa-commenting-o fa-lg" aria-hidden="true" ></i>`;
}

function focusTatSearch(x) {
  taatikfirstinput = true;
  hebrewfirstinput = true;
  
}

 function clearTatSearch(x) {
 
  document.getElementById("myInputTaatik").value = "";
  document.getElementById("divTable").innerHTML= "";
  document.getElementById("infform").innerHTML= "";
  document.getElementById("shlilaID").innerHTML= "";
 // document.getElementById("noteshome").innerHTML= `<i class="fa fa-commenting-o fa-lg" aria-hidden="true" ></i>`;
  
}

function shlilaonoff(event) {
  stopAudio();
  if (event.value == "off") {
    event.value = "oמ";
    document.getElementById("divTable").innerHTML= tableS;
  } else {
    event.value = "off";
    document.getElementById("divTable").innerHTML= table;
 }
}

function keypress(key) {
  if (key.keyCode == 13 ) {
    document.body.click();
    displayRoots();
    
  }

}

function showSentences(data) {
  
  var _body = "";
  var  _audioStr = "";
  for (var i = 0; i < data.length; i++) {
   
    if (data[i].audio == "yes") {
      _audioStr =  `<a id ="play-sentence"class="btn" role="button" onclick = "play('sentence')"><i class="small fa fa-play"></i>`  
    } else {
      _audioStr = ""
    }
    
    _body += 
             `<tr> 
              <td>` +_audioStr + `</td>
              <td>` + data[i].usea + `</td>
              <td>` + data[i].useh + `</td>
              <td>` + data[i].exmpla + `</td>
              <td>` + data[i].exmplh + `</td>
            </tr>`; 
  }
  document.getElementById("sentencetablebody" ).innerHTML=_body;
}

// belonging
function displayBelonging() {
data =  belongingJson.belonging; 
var tbl =`<div class="table-responsive  mb-1 mt-1" >
          <table class="table table-striped table-bordered  table-sm text-right ">
            <thead style="background-color:rgb(0, 193, 193)">
              <tr>
                <th></th>
                <th>זכר</th>
                <th>נקבה</th>
                <th>של</th>
                <th>יש</th>
                </tr>
                </thead>
            <tbody id = "body">`;   

          for (var i = 0; i < data.length; i++) {
            tbl += '<tr>';
            tbl +=  '<td class="text-secondary fst-italic">' + data[i].who + '</td>';
            tbl +=  '<td>' +  data[i].male + '</td>';
            tbl +=  '<td>' +  data[i].female + '</td>';
            tbl +=  '<td>' +  data[i].shel + '</td>';
            tbl +=  '<td>' +  data[i].yesh + '</td>';
            tbl += '</tr>';
            }
            tbl += '<tr>';
            tbl +=  '<td  style="background-color:rgb(0, 193, 193)"></td>';
            tbl +=  '<td  style="background-color:rgb(0, 193, 193)"><b>אשר, ש</b></td>';
            tbl +=  '<td  style="background-color:rgb(0, 193, 193)"><b>לרצות</b></td>';
            tbl +=  '<td  style="background-color:rgb(0, 193, 193)"><b>צריך</b></td>';
            tbl += `<td style="background-color:rgb(0, 193, 193)"></td>`
            tbl += '</tr>';

  

            for (var i = 0; i < data.length; i++) {
              tbl += '<tr>';
              tbl +=  '<td class="text-secondary fst-italic">' +data[i].who + '</td>';
              tbl +=  '<td>' + data[i].asher + '</td>';
              tbl +=  '<td>' + data[i].want + '</td>';
              tbl +=  '<td>' + data[i].need + '</td>';
              tbl += '</tr>';
           }

           document.getElementById("belongingtable").innerHTML= tbl;
          }

