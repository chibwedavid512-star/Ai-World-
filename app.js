const app=document.querySelector('#app');let mode='story';let state=JSON.parse(localStorage.getItem('aiworld')||'{"step":0,"history":[],"character":"Marcus","chat":[]}');const stories=[{title:'A difficult decision',story:'Two classmates disagree about who should lead an important project. One asks you to support their side, but you have not heard the other person’s explanation.',q:'What do you do?',c:['Listen to both sides before deciding.','Support my closest friend immediately.','Stay out of the disagreement.'],o:['You listen first and discover neither person has the complete picture.','Your friend appreciates your support, but important information was missing.','You avoid the disagreement, but the project still needs help.'],p:'Discernment and fairness',v:'Proverbs 18:13 — Answering before listening is folly and shame.'},{title:'The unexpected challenge',story:'The project is behind schedule. Your classmates begin looking for someone to blame.',q:'How do you respond?',c:['Take responsibility and help find a solution.','Point out who caused the delay.','Invite everyone to work together.'],o:['You focus on what can still be improved.','The disagreement grows. Accountability matters, but it should be constructive.','You encourage cooperation and the group begins finding solutions.'],p:'Responsibility and cooperation',v:'Galatians 6:5 — Each one should carry their own load.'},{title:'A moment of pressure',story:'A friend suggests taking credit for work another student completed, saying nobody will find out.',q:'What guides your response?',c:['Refuse and explain why honesty matters.','Agree to avoid upsetting my friend.','Ask the friend to give proper credit.'],o:['You choose integrity even though it may be uncomfortable.','Avoiding conflict brings short-term comfort but risks trust.','You give your friend a chance to correct the situation.'],p:'Integrity and courage',v:'Proverbs 10:9 — Whoever walks in integrity walks securely.'}];const people=[['Marcus','Analytical · Calm · Observant','I like to understand a situation before reaching a conclusion. What are you thinking about?'],['Elena','Ambitious · Direct · Confident','I care about progress and clear goals. What are you trying to accomplish?'],['Daniel','Friendly · Curious · Thoughtful','I enjoy exploring ideas from different angles. What would you like to discuss?']];function save(){localStorage.setItem('aiworld',JSON.stringify(state))}function render(){document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));if(mode==='characters')characters();else scenario()}function characters(){app.innerHTML='<section class="card"><small>CHARACTER SIMULATION</small><h2>Meet the characters</h2><p class="muted">Choose a fictional conversation partner.</p>'+people.map(p=>`<button style="display:block;width:100%;text-align:left;margin:8px 0" data-person="${p[0]}"><b>${p[0]}</b><br><small>${p[1]}</small></button>`).join('')+'<div id="chat"></div></section>';app.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>{state.character=b.dataset.person;state.chat=[];save();chat()});chat()}function chat(){let p=people.find(x=>x[0]===state.character)||people[0],el=document.querySelector('#chat');if(!el)return;el.innerHTML='<hr><small>SIMULATED CHARACTER · '+p[0].toUpperCase()+'</small><p>'+p[2]+'</p>'+state.chat.map(m=>`<p class="card"><b>You:</b> ${m.u}<br><br><b>${p[0]}:</b> ${m.r}</p>`).join('')+'<form id="cf"><input id="msg" maxlength="500" placeholder="Write your thoughts..." required><button style="width:100%;margin-top:8px">Send</button></form><p class="note">Sample replies only. Real AI is not connected yet.</p>';document.querySelector('#cf').onsubmit=e=>{e.preventDefault();let u=document.querySelector('#msg').value.trim();let rs=['What facts do you know, and what might you still need to understand?','How could your choice affect the people involved?','What principle would you want to guide you?','What might you learn from someone who sees this differently?'];state.chat.push({u,r:rs[state.chat.length%rs.length]});save();chat()}}function scenario(){let s=stories[state.step%stories.length];app.innerHTML=`<section class="card"><small>${mode.toUpperCase()} · CHAPTER ${state.step+1}</small><h2>${s.title}</h2><p class="muted">${s.story}</p><h3>${s.q}</h3><div class="choices">${s.c.map((c,i)=>`<button data-i="${i}">${i+1}. ${c}</button>`).join('')}</div><div id="out"></div><hr><button id="restart">Restart story</button> <span class="pill">${state.history.length} decisions saved</span></section>`;app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>choose(+b.dataset.i));document.querySelector('#restart').onclick=()=>{state.step=0;state.history=[];save();render()}}function choose(i){let s=stories[state.step%stories.length],o=s.o[i];state.history.push({title:s.title,choice:s.c[i],outcome:o});state.step++;save();app.innerHTML=`<section class="card"><small>WISDOM REVIEW</small><h2>Your decision</h2><p>${o}</p><div class="result"><b>Principle: ${s.p}</b><p>${s.v}</p></div><h3>Reflect on your choice</h3><p class="muted">What did you learn? What might you do differently next time?</p><textarea id="reflection" rows="3" placeholder="Private reflection (optional)"></textarea><button id="next" style="width:100%;margin-top:10px">Continue story</button><p class="note">Read the surrounding Bible passage for context. The app does not speak for God.</p></section>`;document.querySelector('#next').onclick=()=>{state.history[state.history.length-1].reflection=document.querySelector('#reflection').value;save();render()}}document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;render()});render();if('serviceWorker'in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

// AI WORLD — WORLD CREATION SYSTEM
state.worlds = state.worlds || [];

const worldsButton = document.createElement('button');
worldsButton.textContent = 'Worlds';
worldsButton.dataset.mode = 'worlds';
document.querySelector('.tabs').appendChild(worldsButton);

function worldsPage() {
  app.innerHTML = `
    <section class="card">
      <small>WORLD CREATION SYSTEM</small>
      <h2>Create your own world</h2>
      <p class="muted">Build a world, give it a setting and decide what kind of environment it will have.</p>

      <form id="worldForm">
        <input id="worldName" maxlength="40"
          placeholder="Give your world a name" required>

        <p>Choose a world type:</p>
        <select id="worldType" style="width:100%;padding:12px;border-radius:12px;background:#172b49;color:white">
          <option>Realistic</option>
          <option>Historical</option>
          <option>Futuristic</option>
        </select>

        <p>Describe your world:</p>
        <textarea id="worldDescription" maxlength="500"
          rows="3" placeholder="What is this world like?"></textarea>

        <button type="submit" style="width:100%;margin-top:12px">
          Create World
        </button>
      </form>

      <hr>
      <h3>Your Worlds</h3>
      <div id="worldList"></div>
    </section>
  `;

  const list = document.querySelector('#worldList');

  if (state.worlds.length === 0) {
    list.textContent = 'You have not created a world yet.';
  }

  state.worlds.forEach((world, index) => {
    const card = document.createElement('div');
    card.className = 'card';

    const heading = document.createElement('h3');
    heading.textContent = world.name;

    const type = document.createElement('p');
    type.textContent = 'Type: ' + world.type;

    const description = document.createElement('p');
    description.textContent = world.description || 'No description yet.';

    card.append(heading, type, description);
    list.appendChild(card);
  });

  document.querySelector('#worldForm').onsubmit = event => {
    event.preventDefault();

    state.worlds.push({
      name: document.querySelector('#worldName').value.trim(),
      type: document.querySelector('#worldType').value,
      description: document.querySelector('#worldDescription').value.trim(),
      created: new Date().toISOString()
    });

    save();
    worldsPage();
  };
}

worldsButton.onclick = () => {
  mode = 'worlds';

  document.querySelectorAll('[data-mode]').forEach(button => {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.mode === 'worlds')
    );
  });

  worldsPage();
};

