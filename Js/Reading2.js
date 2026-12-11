

let i = 0;



const {textesA1} = await import('./textesA1.js');
const {textesA2} = await import('./textesA2.js');
const {textesB1} = await import('./textesB1.js');
const {textesB2} = await import('./textesB2.js');

const menu = document.querySelector('.menu');
const menuList = document.getElementById('menuList');
const documentAll = document.getElementById('documentAll');

menuList.classList.add('menuList');
menu.addEventListener('click', () => {
  documentAll.classList.add('documentAll');
  menuList.classList.add('menuList-ouvert');

  menuList.innerHTML = `
     <li class="X"><svg onclick="location.reload()"
     xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#531607"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg></li>
  
         <li class='menuElement'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm146.5-204.5Q340-521 340-580t40.5-99.5Q421-720 480-720t99.5 40.5Q620-639 620-580t-40.5 99.5Q539-440 480-440t-99.5-40.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm100-95.5q47-15.5 86-44.5-39-29-86-44.5T480-280q-53 0-100 15.5T294-220q39 29 86 44.5T480-160q53 0 100-15.5ZM523-537q17-17 17-43t-17-43q-17-17-43-17t-43 17q-17 17-17 43t17 43q17 17 43 17t43-17Zm-43-43Zm0 360Z"/></svg> <span class="listElementName">My profile</span></li>
  
         <a class='menuElement' href="Reading2.html"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h480q33 0 56.5 23.5T800-800v640q0 33-23.5 56.5T720-80H240Zm0-80h480v-640h-80v280l-100-60-100 60v-280H240v640Zm0 0v-640 640Zm200-360 100-60 100 60-100-60-100 60Z"/></svg> <span class="listElementName">Reading</span></a>
  
         <a href="Listening.html" class='menuElement'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M360-120H200q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120H600v-320h160v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h160v320Zm-80-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z"/></svg> <span class="listElementName">Listening</span></a>
  
         <li class='menuElement'><a href="Practice.html"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="24px" fill="#531607"><path d="M480-360q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM480-160q133 0 226.5-93.5T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160Zm0-320Zm141.5 141.5Q680-397 680-480t-58.5-141.5Q563-680 480-680t-141.5 58.5Q280-563 280-480t58.5 141.5Q397-280 480-280t141.5-58.5Z"/></svg> <span class="listElementName">Practice</a></span></li>
  
         <li class='menuElement'><a href="Progress.html"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M640-160v-280h160v280H640Zm-240 0v-640h160v640H400Zm-240 0v-440h160v440H160Z"/></svg> <span class="listElementName">Progress</a></span></li>
  
         <li class='menuElement'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M338-241q16 0 23-10.5t9-24.5q2-10 3.5-20t3.5-22q2-11 4.5-24t5.5-30q23-5 45-8.5t43-5.5q23-3 45.5-4.5T564-394q5 24 10.5 43t11.5 36q8 23 17.5 38t23.5 26q14 11 30.5 12t28.5-9q9-7 9-21t-8-35q-5-11-8.5-22.5T670-350q-5-14-9-25.5t-7-22.5q13-1 23.5-4.5T695-412q7-6 10.5-14.5T709-445q0-11-4.5-18.5T691-476q-9-5-22.5-6.5t-30.5.5q-2-18-4-35.5t-5-35.5q-3-17-5.5-35t-7.5-35q-6-26-17-44.5T574-698q-13-11-28.5-16.5T511-720q-22 0-42 9t-40 27q-11 11-22 23.5T386-631q-8-6-14.5-8t-14.5-2q-11 0-18.5 6t-7.5 20q0 18-2 36t-6 36q-5 26-11 51.5T301-440q-11 2-19.5 5.5T267-427q-8 5-11.5 12.5T252-399q0 7 2 13t7 11q5 5 12 7.5t16 3.5q-1 12-1.5 22.5T287-321q0 21 3 36t9 25q6 10 15.5 14.5T338-241Zm71-223q6-23 14-44.5t18-44.5q16-37 34-59t32-22q11 0 19 17t13 51q3 20 5 43t4 43q-17 1-35 2.5t-35 3.5q-17 2-34.5 4.5T409-464ZM160-80q-33 0-56.5-23.5T80-160v-640q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v640q0 33-23.5 56.5T800-80H160Zm0-80h640v-640H160v640Zm0 0v-640 640Z"/></svg> <span class="listElementName">Teacher Profile</span></li>
         
         <li class='menuElement'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm70-80h79l14-106q31-8 57.5-23.5T639-327l99 41 39-68-86-65q5-14 7-29.5t2-31.5q0-16-2-31.5t-7-29.5l86-65-39-68-99 42q-22-23-48.5-38.5T533-694l-13-106h-79l-14 106q-31 8-57.5 23.5T321-633l-99-41-39 68 86 64q-5 15-7 30t-2 32q0 16 2 31t7 30l-86 65 39 68 99-42q22 23 48.5 38.5T427-266l13 106Zm42-180q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Zm-2-140Z"/></svg> <span class="listElementName">Settings</span></li>
         
         <li class='menuElement'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M513.5-254.5Q528-269 528-290t-14.5-35.5Q499-340 478-340t-35.5 14.5Q428-311 428-290t14.5 35.5Q457-240 478-240t35.5-14.5ZM442-394h74q0-33 7.5-52t42.5-52q26-26 41-49.5t15-56.5q0-56-41-86t-97-30q-57 0-92.5 30T342-618l66 26q5-18 22.5-39t53.5-21q32 0 48 17.5t16 38.5q0 20-12 37.5T506-526q-44 39-54 59t-10 73Zm38 314q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg> <span class="listElementName">Help</span></li>
         
         <li class='menuElement'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="20px" fill="#531607"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z"/></svg> <span class="listElementName">Log out</span></li>
         `

});


