export const getUserIdFromLocalStorage = () => {
    try {
        const currentUser = localStorage.getItem("user");
        if (!currentUser) return null;

        const parsedUser = JSON.parse(currentUser);

        // Si guardaste el objeto completo que devuelve el back, 
        // revisa si la ruta es realmente .user.id o solo .id
        return parsedUser?.user?.id || parsedUser?.id || null; 

    } catch (error) {
        console.error(`Error al leer localstorage: ${error}`);
        return null;
    }
};
