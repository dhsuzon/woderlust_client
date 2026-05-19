"use client";

import { TrashBin } from "@gravity-ui/icons";
import { AlertDialog, Button } from "@heroui/react";
import { redirect, useRouter } from "next/navigation";

const DeleteDestination = ({destination})=> {
    const Router = useRouter();
     const { _id, destinationName} = destination;
     const DeleteHandle = async() =>{
        const res = await fetch(`http://localhost:5000/destination/${_id}`,{
            method: "DELETE"
        });
        const res_data = await res.json();
        console.log(res_data);
        if(res_data.acknowledged) {
            Router.refresh();
            redirect(`/destinations`);
        }

     }
  return (
    <AlertDialog>
      <Button variant="outline" className="rounded-none my-4 text-red-500">
        <TrashBin />
        Delete
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon>
                <TrashBin />
              </AlertDialog.Icon>

              <AlertDialog.Heading>
                Delete destination permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{destinationName}</strong>{" "}
                destination and all of its data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button
                onClick={DeleteHandle}
                slot="close"
                variant="danger"
              >
                Delete Destination
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
export default DeleteDestination;