const header = document.querySelector('.js-header');
const header2 = document.querySelector('.js-header2');
const main = document.querySelector('.js-main');

const footer = document.querySelector('.js-footer');





const progress = document.getElementById('progress');
const start = document.getElementById('start');
const reset = document.getElementById('reset');
const min = document.getElementById('min');
const second = document.getElementById('second');
const nadirah = document.getElementById('nadirah') ;

const selectedOption = localStorage.getItem('selectedOption') || 'Level';
const deviceDate = new Date();
let indexDay = deviceDate.getDate() % textesA1.length;
const text = document.getElementById('text');
const wordsCart = JSON.parse(localStorage.getItem('vocabToReviewUniqueWord')) || [];
const uniqueWord = [... new Set(wordsCart)];

const defCart = JSON.parse(localStorage.getItem('defToReviewUniqueDef')) || [];
const uniqueDef = [... new Set(defCart)]

const contextCart = JSON.parse(localStorage.getItem('contextToReviewUniqueContext')) || [];

const synonymeCart = JSON.parse(localStorage.getItem('synonymeToReviewUniqueSynonyme')) || [];

function showText(textLevel) {
  let newWords = '';
  let wrdNum = 0;
  let texteLu = Number(localStorage.getItem('texteLu')) || 0;

 
  text.textContent = textLevel[indexDay].txt;
  console.log(text.textContent);
  localStorage.setItem('todayText', text.textContent);

  let texto = text.textContent;
  textLevel[indexDay].wordef.forEach((element, index) => {

    texto = texto.replace(element.mot, `<span id="word-${index}" onclick="meaning(${index})" class="saber js-saber-${index}">${textLevel[indexDay].wordef[index].mot}</span>`);

  })
  text.innerHTML = texto;

 


  if (String(deviceDate.getHours()).padStart(2, '0') + ':' + String(deviceDate.getMinutes()).padStart(2, '0') === '04:00') {
    localStorage.removeItem('finished');
  }

  








  


  localStorage.setItem('vocabToReviewUniqueWord', JSON.stringify(uniqueWord));

  
  localStorage.setItem('defToReviewUniqueDef', JSON.stringify(uniqueDef));

  const uniqueContext = [... new Set(contextCart)];
  localStorage.setItem('contextToReviewUniqueContext', JSON.stringify(uniqueContext));


  const uniqueSynonyme = [... new Set(synonymeCart)]
  localStorage.setItem('synonymeToReviewUniqueSynonyme', JSON.stringify(uniqueSynonyme));


};

function welcomeLevel(welcomeText) {
  text.innerHTML = welcomeText;
}

