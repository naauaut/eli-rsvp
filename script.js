let currentGroup = null;

const groups = [
   {
    members: [
      "Natividad B. Cahilig",
      "Amelia Cael S. Anecito",
      "Nami C. Hirooka"
    ]
  },
  
  {
    members: [
      "Jane Jane Doe"
    ]
  },
  
  
   {
    members: [
      "Jared Negosa",
      "Brigham Tanner S. Negosa",
      "Japet Negosa"
    ]
  },

{
    members: [
      "Nathalie Shane C. Cahilig",
      "Jean Claude B. Villanueva"
    ]
  },

  
  {
    members: [
      "Arnel I. Villanueva",
      "Jeanette B. Villanueva",
      "Sam Derek B. Villanueva"
    ]
  },
  
  {
    members: [
      "Evelyn I. Villanueva",
      "Asuncion I. Villanueva",
      "Joel Candel",
      "Eira Ahyslehr Villanueva"
    ]
  },
  
  {
    members: [
      "Imee V. Magbuhat",
      "Edhel Magbuhat",
      "Emiel James V. Magbuhat"
    ]
  },
  
  {
    members: [
      "Nora V. Abocejo",
      "Marden Abocejo",
      "Allen Grace V. Abocejo",
      "Noreen V. Abocejo"
    ]
  },
  
  {
    members: [
      "Evangeline V. Cruz",
      "Roberto Cruz",
      "Van Claeber V. Cruz",
      "Therese V. Cruz"
    ]
  },
  
  {
    members: [
      "Razel Joyce O. Clarete",
      "Jozua E. Jimenez"
    ]
  },
  
  {
    members: [
      "Gilliane Fae E. Bueno"
    ]
  },
  
  {
    members: [
      "Ma. Christelle T. Bandivas",
      "Jayson Laudato"
    ]
  },
  
  {
    members: [
      "Jacinta Louise D. Dalusong",
      "Lian Simon Caoagdan"
    ]
  },
  
  {
    members: [
      "Denise Ahyanne Nicole B. Del Mundo"
    ]
  },
  
  {
    members: [
      "Jhulia R. Garcia"
    ]
  },
  
  {
    members: [
      "Andrea B. Guison"
    ]
  },

  
  {
    members: [
      "Sonia P. Ragasa",
      "John Leighnard Ragasa"
    ]
  },
  
  {
    members: [
      "Joyce Camille B. Rodriguez"
    ]
  },
  
  {
    members: [
      "Karess Quiñones",
      "Gideon Athena Khael Q. Egagamao",
      "Ralf Laurence R. Osis"
    ] 
  },
  
  {
    members: [
      "Shanon Cristy F. Gaca"
    ]
  },
  
  {
    members: [
      "Cristina Marie M. Saguibo"
    ]
  },
  
  {
    members: [
      "Lovely C. Salvador"
    ]
  },
  
  {
    members: [
      "April Rose Lupisan"
    ]
  },
  
  {
    members: [
      "Atty. Robespierre S. Cu",
      "Atty. Kimberley Joy T. Alzate-Cu",
      "Sophia Angela A. Cu",
      "Yzabella Angela A. Cu"
    ]
  },
  
  {
    members: [
      "Kyle Gloton"
    ]
  },
  
  {
    members: [
      "Daryll Arquiza"
    ]
  },
  
  {
    members: [
      "Denmark Angeles"
    ]
  },
  
  {
    members: [
      "Roilan Inguanzo"
    ]
  },
  
  {
    members: [
      "Mark Angelo Tejada"
    ]
  },
  
  {
    members: [
      "Caleb Sucgang"
    ]
  },
  
  {
    members: [
      "John Vincent Zulueta"
    ]
  },
  
  {
    members: [
      "Jeric Dinglasan"
    ]
  },
  
  {
    members: [
      "Paul Villaver"
    ]
  },
  
  {
    members: [
      "Allan S. Sanchez",
      "Annaliza Sanchez",
      "Annamae Sanchez",
      "Allen Sanchez"
    ]
  },
  
  {
    members: [
      "Allysa Sanchez-Hadjulani",
      "Kharlsen Hadjulani"
    ]
  },
  
  {
    members: [
      "Alyanna Sanchez-Laurente",
      "Bir Rasheed Laurente"
    ]
  },
  
  {
    members: [
      "Rochelle M. Cahilig",
      "Zhantelle Fionna M. Cahilig",
      "Zeian Philip M. Cahilig",
      "Zacharias Priam M. Cahilig"
    ]
  },
  
  {
    members: [
      "Estefhanie Lyka B. Cahilig",
      "Jen Plocios"
    ]
  },
  
  {
    members: [
      "Jericho Moreno"
    ]
  },
  
  {
    members: [
      "Injena O'neil A. Guinto",
      "Alliah Remos"
    ]
  },
  
  {
    members: [
      "Abbegail Datuin"
    ]
  },
  
  {
    members: [
      "Joanna Lianza"
    ]
  },
  
  {
    members: [
      "Mikay Doringo"
    ]
  },
  
  {
    members: [
      "Akisha Ayekkah Sanchez",
      "Alexie Nicolette Sanchez"
    ]
  },
  
  {
    members: [
      "Joseph Mark S. Cura",
      "John Mark S. Cura"
    ]
  },
  
  {
    members: [
      "Jafet Mark S. Cura",
      "Princess Mae Olaes-Cura"
    ]
  },
   
  {
    members: [
      "Alexander S. Sanchez",
      "Alexander Sanchez, Jr."
    ]
  },
  
  {
    members: [
      "Mary Grace S. Sanchez",
      "Lee Amber S. Peregrino",
      "Dana Louvelle Sanchez"
      
    ]
  },
  
  {
    members: [
      "Mikka Ella R. Sanchez",
      "Liza Realda"
    ]
  },
  
  {
    members: [
      "Virginia P. Bolima",
      "Jen Causapin",
      "Bren Juris Causapin"
    ]
  },

   {
    members: [
      "John Henry Quiatzon"
    ]
  },

{
    members: [
      "Christian Sabong"
    ]
  },

{
    members: [
      "Jesstine Reyes"
    ]
  },

{
    members: [
      "Mylene Bardinas"
    ]
  },

{
    members: [
      "Lovely Rodriguez "
    ]
  },

{
    members: [
      "Camille Dulce"
    ]
  },

{
    members: [
      "Chris Guinoo"
    ]
  },


{
    members: [
      "Ana Diño"
    ]
  },

{
    members: [
      "Jericho Cadion"
    ]
  },

{
    members: [
      "Manuel Nabio"
    ]
  },

{
    members: [
      "Julie Clamosa"
    ]
  },

{
    members: [
      "Renz Viana"
    ]
  },
   
  
];

