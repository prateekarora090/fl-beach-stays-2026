// One preflight command for registration, rendering and Pages parity. Run from repo root.
import {execFileSync} from 'node:child_process'
import {readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const run=args=>execFileSync(process.execPath,args,{stdio:'inherit'})
for(const js of readdirSync('public/family').filter(f=>f.endsWith('.js')))run(['--check','public/family/'+js])
run(['tools/check-family.mjs'])
run(['tools/check-food-research.mjs'])
run(['tools/check-miami-rooms.mjs'])
run(['tools/check-vrbo-coast.mjs'])
run(['tools/check-waterfront.mjs'])
run(['tools/check-hendrick.mjs'])
run(['tools/check-scenic.mjs'])
run(['tools/check-stays-render.mjs'])
run(['tools/check-commute.mjs'])
run(['tools/check-commute-vendors.mjs'])
run(['tools/check-commute-map.mjs'])
run(['tools/check-commute-report.mjs'])
run(['tools/check-sunday-scooters.mjs'])
run(['tools/check-activities.mjs'])
const dir=process.argv[2]
if(dir){
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
  assert.equal(git('status','--porcelain','--','public','tools'),'','Commit the reviewed guide and checks before preparing Pages')
  assert.equal(git('-C',dir,'branch','--show-current'),'gh-pages','Use a clean gh-pages checkout')
  assert.equal(git('-C',dir,'status','--porcelain'),'','Commit and review the Pages changes before checking parity')
  const publicTree=git('rev-parse','HEAD:public')
  assert.equal(git('-C',dir,'rev-parse','HEAD^{tree}'),publicTree,'Pages differs from the complete public tree. Reconcile changes before publishing.')
  console.log('Full public tree matches Pages at '+publicTree)
}
