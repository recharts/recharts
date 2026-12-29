import{R as r}from"./iframe-CocPDhRV.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DFXmDGSD.js";import{C as d}from"./CartesianGrid-Bg36JbB2.js";import{X as c}from"./XAxis-BxTLA6YZ.js";import{Y as y}from"./YAxis-D141JMDK.js";import{S as h}from"./Scatter-BSXkSzVq.js";import{E as e}from"./ErrorBar-QzIiYQUo.js";import{T as u}from"./Tooltip-DE3wqrfM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dv1VfJqu.js";import"./zIndexSlice-CTWtPMrj.js";import"./resolveDefaultProps-1uXrS6-a.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-A9wJ7wKk.js";import"./index-CUPPTFrk.js";import"./index-_TuFAVUo.js";import"./axisSelectors-ukH921Af.js";import"./viewport-Ck7mhuvb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-L2x6_Pra.js";import"./index-CC313Eci.js";import"./renderedTicksSlice-BiLwU9cf.js";import"./index-BSJrL8lI.js";import"./fillDefinitions-dhgs_pBV.js";import"./CartesianChart-DdtEYs0f.js";import"./chartDataContext-CppsAYpw.js";import"./CategoricalChart-ebC7-OKb.js";import"./getTicks-CF59rqEw.js";import"./Text-DoaIf7vv.js";import"./ZIndexLayer-CeEGVNNl.js";import"./CartesianAxis-ChcaLfQk.js";import"./tags-1ets24TJ.js";import"./Layer-DidPKJ0b.js";import"./Label-CCE1kSlf.js";import"./types-CjZZ-sAz.js";import"./zoomAnimationRegistry-PyuO3N-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DqI9p5bV.js";import"./tooltipContext-D_E2gx7D.js";import"./Curve-CQuoN38e.js";import"./step-BereEEdC.js";import"./path-BBMZd4YL.js";import"./Symbols-DHU-BpkM.js";import"./symbol-Bk7BpuwY.js";import"./ActiveShapeUtils-DyREu9gi.js";import"./ErrorBarContext-KpvStwZk.js";import"./activeRowSelectors-BZogau_t.js";import"./activeStyles-CnGjfdnZ.js";import"./useAnimationId-BvzP2p5N.js";import"./SetGraphicalItem-Bb45b0k6.js";import"./useEffectiveDataKey-CMg-fH27.js";import"./CSSTransitionAnimate-D_ai6DZY.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DbzAvT8K.js";import"./Rectangle-BXn1bn4B.js";import"./Sector-DSfzdrlr.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
