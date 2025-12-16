import { Routes } from '@angular/router';
import { ListComponent} from './list-component/list-component';
import { DetailsComponent} from './details-component/details-component';
import { NotFoundComponent} from './not-found-component/not-found-component';
import { AddPersonComponent} from './add-person-component/add-person-component';

export const routes: Routes = [
  {
    path: "",
    component: ListComponent,
  },
  {
    path: "details/:id",
    component: DetailsComponent,
  },
  {
    path: "add",
    component: AddPersonComponent,
  },
  {
    path: "**",
    component: NotFoundComponent,
  }
];