let currentGuest = null;

function searchGuest() {
  const input = document
    .getElementById("guestName")
    .value
    .trim()
    .toLowerCase();

  const result = document.getElementById("result");

  currentGroup = groups.find(group =>
  group.members.some(member => {
    const cleanMember = member
      .toLowerCase()
      .replace(/[^\w\s]/g, "");

    const words = input
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .split(" ")
      .filter(Boolean);

    return words.every(word =>
      cleanMember.includes(word)
    );
  })
);

  if (!currentGroup) {
    result.innerHTML = "<p>❌ Guest not found.</p>";
    document.getElementById("rsvpSection").style.display = "none";
    return;
  }

  let guestListHTML = currentGroup.members
    .map(name => `<li>${name}</li>`)
    .join("");

  result.innerHTML = `
  <div class="welcome-message">
    Welcome to Eli's Birthday Celebration 🐻
  </div>

  <div class="invitation-found">
    Invitation Found
  </div>

    <p class="reserve-title">
      Reserved in your honor
    </p>

    <div class="seat-count">
      ${currentGroup.members.length}
    </div>

    <p class="guest-included">
      guests included in the invitation
    </p>

    <ul class="guest-list">
      ${guestListHTML}
    </ul>
  `;

  document.getElementById("rsvpSection").style.display = "block";
}