// =================================
// AI WORLD: WORLD CREATION SYSTEM
// =================================

state.worlds = state.worlds || [];

const worldsButton = document.createElement('button');
worldsButton.textContent = 'Worlds';
worldsButton.dataset.mode = 'worlds';

const navigation = document.querySelector('.tabs');
navigation.appendChild(worldsButton);
navigation.style.gridTemplateColumns = 'repeat(4, 1fr)';

function worldsPage() {
  app.innerHTML = `
    <section class="card">
      <small>WORLD CREATION SYSTEM</small>
      <h2>Create your own world</h2>
      <p class="muted">Choose a setting and give your world its own identity.</p>

      <form id="worldForm">
        <input id="worldName" maxlength="40"
          placeholder="Enter world name" required>

        <p>World type</p>
        <select id="worldType"
          style="width:100%;padding:12px;border-radius:12px">
          <option>Realistic</option>
          <option>Historical</option>
          <option>Futuristic</option>
        </select>

        <p>Description</p>
        <textarea id="worldDescription" maxlength="500"
          rows="3" placeholder="Describe your world..."></textarea>

        <button type="submit"
          style="width:100%;margin-top:10px">
          Create World
        </button>
      </form>

      <hr>
      <h3>Your Worlds</h3>
      <div id="worldList"></div>
    </section>
  `;

  const list = document.querySelector('#worldList');

  function displayWorlds() {
    list.innerHTML = '';

    if (state.worlds.length === 0) {
      list.textContent = 'No worlds created yet.';
      return;
    }

    state.worlds.forEach(world => {
      const card = document.createElement('div');
      card.className = 'card';

      const name = document.createElement('h3');
      name.textContent = world.name;

      const type = document.createElement('p');
      type.textContent = 'Type: ' + world.type;

      const description = document.createElement('p');
      description.textContent =
        world.description || 'No description provided.';

      card.append(name, type, description);
      list.appendChild(card);
    });
  }

  displayWorlds();

  document.querySelector('#worldForm').onsubmit = event => {
    event.preventDefault();

    const name = document.querySelector('#worldName').value.trim();

    if (!name) return;

    state.worlds.push({
      name,
      type: document.querySelector('#worldType').value,
      description: document.querySelector('#worldDescription').value.trim(),
      created: new Date().toISOString()
    });

    save();
    worldsPage();
  };
}

worldsButton.onclick = () => {
  mode = 'worlds';

  document.querySelectorAll('[data-mode]').forEach(button => {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.mode === 'worlds')
    );
  });

  worldsPage();
};
// AI WORLD - WORLD CREATION SYSTEM

const worlds = [];

function createWorld(name, type, description) {
    const world = {
        id: Date.now(),
        name: name,
        type: type,
        description: description,
        characters: [],
        createdAt: new Date()
    };

    worlds.push(world);

    return world;
}

function getWorlds() {
    return worlds;
}

function addCharacter(worldId, character) {
    const world = worlds.find(w => w.id === worldId);

    if (!world) {
        return false;
    }

    world.characters.push(character);
    return true;
}
