import test from 'node:test';import assert from 'node:assert/strict';
import {createState} from '../src/game/state.js';import {campaignStage,archiveCorrect,beaconAnswer} from '../src/game/campaign-data.js';import {canConclude} from '../src/game/mystery.js';
test('authored chapters cannot be skipped by inherited crafting progress',()=>{
 const s=createState();s.inv.stone=true;s.inv.primes={salt:true,mercury:true,sulfur:true};
 assert.equal(campaignStage(s),'arrival');s.mystery.lens=true;assert.equal(campaignStage(s),'archive');
 s.campaign.archiveSolved=true;assert.equal(campaignStage(s),'archiveChoice');s.campaign.archiveChoice='names';assert.equal(campaignStage(s),'crossing');
 s.campaign.bridge=[true,true,true];assert.equal(campaignStage(s),'ledger');s.campaign.ledgerRead=true;s.campaign.libraryChoice='truth';assert.equal(campaignStage(s),'beacon');
 assert.equal(canConclude(s),false);s.campaign.beaconSolved=true;assert.equal(campaignStage(s),'stone');s.world.athanor=2;assert.equal(campaignStage(s),'done');
});
test('the ledger decision changes the final reconstruction order',()=>{
 const c=createState().campaign;c.libraryChoice='truth';assert.deepEqual(beaconAnswer(c),[0,1,2]);c.libraryChoice='mercy';assert.deepEqual(beaconAnswer(c),[2,0,1]);
});
test('only the remembered sky binds, and partial restorations survive saves',()=>{
 const s=createState();assert.equal(archiveCorrect(s.campaign),false);s.campaign.dials=[1,2,0];assert.equal(archiveCorrect(s.campaign),true);
 s.campaign.bridge=[true,false,false];s.campaign.sequence=[0,1];assert.deepEqual(JSON.parse(JSON.stringify(s)).campaign,s.campaign);
});
