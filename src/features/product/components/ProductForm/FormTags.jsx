import { TagsList } from "@/components/common/TagsList";
import { CRUD } from "@utils/enums.js";

function FormTags({ children, className, crudHook }) {

  const { mode, currentProduct,  setValue } = crudHook;

  return (
         <div className="d-block mb-4">
            <p className="fw-medium"> Tags </p>
            <hr className="text-secondary" />
            <TagsList  
               locked={mode == CRUD.VIEW}
               array={currentProduct.tags || []} 
               onChange={(tg)=> setValue("tags",tg) } 
            />
         </div>
  )
}
export default FormTags;
