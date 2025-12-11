import { Header } from "./Header.jsx";
import { Avatar } from "./Avatar.jsx";
import { FullName } from "./FullName.jsx";
import { Phone } from "./Phone.jsx";
import { Email } from "./Email.jsx";

export function Vizitka() {
    return (
        <div className="vizitka">
            <Header />
            <Avatar />
            <FullName />
            <Phone />
            <Email />
        </div>
    );
}