const selected = document.getElementById('selected');
const opt1 = document.getElementById('opt1');
  
  selected.value =selectedOption;


  selected.addEventListener('click', () => {
    opt1.disabled = true;
    if(selected.value === 'A1') {
     console.log(' i start A1');
     localStorage.setItem('selectedOption', selected.value);
      showText(textesA1)
     
    } else if(selected.value === 'A2') {
     console.log(' i start A2');
     localStorage.setItem('selectedOption', selected.value);
     //showText(textesA2)
     welcomeLevel(`Want to read French with greater ease and confidence?
       Explore texts matched to your level and learn naturally in context.

Choose your <span class="levelWord">level</span> above and let's get started! 🚀`)
    
    } else if(selected.value === 'B1') {
     console.log(' i start B1');
     localStorage.setItem('selectedOption', selected.value);
     //showText(textesB1)
     welcomeLevel(`Want to read French with greater ease and confidence?
       Explore texts matched to your level and learn naturally in context.

Choose your <span class="levelWord">level</span> above and let's get started! 🚀`)
    
    } else if(selected.value === 'B2') {
     console.log(' i start B2');
     localStorage.setItem('selectedOption', selected.value);
     showText(textesB2)
    
    }
  });

  if(selected.value === 'A1') {
  showText(textesA1)
  } else if(selected.value === 'A2') {
  showText(textesA2)
  } else if(selected.value === 'B1') {
  showText(textesB1)
  } else if(selected.value === 'B2') {
  showText(textesB2)
  } else {
    welcomeLevel(`Want to read French with greater ease and confidence?
       Explore texts matched to your level and learn naturally in context.

Choose your <span class="levelWord">level</span> above and let's get started! 🚀`)
  }



reset.textContent = 'Reset';
start.textContent = 'Start';
reset.classList.add('reset');
function resetHidden() {
  reset.addEventListener('click', () => {
    mins = 3;
    seconds = 0;
    prog = 180;
    progress.value = 180;
    min.textContent = String(mins).padStart(2, '0');
    second.textContent = String(seconds).padStart(2, '0');
    start.textContent = 'Start';
    start.classList.remove('inProgress');
    start.classList.add('start-button');


    if (start.textContent === 'Start') {
      main.classList.remove('main-after');
      header.classList.remove('header-after');
      header2.classList.remove('header2-after');

      footer.classList.remove('footer-after');

    }


    clearInterval(interval);
  });

}
resetHidden();


const contDef = document.getElementById('contDef');
const conten = document.getElementById('conten');





















const ajouter = document.createElement('p');
const wrd = document.createElement('p');
const audio = document.createElement('p');
const croixDef = document.createElement('div');
const croix = document.createElement('button');
const def = document.createElement('p');
const context = document.createElement('p');
const contextExample = document.createElement('p');
const synonyme = document.createElement('p');

const defX = document.createElement('div');



function meaning(ind) {
  const saber = document.getElementById(`word-${ind}`);


  if (start.textContent === 'Start') {
    croixDef.className = 'croixDef';
  } else {
    croixDef.className = 'croixDef-after';
  }
  defX.className = 'defX';

  wrd.innerHTML = `${textesA1[indexDay].wordef[ind].mot}`;
  wrd.className = 'wrd';
  audio.innerHTML = `<img class="parleur" src="svg/volume_up_24dp_RGB(86, 85, 85);_FILL0_wght400_GRAD0_opsz24.svg">`;

  croix.textContent = `𝘹`;
  croix.className = 'croix';

  def.innerHTML = `${textesA1[indexDay].wordef[ind].definition}`;
  def.className = 'def';

  context.textContent = 'CONTEXT';
  context.className = 'context';


  contextExample.textContent = `${textesA1[indexDay].wordef[ind].contextExample}`;
  contextExample.className = 'contextExample';

  synonyme.textContent = `Synonyme: ${textesA1[indexDay].wordef[ind].synonyme}`;
  synonyme.className = 'synonyme';

  ajouter.textContent = '❤️ Add to my word list';
  ajouter.className = 'ajouter';


  ajouter.addEventListener('click', () => {
    ajouter.textContent = '✔ Added to my word list';
    ajouter.className = 'ajouter-after';
    saber.classList.add('saber-after');


    wordsCart.push(`${textesA1[indexDay].wordef[ind].mot}`)
    defCart.push(`${textesA1[indexDay].wordef[ind].definition}`)
    contextCart.push(`${textesA1[indexDay].wordef[ind].contextExample}`)
    synonymeCart.push(`${textesA1[indexDay].wordef[ind].synonyme}`)



    localStorage.setItem('wordsCart', JSON.stringify(wordsCart));
    sessionStorage.setItem(`saber-${ind}`, saber.className);
    sessionStorage.setItem(`ajouterT-${ind}`, ajouter.textContent);

    localStorage.setItem('wordsCart', JSON.stringify(wordsCart));




  })

  if (sessionStorage.getItem(`saber-${ind}`)) {
    ajouter.textContent = '✔ Added to my word list';
    ajouter.className = 'ajouter-after';
  }





  audio.addEventListener('click', () => {
    speechSynthesis.cancel();
    const audioWord = new SpeechSynthesisUtterance(wrd.textContent);
    audioWord.lang = "fr-FR";
    speechSynthesis.speak(audioWord);
  });



  croix.addEventListener('click', function () {
    if (croix) {
      croixDef.textContent = '';
      croixDef.className = '';
    }
  })




  croixDef.appendChild(defX);
  defX.appendChild(wrd);
  defX.appendChild(audio);
  defX.appendChild(croix);
  croixDef.appendChild(def);
  croixDef.appendChild(context);
  croixDef.appendChild(contextExample);
  croixDef.appendChild(synonyme);
  croixDef.appendChild(ajouter);


  contDef.appendChild(croixDef);


}






