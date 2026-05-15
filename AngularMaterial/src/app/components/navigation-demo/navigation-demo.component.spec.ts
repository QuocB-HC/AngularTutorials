import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';

import { NavigationDemoComponent } from './navigation-demo.component';

describe('NavigationDemoComponent', () => {
  let component: NavigationDemoComponent;
  let fixture: ComponentFixture<NavigationDemoComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NavigationDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
