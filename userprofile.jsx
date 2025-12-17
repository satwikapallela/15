import UserInfo from "./UserInfo";

function UserProfile() {
  const name = "Satwika";
  const age = 20;

  return (
    <div className="profile">
      <h3>User Profile</h3>
      <UserInfo name={name} age={age} />
    </div>
  );
}

export default UserProfile;
