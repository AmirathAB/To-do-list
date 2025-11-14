$(document).ready(function() {
    const initialTasks = [
        "Répondre aux emails",
        "Préparer la réunion de 14h",
        "Mettre à jour le rapport mensuel",
        "Appeler le fournisseur A"
    ];
    
    const $initialList = $('#initialList');
    const $doneList = $('#doneList');

    // --- Fonction réutilisable pour créer un élément de liste (li) ---
    function createTaskElement(taskText) {
        // Crée l'élément <li> avec le contenu et les boutons d'action
        const $li = $('<li>')
            .attr('data-text', taskText)
            .html(`
                <span class="task-content">
                    <span class="task-text">${taskText}</span>
                </span>
                <div class="task-actions">
                    <button class="action-btn fait-btn">Fait</button>
                    <button class="action-btn todo-btn">À Faire</button>
                    <button class="delete-btn" style="display:none;">X</button>
                </div>
                <div class="delay-input-section" style="display:none;">
                    <input type="number" class="delay-input" placeholder="Heures" min="1" value="1">
                    <button class="enter-delay-btn">Entrer</button>
                </div>
            `);
        return $li;
    }

    // --- Rendu de la liste initiale ---
    initialTasks.forEach(task => {
        $initialList.append(createTaskElement(task));
    });

    // --- Ajout d'une tâche générique (pour la démonstration) ---
    $('#addGenericBtn').on('click', function() {
        const taskText = $('#taskInput').val().trim();
        if (taskText) {
            $initialList.append(createTaskElement(taskText));
            $('#taskInput').val('');
        }
    });

    // =======================================================
    // --- GESTION DES CLICS SUR LES ACTIONS (Fait / À Faire) ---
    // =======================================================
    $initialList.on('click', '.action-btn', function() {
        const $btn = $(this);
        const $li = $btn.closest('li');
        const taskText = $li.data('text');
        
        // 1. Logique "FAIT"
        if ($btn.hasClass('fait-btn')) {
            // A. Ajout du checkmark et surlignage
            $li.addClass('done');
            $li.find('.task-text').prepend('<span class="check-mark">✔</span>');
            
            // B. Masquer les boutons d'action et montrer Supprimer
            $li.find('.task-actions').hide();
            $li.find('.delete-btn').show();
            
            // C. Masquer l'input de délai s'il était actif
            $li.find('.delay-input-section').hide();

            // D. Déplacer la tâche vers la liste des tâches terminées
            $doneList.append($li);

            alert(`Tâche "${taskText}" marquée comme terminée.`);

        // 2. Logique "À FAIRE"
        } else if ($btn.hasClass('todo-btn')) {
            // Afficher la section d'input de délai et masquer les autres boutons
            $li.find('.task-actions').hide();
            $li.find('.delay-input-section').show();
        }
    });

    // =======================================================
    // --- GESTION DE L'ENTRÉE DU DÉLAI ---
    // =======================================================
    $initialList.on('click', '.enter-delay-btn', function() {
        const $btn = $(this);
        const $li = $btn.closest('li');
        const $delayInput = $li.find('.delay-input');
        const taskText = $li.data('text');
        const delayHours = $delayInput.val();

        if (delayHours === "" || delayHours <= 0) {
            alert("Veuillez entrer un nombre d'heures valide (supérieur à 0).");
            return;
        }

        // 1. Afficher le message dans la tâche
        $li.find('.task-text').html(
            `${taskText} <span style="color: #f39c12; font-weight: bold;">(À faire dans ${delayHours} heures de temps)</span>`
        );

        // 2. Masquer la section d'input et restaurer les boutons
        $li.find('.delay-input-section').hide();
        $li.find('.task-actions').show();
        
        alert(`Message défini : "${taskText}" est à faire dans ${delayHours} heures de temps.`);
    });
    
    // =======================================================
    // --- GESTION DE LA SUPPRESSION (Uniquement sur les tâches faites) ---
    // =======================================================
    // Le bouton de suppression apparaît uniquement quand la tâche est FAITE
    $doneList.on('click', '.delete-btn', function() {
        const $li = $(this).closest('li');
        $li.fadeOut(300, function() {
            $(this).remove();
        });
    });
});