const alleFragen = 
{
    IT: 
    [
        { question: "Was ist der RAM im PC?", answers: ["Arbeitspeicher", "Prozessor", "Akku", "Grafikkarte"], correctNumber: 0 },
        { question: "Was ist 1 Byte?", answers: ["16 Bit", "32 Bit", "8 Bit", "64 Bit"], correctNumber: 2 },
        { question: "Was ist kein Betriebssystem?", answers: ["Windows", "Unix", "Opera", "macOS"], correctNumber: 2 },
        { question: "Was ist kein Ausgabegerät?", answers: ["Kopfhörer", "Drucker", "Monitor", "Mikrofon"], correctNumber: 3 },
        { question: "Was ist das „Gehirn“ eines Computers?", answers: ["Monitor", "Prozessor", "Grafikkarte", "RAM"], correctNumber: 1 },
        { question: "Was ist ein Netzwerk?", answers: ["Verbindung von mindestens 2 PCs", "Ein riesiges Spinnennetz", "Ein Fantreffen", "Ein System, um den PC zu starten"], correctNumber: 0 },
        { question: "Unter „Hardware“ versteht man?", answers: ["Das Gehäuse", "Ein Programm", "Eine Anleitung", "Teile wie Maus, Tastatur usw."], correctNumber: 3 },
        { question: "Unter „Software“ versteht man?", answers: ["Ein weicher Teil eines PCs", "Ein Monitor", "Programme/Apps", "Eine Tastatur"], correctNumber: 2 },
        { question: "Was ist kein Netzwerk?", answers: ["WAN", "LAN", "OAN", "MAN"], correctNumber: 2 },
        { question: "Wie viele Bits sind 1 Kilobyte (KB)?", answers: ["1000 Bit", "8000 Bit", "1024 Bit", "8 Bit"], correctNumber: 1 }
    ],

    Geschichte: 
    [
        { question: "In welchem Jahr fiel die Berliner Mauer?", answers: ["1987", "1989", "1991", "1993"], correctNumber: 1 },
        { question: "Wer war der erste römische Kaiser?", answers: ["Julius Cäsar", "Augustus", "Nero", "Konstantin"], correctNumber: 1 },
        { question: "Wann begann der Erste Weltkrieg?", answers: ["1912", "1914", "1918", "1939"], correctNumber: 1 },
        { question: "Wer entdeckte 1492 Amerika (für Europa)?", answers: ["Marco Polo", "Christoph Kolumbus", "Ferdinand Magellan", "Vasco da Gama"], correctNumber: 1 },
        { question: "Welche Epoche kam nach dem Mittelalter?", answers: ["Antike", "Renaissance", "Steinzeit", "Industrialisierung"], correctNumber: 1 },
        { question: "Wer war der erste Bundeskanzler der BRD?", answers: ["Willy Brandt", "Konrad Adenauer", "Helmut Kohl", "Gerhard Schröder"], correctNumber: 1 },
        { question: "In welchem Jahr endete der Zweite Weltkrieg in Europa?", answers: ["1943", "1944", "1945", "1946"], correctNumber: 2 },
        { question: "Welche Stadt war Hauptstadt des Römischen Reiches?", answers: ["Athen", "Rom", "Karthago", "Alexandria"], correctNumber: 1 },
        { question: "Wer war der Anführer der französischen Revolution (Kaiser)?", answers: ["Ludwig XVI.", "Napoleon Bonaparte", "Robespierre", "Karl der Große"], correctNumber: 1 },
        { question: "Wann wurde die Bundesrepublik Deutschland gegründet?", answers: ["1945", "1949", "1955", "1990"], correctNumber: 1 }
    ],

    VideoSpiele: 
    [
        { question: "Wer ist der Hauptcharakter in „The Legend of Zelda“?", answers: ["Zelda", "Link", "Ganon", "Mario"], correctNumber: 1 },
        { question: "Welches Studio entwickelte „Minecraft“?", answers: ["Mojang", "Valve", "Epic Games", "Blizzard"], correctNumber: 0 },
        { question: "Was ist das Ziel in „Tetris“?", answers: ["Gegner besiegen", "Reihen füllen und löschen", "Rennen gewinnen", "Fragen beantworten"], correctNumber: 1 },
        { question: "In welchem Jahr erschien das erste „Super Mario Bros.“?", answers: ["1983", "1985", "1987", "1990"], correctNumber: 1 },
        { question: "Welches Unternehmen entwickelte die PlayStation?", answers: ["Nintendo", "Microsoft", "Sony", "Sega"], correctNumber: 2 },
        { question: "Wer ist der bekannteste Charakter aus „Fortnite“?", answers: ["Peely", "John Wick", "Jonesy", "Raven"], correctNumber: 2 },
        { question: "Welches Spiel hat den Spruch „It’s dangerous to go alone! Take this.“?", answers: ["The Legend of Zelda", "Dark Souls", "Skyrim", "Elden Ring"], correctNumber: 0 },
        { question: "Was bedeutet „FPS“ in Videospielen?", answers: ["First Person Shooter", "Frames Per Second", "Fast Play System", "Final Player Score"], correctNumber: 0 },
        { question: "Welches Spiel wird oft als „Battle Royale“-Klassiker bezeichnet?", answers: ["Minecraft", "PUBG", "FIFA", "Stardew Valley"], correctNumber: 1 },
        { question: "Wie heißt der Klempner-Bruder von Mario?", answers: ["Wario", "Luigi", "Toad", "Yoshi"], correctNumber: 1 }
    ]
};

