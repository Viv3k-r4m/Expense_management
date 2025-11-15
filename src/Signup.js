import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";

const Signup = () => {
    const navigate = useNavigate();
    const [countries, setCountries] = useState([]);

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,currencies")
            .then((res) => res.json())
            .then((data) => {
                const formattedCountries = data.map((c) => {
                    const code = c.currencies ? Object.keys(c.currencies)[0] : "";
                    const currency = code ? c.currencies[code] : {};
                    return {
                        name: c.name.common,
                        currencyCode: code,
                        currencyName: currency.name || "N/A",
                        currencySymbol: currency.symbol || "",
                    };
                });
                setCountries(formattedCountries);
            })
            .catch((err) => console.log(err));
    }, []);

    const [name, setName] = useState("");
    const [email, setMail] = useState("");
    const [pass, setPass] = useState("");
    const [country, setCountry] = useState("");
    const [currency, setCurrency] = useState("");
    const [msg, setMsg] = useState("");

    const checkPass = (val) => {
        if (val === pass) setMsg("Password ok");
        else setMsg("Password not ok");
    };

    const checkDetails = () => {
        fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, pass, country, currency })
        }).then(res=>res.json())
        .then(data => {
            if (data.success) {
                alert("Signup successful! Redirecting to login...");
                navigate("/login"); 
            } else {
                alert(data.message || "Signup failed");
            }
        })
        .catch(err => {
            console.log(err);
            alert("Signup failed. Please try again.");
        });
    }

    const handleCountryChange = (e) => {
        const selectedCountry = e.target.value;
        setCountry(selectedCountry);
        const countryData = countries.find(c => c.name === selectedCountry);
        if (countryData) {
            setCurrency(countryData.currencyCode);
        }
    };

    return (
        <form onSubmit={checkDetails}>
            <label>Name</label><br />
            <input type="text" onChange={(e) => setName(e.target.value)}></input><br />
            <label>Email</label><br />
            <input type="email" onChange={(e) => setMail(e.target.value)}></input><br />
            <label>Password</label><br />
            <input type="text" onChange={(e) => setPass(e.target.value)}></input><br />
            <label>Confirm Password</label><br />
            <input type="text" onChange={(e) => checkPass(e.target.value)}></input><br />
            <label>{msg}</label><br />
            <select onChange={handleCountryChange}>
                <option value="">Select a country</option>
                {
                    countries.map((cou, i) => (
                        <option key={i} value={cou.name}>{cou.name}</option>
                    ))
                }
            </select><br/>
            <input type="submit" value="Signup"></input>
        </form>
    )
}
export default Signup;