
const app = document.querySelector('#app');
const navigation = document.querySelector('.tabs');

let mode = 'story';

let state;

try {
    state = JSON.parse(localStorage.getItem('aiworld')) || {};
} catch (error) {
    state = {};
}

state.step = state.step || 0;
state.history = state.history || [];
state.character = state.character || 'Marcus';
state.chat = state.chat || [];
state.worlds = state.worlds || [];
state.selectedWorld = state.selectedWorld || null;

function save() {
    localStorage.setItem('aiworld', JSON.stringify(state));
}

const people = [
    {
        name: 'Marcus',
        traits: 'Analytical · Calm · Observant',
        description: 'I like understanding situations before reaching conclusions.',
        replies: [
            'What facts do you know, and what might you still need to understand?',
            'Have you considered looking at this from another perspective?',
            'What would be the wisest way to approach this?',
            'Sometimes understanding takes patience. What have you discovered so far?'
        ]
    },
    {
        name: 'Elena',
        traits: 'Ambitious · Direct · Confident',
        description: 'I care about progress, responsibility and clear goals.',
        replies: [
            'What exactly are you trying to accomplish?',
            'What is one practical step you could take?',
            'How will you measure your progress?',
            'A goal requires action. What have you learned from your attempts?'
        ]
    },
    {
        name: 'Daniel',
        traits: 'Friendly · Curious · Thoughtful',
        description: 'I enjoy exploring ideas from different perspectives.',
        replies: [
            'That's interesting. Have you considered another possibility?',
            'Why do you think that happens?',
            'What could someone with a different perspective teach you?',
            'What have you learned from that experience?'
        ]
    }
];

const stories = [
    {
        title: 'A difficult decision',
        story: 'Two classmates disagree about who should lead an important project. One asks you to support their side, but you have not heard the other person’s explanation.',
        question: 'What do you do?',
        choices: [
            'Listen to both sides before deciding.',
            'Support my closest friend immediately.',
            'Stay out of the disagreement.'
        ],
        outcomes: [
            'You listen first and discover neither person has the complete picture.',
            'Your friend appreciates your support, but important information was missing.',
            'You avoid the disagreement, but the project still needs help.'
        ],
        principle: 'Discernment and fairness',
        verse: 'Proverbs 18:13'
    },
    {
        title: 'The unexpected challenge',
        story: 'The project is behind schedule. Your classmates begin looking for someone to blame.',
        question: 'How do you respond?',
        choices: [
            'Take responsibility and help find a solution.',
            'Point out who caused the delay.',
            'Invite everyone to work together.'
        ],
        outcomes: [
            'You focus on what can still be improved.',
            'The disagreement grows. Accountability matters, but it should be constructive.',
            'You encourage cooperation and the group begins finding solutions.'
        ],
        principle: 'Responsibility and cooperation',
        verse: 'Galatians 6:5'
    },
    {
        title: 'A moment of pressure',
        story: 'A friend suggests taking credit for work another student completed, saying nobody will find out.',
        question: 'What guides your response?',
        choices: [
            'Refuse and explain why honesty matters.',
            'Agree to avoid upsetting my friend.',
            'Ask the friend to give proper credit.'
        ],
        outcomes: [
            'You choose integrity even though it may be uncomfortable.',
            'Avoiding conflict brings short-term comfort but risks trust.',
            'You give your friend a chance to correct the situation.'
        ],
        principle: 'Integrity and courage',
        verse: 'Proverbs 10:9'
    }
];

const lifeStories = [
    {
        title: 'Learning from mistakes',
        story: 'You have been trying to learn something new, but your first attempts have not worked.',
        question: 'What do you do next?',
        choices: [
            'Examine what went wrong and try a different approach.',
            'Give up because I failed.',
            'Ask someone experienced for guidance.'
        ],
        outcomes: [
            'You begin identifying mistakes and improving your approach.',
            'You avoid the challenge, but miss an opportunity to learn.',
            'You receive useful guidance and discover something you had overlooked.'
        ],
        principle: 'Perseverance and teachability',
        verse: 'Proverbs 24:16'
    },
    {
        title: 'The value of listening',
        story: 'Someone corrects you about something you have done. At first, you disagree with their explanation.',
        question: 'How do you respond?',
        choices: [
            'Listen and examine whether the correction is valid.',
            'Immediately defend myself.',
            'Ask them to explain what I missed.'
        ],
        outcomes: [
            'You discover that correction can reveal something you overlooked.',
            'The conversation becomes more difficult because you have not considered their point.',
            'You gain a clearer understanding of the situation.'
        ],
        principle: 'Humility and wisdom',
        verse: 'Proverbs 19:20'
    }
];

