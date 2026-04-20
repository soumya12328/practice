$(document).ready(function() {
    // 1. Simple Counter Logic
    var count = 0;
    $('#increment-btn').click(function() {
        count++;
        $('#counter-display').text(count);
        if(count >= 10) {
            $('#counter-display').css('color', 'red');
        }
    });

    // 2. Dynamic List Adding (Todo Style)
    $('#submit-task').on('click', function() {
        var taskValue = $('#task-input').val();
        
        if(taskValue === "") {
            alert("Khali task add nahi kar sakte!");
        } else {
            // Pure DOM manipulation - React mein ye array mapping ban jayega
            var newElement = "<li class='item'>" + taskValue + " <button class='remove-me'>X</button></li>";
            $('#task-list').append(newElement);
            $('#task-input').val(""); // Resetting input
        }
    });

    // 3. Event Delegation for Delete
    $(document).on('click', '.remove-me', function() {
        $(this).parent().fadeOut(300, function() {
            $(this).remove();
        });
    });

    // 4. Form Toggle Logic
    $('#toggle-settings').click(function() {
        $('#settings-panel').slideToggle();
        $(this).text($(this).text() == 'Show Settings' ? 'Hide Settings' : 'Show Settings');
    });
});