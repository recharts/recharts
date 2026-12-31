import{R as r}from"./iframe-CSijFwV3.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DdHx7pTa.js";import{C as d}from"./CartesianGrid-BxAsiWSD.js";import{X as c}from"./XAxis-CHM91RyJ.js";import{Y as y}from"./YAxis-7JbDs8sP.js";import{S as h}from"./Scatter-BmTBSlZC.js";import{E as e}from"./ErrorBar-BDapygjI.js";import{T as u}from"./Tooltip-CBwHN62f.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-nejAiWbv.js";import"./zIndexSlice-Dw-7aQJV.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./axisSelectors-3wJu5_mf.js";import"./viewport-BDfKbzUs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./getTicks-BD3evxjE.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./Layer-CVCk8XjY.js";import"./Label-JYxfgNKl.js";import"./types-RsWW5nZc.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-IuV3p9JX.js";import"./tooltipContext-Bjwbqmxn.js";import"./Curve-DMF_6zyx.js";import"./step-DVOc2YFW.js";import"./path-BBMZd4YL.js";import"./Symbols-mNbbYfQx.js";import"./symbol-D7FSjnae.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./ErrorBarContext-DTzss2qQ.js";import"./activeRowSelectors-CUVY0YUc.js";import"./activeStyles-DQncVUeJ.js";import"./useAnimationId-DpeMZ_G-.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./CSSTransitionAnimate-CIjH-VgF.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-pKvJX3o0.js";import"./Rectangle-Bn5ttyn-.js";import"./Sector-yqsArQdY.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
