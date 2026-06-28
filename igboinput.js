const igboDays = ["ORIE", "AFOR", "NKWO", "EKE"];
            // refrence date
            // 2026 -01- 01 = EKE
            const refrenceDate = new Date("2026-01-01");
            const refrenceIndex = 0;
            
            function getIgboDay() {

                // get input value
                const input =document.getElementById("dateInput").value;

                if(input === ""){
                    alert("please select a date");
                    return;
                }

                // lets convert selected date
                const selectedDete = new Date(input);

                // difference in millisecond
                const diffTime = selectedDete - refrenceDate;

                // convert to total Days
                const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)
            );

            // calculate igbo day index 
            let index = (refrenceIndex + diffDays) % 4;

            // fix negative date
            if(index < 0){
                index += 4;
            }
            // current igbo day
            const currentIgboDay = igboDays[index];

            // // previous igbo day 
            // const previous = igboDays[(index - 1 + 4) % 4];

            // // next igbo day
            // const next = igboDays [(index + 1) % 4];

            // display normal date
            document.getElementById("normalDate").textContent = 
            "Date: " + selectedDete.toDateString();

            // display igbo day
            document.getElementById("igboDay").textContent = currentIgboDay;
             
            // display previous day
            document.getElementById("previousDay").textContent = 
            "previous: " + previous;

            // display next day
            document.getElementById("nextDay").textContent = "next: " + next;


         }