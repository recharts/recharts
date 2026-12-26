import{R as r}from"./iframe-DPQ5UBaw.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-CFIVhfJN.js";import{C as d}from"./CartesianGrid-Bq-L5d6n.js";import{X as c}from"./XAxis-7j6Laq7S.js";import{Y as y}from"./YAxis-C-tDQwHV.js";import{S as h}from"./Scatter-CsI3UHwT.js";import{E as e}from"./ErrorBar-Clf0DTL0.js";import{T as u}from"./Tooltip-DLT5jovG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CzCS7Yar.js";import"./zIndexSlice-DXCU_Fn3.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./axisSelectors-CX0fNggw.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./Layer-BlfzndS4.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./Label-B4wA1PLO.js";import"./types-ULSKGxF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CtMjbwbT.js";import"./tooltipContext-BrmSMcHr.js";import"./Curve-B8LPUIyf.js";import"./step-2SblPhZ-.js";import"./path-BBMZd4YL.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./ErrorBarContext-D6Sy0V8G.js";import"./activeRowSelectors-B5iOfRRu.js";import"./activeStyles-BF5tCKzr.js";import"./useAnimationId-MG0dWfhn.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./useEffectiveDataKey-DXEV7-R-.js";import"./zoomAnimationRegistry-BCiP9tmH.js";import"./CSSTransitionAnimate-CpA-qhBM.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dsed9OFR.js";import"./Rectangle-CDjVBko2.js";import"./Sector-4hEELdSx.js";const Ar={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Sr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Sr as __namedExportsOrder,Ar as default};
