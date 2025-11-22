// type userRole = "admin" | "editor" | "viewer"
//string

enum userRole {
    Admin = "admin",
    Editor = "editor"
}
const canEdit = (role:userRole) =>{
    if(role === userRole.Admin || role === userRole.Editor){
        return true 
    }
    else return false;
}

const isEditPermissable = canEdit(userRole.Admin)
console.log(isEditPermissable)