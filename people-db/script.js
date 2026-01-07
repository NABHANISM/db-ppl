// 1. SETUP - REPLACE THESE WITH YOUR ACTUAL KEYS FROM SUPABASE
const SUPABASE_URL = "https://askujpzwrbczvwsspkga.supabase.co";
const SUPABASE_KEY = "sb_publishable_VGb363n3RNyxESq4fGDcnw_dd3Rf4M5";

// Initialize the database connection
const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

// 2. READ DATA
async function fetchPeople() {
    const { data, error } = await db
        .from('people')
        .select('*')
        .order('id', { ascending: false });
    
    if (error) {
        console.error("Error fetching:", error);
        return;
    }

    const list = document.getElementById('people-list');
    list.innerHTML = ""; 

    data.forEach(person => {
    const card = document.createElement('div');
    card.className = 'card person-card';
    
    // This is your new design with the spans and specific labels
    card.innerHTML = `
        <h3>${person.name}</h3>
        <p><span>Age:</span> <strong>${person.age}</strong></p>
        <p><span>Gender:</span> <strong>${person.gender}</strong></p>
        <p><span>Likes:</span> <strong>${person.likes || 'N/A'}</strong></p>
        <button class="delete-btn" onclick="deletePerson(${person.id})">Remove Entry</button>
    `;
    
    list.appendChild(card);
});
}

// 3. CREATE DATA
async function addPerson() {
    const name = document.getElementById('name').value;
    const age = parseInt(document.getElementById('age').value); // Convert string to number
    const gender = document.getElementById('gender').value;
    const likes = document.getElementById('likes').value;

    if (!name || !age) {
        alert("Please fill in Name and Age");
        return;
    }

    const { error } = await db
        .from('people')
        .insert([{ name, age, gender, likes }]);

    if (error) {
        console.error(error);
        alert("Error adding person!");
    } else {
        // Clear form
        document.getElementById('name').value = '';
        document.getElementById('age').value = '';
        document.getElementById('likes').value = '';
        fetchPeople(); 
    }
}

// 4. DELETE DATA
async function deletePerson(id) {
    if(!confirm("Are you sure you want to delete this entry?")) return;
    
    const { error } = await db
        .from('people')
        .delete()
        .eq('id', id);
    
    if (error) alert("Error deleting!");
    else fetchPeople();
}

// Load data when page opens
window.onload = fetchPeople;