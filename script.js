$(document).ready(function() {
    $("#registrationForm").submit(function(e) {
        e.preventDefault(); // prevent default form submission

        $.ajax({
            type: "POST",
            url: "submit.php",
            data: $(this).serialize(),
            success: function(response) {
                $("#result").html(response);
                $("#registrationForm")[0].reset();
            },
            error: function() {
                $("#result").html("<p style='color:red;'>Error submitting form!</p>");
            }
        });
    });
});