document.getElementById("attendance").addEventListener("change", function () {
  const seatFields = document.getElementById("seatFields");

  if (!currentGroup) return;

  if (this.value === "decline") {
    seatFields.innerHTML = "";
    return;
  }

  if (this.value === "accept") {
    let html = "<h3 class='attend-title'>Kindly confirm the guests attending</h3>";

    currentGroup.members.forEach((name, index) => {
      html += `
  <div class="attendee-item">
    <input type="checkbox"
           class="attendee"
           value="${name}"
           checked>
    <span>${name}</span>
  </div>
`;
    });

    seatFields.innerHTML = html;
  }
});

function confirmAttendance() {
  const btn = document.getElementById("confirmBtn");

  btn.disabled = true;
  btn.innerText = "Submitting...";
  btn.style.opacity = "0.7";

  const groupLeader = document.getElementById("guestName").value.trim();

  if (localStorage.getItem("rsvp_" + groupLeader)) {
  const message = document.getElementById("thankYouMessage");

  message.innerHTML = `
    <h3>🐻 RSVP Already Submitted</h3>
    <p>Our records show that a response has already been received for this invitation.</p>

    <button onclick="closePopup()">
      Close
    </button>
  `;

  document.getElementById("overlay").style.display = "block";
  message.style.display = "block";

  document.getElementById("rsvpSection").style.display = "none";

  btn.disabled = false;
  btn.innerText = "Confirm Attendance";
  btn.style.opacity = "1";

  return;
}

  const attendance = document.getElementById("attendance").value;

  if (!attendance) {
    alert("Please select attendance.");

    btn.disabled = false;
    btn.innerText = "Confirm Attendance";
    btn.style.opacity = "1";

    return;
  }

  let requests = [];

  if (attendance === "accept") {
    const guestList = currentGroup.members;

    guestList.forEach(member => {
      requests.push(
        fetch("https://script.google.com/macros/s/AKfycbylH72Vnowv4Zm4NLIObsGQPhiNgKc-clWQcXZlUJjOJ9M8Ohp0STCOBKF6uCmY_81y/exec", {
          method: "POST",
          body: JSON.stringify({
            name: member,
            groupLeader: groupLeader,
            attendance: attendance,
            seats: 1,
            guestList: guestList.join(", ")
          })
        })
      );
    });

  } else {
    requests.push(
      fetch("https://script.google.com/macros/s/AKfycbylH72Vnowv4Zm4NLIObsGQPhiNgKc-clWQcXZlUJjOJ9M8Ohp0STCOBKF6uCmY_81y/exec", {
        method: "POST",
        body: JSON.stringify({
          name: groupLeader,
          groupLeader: groupLeader,
          attendance: attendance,
          seats: 0,
          guestList: ""
        })
      })
    );
  }

  Promise.all(requests)
    .then(responses => Promise.all(responses.map(r => r.text())))
    .then(() => {

  
      localStorage.setItem("rsvp_" + groupLeader, "submitted");

      if (typeof launchFireworks === "function") {
        launchFireworks();
      }

      const message = document.getElementById("thankYouMessage");

      if (attendance === "accept") {
        message.innerHTML = `
          <h3>🐻 Thank you for your response!</h3>
          <p>We are delighted to celebrate this special day with you.<br><br>
          Your presence will make Vaughn Eli's first birthday even more meaningful. 🐻</p>
          
          <button onclick="closePopup()">
      Close
    </button>
        `;
      } else {
        message.innerHTML = `
          <h3>🐻 Thank you for your response!</h3>
          <p>While we'll miss celebrating with you, we truly appreciate your response and warm wishes for Vaughn Eli. 🐻</p>
          
        <button onclick="closePopup()">
    Close
  </button>
        `;
      }

    
    localStorage.setItem("rsvp_" + groupLeader, "submitted");
      document.getElementById("overlay").style.display = "block";
      message.style.display = "block";
      document.getElementById("rsvpSection").style.display = "none";

      btn.innerText = "Response Submitted ✓";
      btn.style.opacity = "1";
    });
}
 
function closePopup () {
  document.getElementById("thankYouMessage").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}

document.getElementById("guestName")
  .addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      searchGuest();
    }
  
    });
