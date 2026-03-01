$(document).ready(function() {
    
    // Target the wrapper so the hover area stays the same size
    $('#image-wrapper').hover(
        function() {
            // Mouse Enter: Hide the image
            $('#profile-img').hide();
        }, 
        function() {
            // Mouse Leave: Show the image again
            $('#profile-img').show();
        }
    );

});