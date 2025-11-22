// const userRoles = {
//     Admin: "Admin",
//     Editor: "Editor"
// } as const
const userRoles = {
    Admin: "ADMIN",
    Editor: "EDITOR"
} as const

// const caEdit = (role:keyof typeof userRoles) =>{
//     if(role === userRoles.Admin || role === userRoles.Editor){
//         return true 
//     }
//     else return false;
// }
const caEdit = (role:(typeof userRoles)[keyof typeof userRoles]) =>{
    if(role === userRoles.Admin || role === userRoles.Editor){
        return true 
    }
    else return false;
}

const isEditPermissablee = caEdit(userRoles.Admin)
console.log(isEditPermissablee)