// NAVIGATION

const worldsButton = document.createElement('button');
worldsButton.textContent = 'Worlds';
worldsButton.dataset.mode = 'worlds';
navigation.appendChild(worldsButton);
navigation.style.gridTemplateColumns = 'repeat(4,1fr)';

navigation.querySelectorAll('[data-mode]').forEach(button => {
    button.onclick = () => {
        mode = button.dataset.mode;
        render();
    };
});

function render() {
    navigation.querySelectorAll('[data-mode]').forEach(button => {
        button.setAttribute(
            'aria-pressed',
            String(button.dataset.mode === mode)
        );
    });

    if (mode === 'characters') {
        characters();
    } else if (mode === 'worlds') {
        worldsPage();
    } else if (mode === 'life') {
        scenario(lifeStories, 'LIFE');
    } else {
        scenario(stories, 'STORY');
    }
}

// CHARACTERS

function characters() {
    app.innerHTML = `
        <section class="card">
            <small>CHARACTER SIMULATION</small>
            <h2>Meet the characters</h2>
            <p class="muted">Explore different fictional personalities.</p>
            <div id="peopleList"></div>
            <div id="chat"></div>
        </section>
    `;

    const list = document.querySelector('#peopleList');

    people.forEach(person => {
        const button = document.createElement('button');
        button.style.cssText = 'display:block;width:100%;text-align:left;margin:8px 0';
        button.innerHTML = `<b>${person.name}</b><br><small>${person.traits}</small>`;

        button.onclick = () => {
            state.character = person.name;
            state.chat = [];
            save();
            chat();
        };

        list.appendChild(button);
    });

    chat();
}

function chat() {
    const person = people.find(p => p.name === state.character) || people[0];
    const element = document.querySelector('#chat');

    if (!element) return;

    element.innerHTML = `
        <hr>
        <small>SIMULATED CHARACTER · ${person.name.toUpperCase()}</small>
        <p>${person.description}</p>
        <div id="messages"></div>
        <form id="chatForm">
            <input id="message" maxlength="500"
                placeholder="Write your thoughts..." required>
            <button style="width:100%;margin-top:8px">Send</button>
        </form>
        <p class="note">These are programmed sample replies, not live AI conversations.</p>
    `;

    const messages = document.querySelector('#messages');

    state.chat.forEach(message => {
        const card = document.createElement('div');
        card.className = 'card';

        const user = document.createElement('p');
        user.textContent = 'You: ' + message.u;

        const reply = document.createElement('p');
        reply.textContent = person.name + ': ' + message.r;

        card.append(user, reply);
        messages.appendChild(card);
    });

    document.querySelector('#chatForm').onsubmit = event => {
        event.preventDefault();

        const input = document.querySelector('#message');
        const message = input.value.trim();

        if (!message) return;

        state.chat.push({
            u: message,
            r: person.replies[state.chat.length % person.replies.length]
        });

        save();
        chat();
    };
}

// STORY AND LIFE SYSTEM

function scenario(collection, label) {
    const story = collection[state.step % collection.length];

    app.innerHTML = `
        <section class="card">
            <small>${label} · CHAPTER ${state.step + 1}</small>
            <h2>${story.title}</h2>
            <p class="muted">${story.story}</p>
            <h3>${story.question}</h3>
            <div class="choices">
                ${story.choices.map((choice, index) =>
                    `<button data-choice="${index}">${index + 1}. ${choice}</button>`
                ).join('')}
            </div>
            <hr>
            <button id="restart">Restart ${label.toLowerCase()}</button>
            <span class="pill">${state.history.length} decisions saved</span>
        </section>
    `;

    app.querySelectorAll('[data-choice]').forEach(button => {
        button.onclick = () => choose(+button.dataset.choice, collection);
    });

    document.querySelector('#restart').onclick = () => {
        state.step = 0;
        state.history = [];
        save();
        render();
    };
}

function choose(index, collection) {
    const story = collection[state.step % collection.length];

    state.history.push({
        title: story.title,
        choice: story.choices[index],
        outcome: story.outcomes[index]
    });

    state.step++;
    save();

    app.innerHTML = `
        <section class="card">
            <small>WISDOM REVIEW</small>
            <h2>Your decision</h2>
            <p>${story.outcomes[index]}</p>

            <div class="result">
                <b>Principle: ${story.principle}</b>
                <p>${story.verse}</p>
            </div>

            <h3>Reflect on your choice</h3>
            <p class="muted">What did you learn? What might you do differently next time?</p>

            <textarea id="reflection" rows="3"
                placeholder="Your reflection (optional)"></textarea>

            <button id="next" style="width:100%;margin-top:10px">
                Continue
            </button>
        </section>
    `;

    document.querySelector('#next').onclick = () => {
        state.history[state.history.length - 1].reflection =
            document.querySelector('#reflection').value;

        save();
        render();
    };
}

