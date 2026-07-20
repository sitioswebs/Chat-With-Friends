document.addEventListener("DOMContentLoaded", () => {

    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    const bar = document.getElementById("bar");
    const container = bar.parentElement;
    const percentageText = document.getElementById("percentage");
    const successText = document.getElementById("success");
    let able = true;

    const intervalId = setInterval(async () => {
        let widthPX = bar.offsetWidth;
    
        let totalPX = container.offsetWidth;

        let percentage = (widthPX / totalPX) * 100;

        percentageText.textContent = `${percentage.toFixed(0)}%`;

        if (percentage >= 100){
            successText.textContent = "Installed ✅";

            clearInterval(intervalId);

            await wait(1000);

            let colors = ["red", "black", "lime", "blue"];
            let i = 0;
            setInterval(() => {
                document.body.style.backgroundColor = colors[i % colors.length];
                i++;
            }, 150);

            const msg = "Hacking in progress...\nAccessing files...\nLocation...\nIp detected...\nVictim located...";
            let index = 0;
            const pre = document.createElement("pre");
            document.body.appendChild(pre);

            setInterval(() => {
                pre.textContent += msg[index] || "";
                index++;
            }, 50);


            await wait(2000);

            window.alert("Virus successfully installed in 'C:/System32/ è%<t3W7!9@&dr'");
        }
    }, 150);
});