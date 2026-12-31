import{R as r}from"./iframe-C-bNTJb_.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-2-z6tP-0.js";import{C as d}from"./CartesianGrid-BsA_GOBS.js";import{X as c}from"./XAxis-3PFYtnJX.js";import{Y as y}from"./YAxis-Bjyh0ZOb.js";import{S as h}from"./Scatter-C9G1SA93.js";import{E as e}from"./ErrorBar-DTAvRG8d.js";import{T as u}from"./Tooltip-CLMnDLzK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ARHBHcMX.js";import"./zIndexSlice-B3QcMM-U.js";import"./resolveDefaultProps-_JER9_WA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtzSQoGF.js";import"./index-B4EV1eBQ.js";import"./index-CWahilfr.js";import"./axisSelectors-BJUo48UY.js";import"./viewport-BX7yO4v7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DKi8ZzbQ.js";import"./index-Cu-DplkF.js";import"./renderedTicksSlice-DmfWLdwW.js";import"./index-DKfKR_mK.js";import"./fillDefinitions-C7OkfzwG.js";import"./CartesianChart-DPW9DtNS.js";import"./chartDataContext-BbRnKuSe.js";import"./CategoricalChart-2o0PlwT9.js";import"./getTicks-pAml5WF0.js";import"./Text-Bhx6oVia.js";import"./ZIndexLayer-BjKTEZqH.js";import"./CartesianAxis-Du9jsM01.js";import"./tags-1ets24TJ.js";import"./Layer-CmNsdTwn.js";import"./Label-CxyoatoI.js";import"./types-DleaUNwu.js";import"./zoomAnimationRegistry-BMjJaKYb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Bd2V1Gwk.js";import"./tooltipContext-CixMLWFK.js";import"./Curve-wJT71B4a.js";import"./step-D1CgBfuh.js";import"./path-BBMZd4YL.js";import"./Symbols-D4jRN0fK.js";import"./symbol-CdmY4t3v.js";import"./ActiveShapeUtils-BxMoRWqa.js";import"./ErrorBarContext-Bb-FduGV.js";import"./activeRowSelectors-CpUJ6Ter.js";import"./activeStyles-DjnkH62A.js";import"./useAnimationId-DtzLRJfG.js";import"./SetGraphicalItem-BkD9NCQr.js";import"./useEffectiveDataKey-LFJ4Q89H.js";import"./CSSTransitionAnimate-D3VDnbTL.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DxMo_-xX.js";import"./Rectangle-37EAL-u5.js";import"./Sector-DhtULY5w.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
