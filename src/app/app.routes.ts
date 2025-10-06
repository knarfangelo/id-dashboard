import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ComEjeNacComponent } from './pages/liderazgo/com-eje-nac/com-eje-nac.component';
import { ParrillaComponent } from './components/parrilla/parrilla.component';

export const routes: Routes = [

    { path: '', component:HomeComponent, 

        children: [
            { path: '', component: DashboardComponent },
            { path: 'comite-ejecutivo-nacional', component: ComEjeNacComponent },
            { path: 'parrilla', component: ParrillaComponent },
        ]
     },

];
