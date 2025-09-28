import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IridsntBtn } from './iridsnt-btn';

describe('IridsntBtn', () => {
  let component: IridsntBtn;
  let fixture: ComponentFixture<IridsntBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IridsntBtn],
    }).compileComponents();

    fixture = TestBed.createComponent(IridsntBtn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
