const igboDays = [ "ORIE", "AFO", "NKWO", "EKE" ];

            // choose your anchor, lets assume EKE
            const startDate = new Date("2026-01-01"); 

            function update() {
                const today = new Date();

                document.getElementById("time2").textContent = 
                today.toLocaleTimeString();

                document.getElementById("day").textContent = 
                "" + today.toLocaleDateString("en-US", {weekday: "long"});

                document.getElementById("dateNum").textContent = 
                "" + today.getDate();

                document.getElementById("month").textContent = 
                "" + today.toLocaleDateString("en-us", {month: "long"});

                document.getElementById("year").textContent = 
                "" + today.getFullYear();

                // normal day
                // const weekday = today.toLocaleDateString("en-US", {
                //     weekday: "long"
                // });
            

            // igbo culculation
            const oneDay = 1000 * 60 * 60 * 24;
            const diff = Math.floor((today - startDate) / oneDay);
            const igboDay = igboDays[(diff % 4 + 4) % 4];

            // document.getElementById("time").textContent = "Day: " + weekday;

            document.getElementById("igbo").textContent = igboDay;

        }
        update();


        


        if ("serviceWorker" in navigator) {
            navigator .serviceWorker .register("./sw.js")
            .then(() => console.log("service worker Registered"));
        }
