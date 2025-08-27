import {useState} from "react";

function Switch() {
    const [sw, setSw] = useState(false);
    return (
        <div>
            {sw ? <div>ON</div> : <div>OFF</div>}

            <input type="text" key={sw ? "on" : "off"} />
            <button onClick={() => setSw(!sw)}>Toggle</button>
        </div>
    )
}

export default Switch