//start.disabled = true;
sessionStorage.setItem('prg', start.textContent);
sessionStorage.setItem('prg2', start.className);


let interval = null;

const storeMn = sessionStorage.getItem('mn');
const storeScn = sessionStorage.getItem('scn');
const storeProg = sessionStorage.getItem('prog');

min.textContent = storeMn;
second.textContent = storeScn;
progress.value = storeProg;


let prog = storeProg !== null ? Number(storeProg) : 180;
let mins = storeMn !== null ? Number(storeMn) : 3;
let seconds = storeScn !== null ? Number(storeScn) : 0;

second.textContent = String(seconds).padStart(2, '0');
min.textContent = String(mins).padStart(2, '0');
progress.value = prog;



if (localStorage.getItem('start-text')) {
  start.className = localStorage.getItem('start');
  start.textContent = localStorage.getItem('start-text');

  header.className = localStorage.getItem('header');
  header2.className = localStorage.getItem('header2');
  main.className = localStorage.getItem('main-after');

  footer.className = localStorage.getItem('footer-after');



} else {
  start.textContent = 'Start';
  start.classList.add('start-button');



}


let tempsLu = Number(localStorage.getItem('tempsLu')) || 0;
let minLu = 0;
let hourLu = 0;
let nadirahProfileName = '';

async function getMinutes() {
  const res = await fetch('/Minutes')
  const data = await res.json()
  minLu = Number(data.Minutes) || 0;
  //nadirah.textContent = data.nadirahName;
   nadirahProfileName = data.nadirahName
  console.log('vakleur minlu' + minLu);
  return {
    minLu,
    nadirahProfileName
  };
}
getMinutes().then(() => {
  console.log(minLu + 'khra minLu')
}
)
const namePromise = await getMinutes()
async function getNadirahName() {
 const nadirahProfileName =  await namePromise.nadirahProfileName;
 console.log(nadirahProfileName + 'final');
}
export const getNadiName = getNadirahName();

start.addEventListener('click', () => {

  if (start.textContent === 'Start') {

    main.classList.add('main-after');
    header.classList.add('header-after');
    header2.classList.add('header2-after');
    footer.classList.add('footer-after');

    if (croixDef.classList.contains('croixDef')) {
      croixDef.classList.add('croixDef-after');
    }



    start.classList.remove('start-button');
    start.textContent = 'Stop';
    start.classList.add('inProgress');
    apdate();
  } else {
    if (croixDef.classList.contains('croixDef-after')) {
      croixDef.classList.remove('croixDef-after');
      croixDef.classList.add('croixDef')
    }


    main.classList.remove('main-after');
    header.classList.remove('header-after');
    header2.classList.remove('header2-after');
    footer.classList.remove('footer-after');



    start.textContent = 'Start';
    start.classList.remove('inProgress');
    start.classList.add('start-button');

    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }


  localStorage.setItem('start', start.className);
  localStorage.setItem('start-text', start.textContent);

  localStorage.setItem('header', header.className);
  localStorage.setItem('header2', header2.className);
  localStorage.setItem('main-after', main.className);

  localStorage.setItem('footer-after', footer.className);

  localStorage.setItem('croixDef-after', croixDef.className);

});

if (start.textContent === 'Stop') {
  apdate();
}





let minProgress = Number(localStorage.getItem('minProgress')) || 0;
console.log(minProgress + 'kk');
let lastCompleteDate = new Date(localStorage.getItem('lastCompleteDate'));
let savedDate = localStorage.getItem('date');
console.log(savedDate + 'saved');
let today = new Date();
console.log(today.toLocaleDateString() + 'today');
let serie = Number(localStorage.getItem('serie')) || 0;