// WORLD CREATION

function worldsPage() {
    app.innerHTML = `
        <section class="card">
            <small>WORLD CREATION SYSTEM</small>
            <h2>Create your own world</h2>
            <p class="muted">Every world can have its own identity and characters.</p>

            <form id="worldForm">
                <input id="worldName" maxlength="40"
                    placeholder="World name" required>

                <p>Choose the environment</p>

                <select id="worldType"
                    style="width:100%;padding:12px;border-radius:12px;background:#172b49;color:white">
                    <option>Realistic</option>
                    <option>Historical</option>
                    <option>Futuristic</option>
                </select>

                <p>World description</p>

                <textarea id="worldDescription" rows="3"
                    maxlength="500" placeholder="Describe your world..."></textarea>

                <button style="width:100%;margin-top:12px">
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
        list.textContent = 'No worlds created yet.';
    }

    state.worlds.forEach(world => {
        const card = document.createElement('div');
        card.className = 'card';

        const heading = document.createElement('h3');
        heading.textContent = world.name;

        const description = document.createElement('p');
        description.textContent = world.description || 'No description provided.';

        const details = document.createElement('p');
        details.textContent = world.type + ' · ' + (world.characters || []).length + ' characters';

        const open = document.createElement('button');
        open.textContent = 'Enter World';
        open.style.width = '100%';

        open.onclick = () => {
            state.selectedWorld = world.id;
            save();
            worldDetails();
        };

        card.append(heading, description, details, open);
        list.appendChild(card);
    });

    document.querySelector('#worldForm').onsubmit = event => {
        event.preventDefault();

        const name = document.querySelector('#worldName').value.trim();

        if (!name) return;

        state.worlds.push({
            id: Date.now(),
            name: name,
            type: document.querySelector('#worldType').value,
            description: document.querySelector('#worldDescription').value.trim(),
            characters: [],
            created: new Date().toISOString()
        });

        save();
        worldsPage();
    };
}

// INDIVIDUAL WORLD

function worldDetails() {
    const world = state.worlds.find(
        w => w.id === state.selectedWorld
    );

    if (!world) {
        worldsPage();
        return;
    }

    if (!Array.isArray(world.characters)) {
        world.characters = [];
    }

    app.innerHTML = `
        <section class="card">
            <small>${world.type.toUpperCase()} WORLD</small>
            <h2 id="worldTitle"></h2>
            <p id="worldDescriptionText" class="muted"></p>

            <hr>
            <h3>Characters in this world</h3>
            <div id="characterList"></div>

            <hr>
            <h3>Create a character</h3>

            <form id="characterForm">
                <input id="characterName" maxlength="40"
                    placeholder="Character name" required>

                <input id="characterTraits" maxlength="150"
                    placeholder="Personality traits" required>

                <textarea id="characterBackground" maxlength="500"
                    rows="3" placeholder="Character background..."></textarea>

                <button style="width:100%;margin-top:10px">
                    Create Character
                </button>
            </form>

            <hr>
            <button id="back" style="width:100%">
                Back to Worlds
            </button>
        </section>
    `;

    document.querySelector('#worldTitle').textContent = world.name;
    document.querySelector('#worldDescriptionText').textContent =
        world.description || 'This world has no description yet.';

    const characterList = document.querySelector('#characterList');

    if (world.characters.length === 0) {
        characterList.textContent = 'No characters created yet.';
    }

    world.characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'card';

        const name = document.createElement('h3');
        name.textContent = character.name;

        const traits = document.createElement('p');
        traits.textContent = character.traits;

        const background = document.createElement('p');
        background.textContent = character.background || 'No background provided.';

        card.append(name, traits, background);
        characterList.appendChild(card);
    });

    document.querySelector('#characterForm').onsubmit = event => {
        event.preventDefault();

        world.characters.push({
            id: Date.now(),
            name: document.querySelector('#characterName').value.trim(),
            traits: document.querySelector('#characterTraits').value.trim(),
            background: document.querySelector('#characterBackground').value.trim()
        });

        save();
        worldDetails();
    };

    document.querySelector('#back').onclick = () => {
        worldsPage();
    };
}

// START APPLICATION

render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
}