const params = new URLSearchParams(window.location.search);
const thema = params.get("thema");  // z.B. "IT" 
const questions = alleFragen[thema];


// Start das ganze Quiz 
document.addEventListener("DOMContentLoaded", StartQuiz) 

// inizialisiert alle ids 
let Fragen = document.getElementById("question"); 
let scoreHTML = document.getElementById("score"); 
let explanation = document.getElementById("explanation"); 

let CurrentBIndexQuestion = 0; 

let Nextbtn = document.getElementById("next-btn"); 

// Fasst die für buttons in einer Variable 
let antwortButtons = [
    document.getElementById("Question1"),
    document.getElementById("Question2"),
    document.getElementById("Question3"),
    document.getElementById("Question4"),
];


let currentQuestionIndex = 0; 
let score = 0; 


//Start Funktion 
function StartQuiz()
{
    currentQuestionIndex = 0; 
    score = 0; 
    scoreHTML.innerHTML = score + `/${questions.length}`; 
    ShowQuestion(); 
}

//zeigt die Fragen und Antworten 
function ShowQuestion()
{

    Reset(); 

    let currentQuestion = questions[currentQuestionIndex]; 
    let questionNo = currentQuestionIndex + 1; 


    // Anzeige der fragen und Antworten  
    Fragen.innerHTML = questionNo + ". " + currentQuestion.question;  

    antwortButtons.forEach(function(button, index) 
    {
       button.value = currentQuestion.answers[index]     
    });
}


// ruft den jeweiligen button klick auf 
function CheckQuestion(Number)
{
    const currentQuestion = questions[currentQuestionIndex];  
    DisableAll(); 

    if (Number === currentQuestion.correctNumber)
    {
        score += 1; 
        document.getElementById(`Question${currentQuestion.correctNumber + 1}`).classList.remove("Selection");
        document.getElementById(`Question${currentQuestion.correctNumber + 1}`).classList.add("SelectionR");
    }
    else 
    {
        document.getElementById(`Question${Number + 1}`).style.backgroundColor = "rgb(189, 67, 46)"; 
        document.getElementById(`Question${Number + 1}`).style.color = "white"; 
        let correctBtn = document.getElementById(`Question${currentQuestion.correctNumber + 1}`);
        correctBtn.classList.remove("Selection");
        correctBtn.classList.add("SelectionR"); 
         
    }

   scoreHTML.innerHTML = `${score}/${questions.length}`

}

//Wird ausgefufen wenn auf einen button geklickt um die antwort zu ändern 
function DisableAll()
{
    antwortButtons.forEach(function(button)
    {
        button.disabled = true; 
    }); 
}

//Geht zur nächsten frage 
Nextbtn.addEventListener("click", function()
{
    if (currentQuestionIndex >= questions.length - 1)
    {
        ShowEnde(); 
    }
    else 
    {
        currentQuestionIndex ++; 
        ShowQuestion(); 
    }

}); 



//Setzt alle styleelemente zurück 
function Reset()
{
    antwortButtons.forEach(function(button)
    {
        button.classList.remove("SelectionF");
        button.classList.remove("SelectionR"); 
        button.classList.add("Selection");
        button.style.backgroundColor = "";   // inline styles zurücksetzen
        button.style.color = "";
        button.disabled = false;
    }); 

}


function ShowEnde()
{
    Fragen.innerHTML = "Ergebnis"; 

    Nextbtn.remove(); 
    
    // Element aus dem DOM entfernen
    antwortButtons.forEach(function(button)
    {
        button.remove(); 
    }); 

    const ZielDiv = document.getElementById("answer-buttons"); 

    const ResultText = document.createElement("h3"); 

    const Calculation = Math.round(score / questions.length * 100); 
    scoreHTML.innerHTML = Calculation + "%"; 

    if (Calculation < 30)
    {
        ResultText.textContent = "Dies war leider nicht so gut aber Übung macht den meister"; 
    }

    if (Calculation <= 50)
    {
        ResultText.textContent = "Schon eine Gute Basic aber Übe weiter!"; 
    }

    if (Calculation >= 60)
    {
        ResultText.textContent = "Starkes Ergebniss ein bissel mehr und dann sie die 100% locker drinnen. Weiter so!"; 
    }

    if (Calculation == 100)
    {
        ResultText.textContent = "Einfach genial du hast alle Fragen Richtig. Super Leistung!"; 
    }
    ZielDiv.appendChild(ResultText); 

}

document.getElementById("back").addEventListener("click", function() 
{
    window.location.href = "index.html";
});
