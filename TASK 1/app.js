$(document).ready(function () {

    // =====================================
    // 1. jQuery SELECTORS
    // =====================================

    // ID Selector
    $("#welcome-message").text(
        "Welcome, Ayesha Shaikh! Explore your Student Information Panel."
    );

    // Class Selector
    $(".student-message").css(
        "border-left",
        "5px solid #2979b9"
    );

    // Tag Selector
    $("p").css("line-height", "1.7");

    // Compare jQuery with Vanilla JavaScript
    const jqueryHeading = $("#panel-heading");
    const vanillaHeading = document.querySelector("#panel-heading");

    console.log(
        "jQuery and JavaScript select the same heading:",
        jqueryHeading[0] === vanillaHeading
    );


    // =====================================
    // 2. CHANGE HEADING USING .text()
    // =====================================

    $("#change-heading").on("click", function () {

        $("#panel-heading").text(
            "Welcome to My Updated Student Panel!"
        );

    });


    // =====================================
    // 3. UPDATE CONTENT USING .html()
    // =====================================

    $("#update-content").on("click", function () {

        $(".student-message").html(`
            <h3>Updated Student Information</h3>

            <p><strong>Student Name:</strong> AYESHA SHAIKH</p>

            <p><strong>Roll Number:</strong> 24BSSW022</p>

            <p><strong>Department:</strong> Computer Science</p>

            <p><strong>Course:</strong> Web Technology</p>

            <p><strong>Status:</strong> Information Successfully Updated!</p>
        `);

    });


    // =====================================
    // 4. CHANGE BACKGROUND & TEXT STYLING
    // USING .css()
    // =====================================

    $("#change-style").on("click", function () {

        $("body").css({
            "background-color": "#dbeafe",
            "color": "#142d4e"
        });

        $("#student-panel").css({
            "background-color": "#e0f2fe",
            "border": "2px solid #2979b9"
        });

        $("#panel-heading").css({
            "color": "#075985",
            "font-size": "34px"
        });

        $(".student-message").css({
            "background-color": "#ffffff",
            "color": "#142d4e"
        });

        $("p").css({
            "font-weight": "500"
        });

    });


    // =====================================
    // 5. HIDE / SHOW TEXT
    // =====================================

    $("#toggle-text").on("click", function () {

        $("#welcome-message").toggle();

        if ($("#welcome-message").is(":visible")) {

            $(this).text("Hide Welcome Text");

        } else {

            $(this).text("Show Welcome Text");

        }

    });

});