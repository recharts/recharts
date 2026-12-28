import{R as r}from"./iframe-CQXXqzwa.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-BJ5Z-t41.js";import{C as d}from"./CartesianGrid-DMyXy2oz.js";import{X as c}from"./XAxis-Dn7bkSW7.js";import{Y as y}from"./YAxis--4FFDwX5.js";import{S as h}from"./Scatter-sIZTg9ls.js";import{E as e}from"./ErrorBar-BkEn4F5w.js";import{T as u}from"./Tooltip-DfOwMR33.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CMiHM1dI.js";import"./zIndexSlice-lnzk1ILe.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./axisSelectors-C-nXOSPu.js";import"./viewport-BTG_4YTE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./getTicks-DEAj1IiR.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./Layer-DZvqIsgN.js";import"./Label-BzqK2Dyb.js";import"./types-D1mAjIQv.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BfNWHOC_.js";import"./tooltipContext-BENzOW9L.js";import"./Curve-G_CsdYUb.js";import"./step-CfNpsxTC.js";import"./path-BBMZd4YL.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./ErrorBarContext-BBIy98Ju.js";import"./activeRowSelectors-CkO199Nz.js";import"./activeStyles-BvNIwNmA.js";import"./useAnimationId-BMFN-XA3.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./useEffectiveDataKey-C7JyPgsU.js";import"./CSSTransitionAnimate-B1mB1-la.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B8a0b32n.js";import"./Rectangle-VpLiqRoG.js";import"./Sector-BEgCAGji.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
