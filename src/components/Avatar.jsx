import avatar from "../assets/avatar.jpg";

export function Avatar() {
    return (
        <div className="avatar-wrapper">
            <img
                src={avatar}
                className="avatar"
            />
        </div>
    );
}