if (savedDate !== today.toLocaleDateString()) {
  localStorage.removeItem('minProgress');
  minProgress = 0;
  savedDate = today;
}

let dates = JSON.parse(localStorage.getItem('dates')) || [];
console.log(dates);
let weekMin = {};

for (let i = 0; i < 7; i++) {
  if (dates.length < 7) {
    weekMin = {
      minutos: 0,

    };
    let day = new Date(today);
    day.setDate(day.getDate() - i);


    weekMin.date = day.toLocaleDateString();

    dates.push(weekMin);
  }
}

let aujour = dates.find(element => element.date === today.toLocaleDateString());
if (!aujour) {
  dates.unshift({
    date: today.toLocaleDateString(),
    minutos: 0
  })
  dates.pop();
  aujour = dates.find(element => element.date === today.toLocaleDateString());
};









let ecart = Math.floor((today.getTime() - lastCompleteDate.getTime()) / (1000 * 60 * 60 * 24));
if (ecart > 1) {
  localStorage.removeItem('serie');
  serie = 0;
}







function apdate() {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }


  interval = setInterval(function () {
    prog--;
    progress.value = prog;

    min.textContent = String(mins).padStart(2, '0')
    second.textContent = String(seconds).padStart(2, '0');

    sessionStorage.setItem('prog', progress.value);
    sessionStorage.setItem('mn', mins);
    sessionStorage.setItem('scn', seconds);



    if (mins === 0 && seconds === 0) {
      clearInterval(interval);
      interval = null;




      const div = document.createElement('div');
      const div2 = document.createElement('div');
      const valid = document.createElement('button');
      const session = document.createElement('p');
      const minReaded = document.createElement('p');
      const minRemaining = document.createElement('p');
      const divCode = document.createElement('div');
      const viewProgress = document.createElement('button');
      const continuelire = document.createElement('button');
      const toSend = document.createElement('p');

      valid.textContent = '✔';
      session.innerHTML = `Session completed!`;
      minReaded.innerHTML = `<svg style="height:1.1rem"  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#6a5417"><path d="M360-840v-80h240v80H360Zm80 440h80v-240h-80v240Zm-99.5 291.5Q275-137 226-186t-77.5-114.5Q120-366 120-440t28.5-139.5Q177-645 226-694t114.5-77.5Q406-800 480-800q62 0 119 20t107 58l56-56 56 56-56 56q38 50 58 107t20 119q0 74-28.5 139.5T734-186q-49 49-114.5 77.5T480-80q-74 0-139.5-28.5ZM678-242q82-82 82-198t-82-198q-82-82-198-82t-198 82q-82 82-82 198t82 198q82 82 198 82t198-82ZM480-440Z"/></svg> <span>You read for ${minProgress} mins</span>`;
      minRemaining.innerHTML = `<svg style="height:1.1rem;"  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#6a5417"><path d="M360-840v-80h240v80H360Zm80 440h80v-240h-80v240Zm-99.5 291.5Q275-137 226-186t-77.5-114.5Q120-366 120-440t28.5-139.5Q177-645 226-694t114.5-77.5Q406-800 480-800q62 0 119 20t107 58l56-56 56 56-56 56q38 50 58 107t20 119q0 74-28.5 139.5T734-186q-49 49-114.5 77.5T480-80q-74 0-139.5-28.5ZM678-242q82-82 82-198t-82-198q-82-82-198-82t-198 82q-82 82-82 198t82 198q82 82 198 82t198-82ZM480-440Z"/></svg><p> <span style="font-weight: 600;font-size:1.2rem">${30 - minProgress}</span> mins left to reach your daily goal.</p>`;

      if (minProgress === 30) {

        session.innerHTML = `<span class="sessionGoal">Daily goal completed!</span><svg style="height:1.25rem;" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="m80-80 200-560 360 360L80-80Zm132-132 282-100-182-182-100 282Zm370-246-42-42 224-224q32-32 77-32t77 32l24 24-42 42-24-24q-14-14-35-14t-35 14L582-458ZM422-618l-42-42 24-24q14-14 14-34t-14-34l-26-26 42-42 26 26q32 32 32 76t-32 76l-24 24Zm80 80-42-42 144-144q14-14 14-35t-14-35l-64-64 42-42 64 64q32 32 32 77t-32 77L502-538Zm160 160-42-42 64-64q32-32 77-32t77 32l64 64-42 42-64-64q-14-14-35-14t-35 14l-64 64ZM212-212Z"/></svg>`;

        minReaded.innerHTML = `<p style="font-size:1.1rem; font-weight:500">You read for <span style="font-size:1.25rem; font-weight:700">&nbsp;30 minutes&nbsp;</span> today</p>`;

        minRemaining.innerHTML = `<p style="display:flex; justify-content: center; align-items: center; margin-top: 1rem; font-weight: 600"><span style="font-size:1.5rem; font-weight:500;">Goal reached!</span> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#947f46"><path d="m354-287 126-76 126 77-33-144 111-96-146-13-58-136-58 135-146 13 111 97-33 143ZM233-120l65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm457-560 21-89-71-59 94-8 36-84 36 84 94 8-71 59 21 89-80-47-80 47ZM480-481Z"/></svg></p> `

      }
      divCode.innerHTML = '';
      viewProgress.innerHTML = 'View my progress';
      continuelire.textContent = 'Continue reading';



      div.className = 'all';
      div2.className = 'code';
      valid.className = 'valid';
      session.className = 'session';
      minReaded.className = 'minReaded';
      minRemaining.className = 'minRemaining';

      viewProgress.className = 'copier';


      viewProgress.onclick = () => {
        window.location.href = 'Progress.html'
      };
      continuelire.className = 'relire';

      continuelire.onclick = () => {
        clearInterval(interval);
        prog = 180;
        mins = 3;
        seconds = 0;

        second.textContent = String(seconds).padStart(2, '0');
        min.textContent = String(mins).padStart(2, '0');
        progress.value = 180;

        div.remove();
        div2.remove();
        apdate();
      };

      toSend.className = 'toSend';

      conten.appendChild(div);
      conten.appendChild(div2);
      div2.appendChild(valid);
      div2.appendChild(session);
      div2.appendChild(minReaded);
      div2.appendChild(minRemaining);
      div2.appendChild(divCode);
      divCode.appendChild(toSend);
      div2.appendChild(viewProgress);
      div2.appendChild(continuelire);


      return;
    } else if (seconds === 0) {
      mins--;
      seconds = 59;
    } else {
      seconds--;
    }



    function tempsGo() {
      tempsLu++;

      if (document.hidden) {
        clearInterval(interval);
        start.textContent = 'Start';
        start.classList.remove('inProgress');
        start.classList.add('start-button');

        main.classList.remove('main-after');
        header.classList.remove('header-after');
        header2.classList.remove('header2-after');
        footer.classList.remove('footer-after');
      }


      console.log(localStorage.getItem('tempsLu') + 'time');
      localStorage.setItem('tempsLu', tempsLu);
      if (localStorage.getItem('tempsLu') % 60 === 0) {
        console.log(minLu + 'this fuck');
        //let readingTimeMinutes = minLu;
        minProgress++;
        getMinutes().then(() => {
          console.log(minLu + 'khra minLu')
          minLu++;

          fetch('/readingMinutes', {
            method: 'POST',
            headers: {
              'content-type': 'application/json'
            },
            body: JSON.stringify({
              readingTimeMinutes: minLu,
            })
          })
        }

        )


        aujour.minutos++;
        localStorage.setItem('minProgress', minProgress);





        localStorage.setItem('dates', JSON.stringify(dates));

        let total = dates.reduce((total, element) => total + element.minutos, 0);
        console.log(`total : ${total}`);

        let weekHour = Math.floor(total / 60);
        console.log(weekHour + 'hour');
        let weekMinutes = total % 60;
        console.log(weekMinutes + 'minutes');



        localStorage.setItem('weekHour', weekHour);
        localStorage.setItem('weekMinutes', weekMinutes);
        if (minProgress === 3) {
          serie++
          localStorage.setItem('serie', serie);
          localStorage.setItem('lastCompleteDate', new Date().toISOString());
        }
        if (minProgress >= 30) {
          minProgress = 30
        }

        if (minLu === 60) {
          minLu = 0;
          hourLu++;
        }
        //  console.log(minLu + 'merde');



        // let readingTimeHours = hourLu;
        // let weekDays = dates;


      }
      localStorage.setItem('date', today.toLocaleDateString());
    }
    tempsGo();








  }, 1000);
}
console.log(localStorage.getItem('minLu'));






