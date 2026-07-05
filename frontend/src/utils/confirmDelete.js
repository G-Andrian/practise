import Swal from "sweetalert2";

export async function confirmDelete(title) {

    const result = await Swal.fire({

        title: "Видалення",

        text: `Видалити ${title}?`,

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#3085d6",

        confirmButtonText: "Так",

        cancelButtonText: "Скасувати"

    });

    return result.isConfirmed;

}