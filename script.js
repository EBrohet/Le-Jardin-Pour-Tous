const btn = document.getElementById('btn');
const form = document.getElementById('form');

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const checkboxes = document.querySelectorAll('input[name="choice"]:checked');
    const activites = Array.from(checkboxes).map(cbox => cbox.value).join(', ');

    if (checkboxes.length == 0) {
        alert("Veuillez sélectionner au moins une activité!")
        return
    }

    const age1 = parseInt(document.getElementById('first').value) || 0;
    const age2 = parseInt(document.getElementById('second').value) || 0;
    const age3 = parseInt(document.getElementById('third').value) || 0;
    const age4 = parseInt(document.getElementById('four').value) || 0;
    const age5 = parseInt(document.getElementById('five').value) || 0;
    const age6 = parseInt(document.getElementById('six').value) || 0;
    const totalParticipants = age1 + age2 + age3 + age4 + age5 + age6;

    if (totalParticipants == 0) {
        alert("Veuillez renseigner le nombre de personne(s)!")
        return
    }

    const formData = {
        activites: activites,
        age1: age1,
        age2: age2,
        age3: age3,
        age4: age4,
        age5: age5,
        age6: age6,
        totalParticipants: totalParticipants
    };
    console.log(formData)

    const url = "https://script.google.com/macros/s/AKfycbxEABXFg87CwxUwzHyz4jqXQ8Crcegaqg9De4UwwiBFvoDKccLHHLJQwm4Z9J76uAhQSA/exec"
    fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(() => {
        document.getElementById('form').reset();
        window.location.replace("/thanks.html");
    })
    .catch(error => {
        console.error('Erreur:', error);
        alert('Une erreur est survenue lors de l\'envoi.');
    });
});
