import { Component } from '@angular/core';
import { Card } from '../../components/cards/card/card';
import { AllergeneList } from '../../components/lists/allergene-list/allergene-list';

@Component({
  imports: [Card,AllergeneList],
  selector: 'app-allergeni-page',
  styleUrl: './allergeni.css',
  templateUrl: './allergeni.html',
})
export class Allergeni {}
